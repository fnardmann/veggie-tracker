'use strict';

// Storage layer: every read/write to localStorage lives here so the rest of the
// app can treat entries / settings / animal counts / portions as plain data.

const STORAGE_KEY = 'veggie-tracker-v1';
const SETTINGS_KEY = 'veggie-settings-v1';
const PORTION_KEY = 'veggie-portions-v1';
const TROPHY_KEY = 'veggie-trophies-v1';

const DEFAULT_GOAL = 30;
const DEFAULT_DAILY_GOAL = 5;

// ── Settings ─────────────────────────────────────────────────────────────────

function getSettings() {
  try { return JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}'); } catch { return {}; }
}
function saveSettings(s) { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); }
function getGoal() { return getSettings().weeklyGoal ?? DEFAULT_GOAL; }
function getDailyGoal() { return getSettings().dailyGoal ?? DEFAULT_DAILY_GOAL; }
function getAdvancedPortions() { return getSettings().advancedPortions ?? false; }
function getFunFacts()      { return getSettings().funFacts      ?? true; }
function getFoodFacts()    { return getSettings().foodFacts    ?? true; }
function getNutrientFacts(){ return getSettings().nutrientFacts ?? true; }
function getAnimalSuggestions() { return getSettings().animalSuggestions ?? true; }
function getSeasonalCountry()  { return getSettings().seasonalCountry  ?? 'de'; }
function getExcludedFoods()    { return getSettings().excludedFoods    ?? []; }
function setExcludedFoods(arr) { const s = getSettings(); s.excludedFoods = arr; saveSettings(s); }
function getTrendVitamins() { return getSettings().trendVitamins ?? ['vitc', 'b12', 'vitd']; }
function setTrendVitamins(arr) { const s = getSettings(); s.trendVitamins = arr; saveSettings(s); }
function getDietMode() { return getSettings().dietMode ?? 'omni'; }
function setDietMode(mode) { const s = getSettings(); s.dietMode = mode; saveSettings(s); }

// ── Plant entries ────────────────────────────────────────────────────────────

function getData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"entries":[]}');
  } catch {
    return { entries: [] };
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Validate the full backup before writing any of its data. Re-imports are idempotent.
function prepareBackupImport(imported) {
  if (!imported || typeof imported !== 'object' || !Array.isArray(imported.entries)) throw new Error('Invalid backup');
  const isObject = value => value && typeof value === 'object' && !Array.isArray(value);
  const validDate = date => typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)
    && !Number.isNaN(Date.parse(`${date}T00:00:00Z`))
    && new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) === date;
  if (imported.entries.some(e => !isObject(e) || typeof e.id !== 'string' || !e.id
    || !validDate(e.date) || typeof e.vegetable !== 'string' || !e.vegetable.trim())) throw new Error('Invalid entries');
  for (const field of ['animalCounts', 'portions', 'settings']) {
    if (imported[field] != null && !isObject(imported[field])) throw new Error(`Invalid ${field}`);
  }
  if (imported.trophies != null && !Array.isArray(imported.trophies)) throw new Error('Invalid trophies');
  if (imported.lang != null && !['en', 'de'].includes(imported.lang)) throw new Error('Invalid language');

  const current = getData();
  const existingIds = new Set(current.entries.map(e => e.id));
  const existingEntries = new Set(current.entries.map(e => `${e.date}\0${canonicalFood(e.vegetable).toLowerCase()}`));
  const entries = [...current.entries];
  for (const entry of imported.entries) {
    const key = `${entry.date}\0${canonicalFood(entry.vegetable).toLowerCase()}`;
    if (existingIds.has(entry.id) || existingEntries.has(key)) continue;
    entries.push({ ...entry });
    existingIds.add(entry.id);
    existingEntries.add(key);
  }
  entries.sort((a, b) => b.date.localeCompare(a.date) || a.vegetable.localeCompare(b.vegetable));

  const animalCounts = structuredClone(current.animalCounts ?? {});
  for (const [date, counts] of Object.entries(imported.animalCounts ?? {})) {
    if (!validDate(date) || !isObject(counts)) throw new Error('Invalid animal counts');
    animalCounts[date] ??= {};
    for (const [food, count] of Object.entries(counts)) {
      if (!Number.isSafeInteger(count) || count < 0) throw new Error('Invalid animal count');
      if (count) animalCounts[date][food] = Math.max(animalCounts[date][food] ?? 0, count);
    }
    if (!Object.keys(animalCounts[date]).length) delete animalCounts[date];
  }
  const portions = { ...getPortions() };
  for (const [food, grams] of Object.entries(imported.portions ?? {})) {
    if (!Number.isFinite(grams) || grams < 1 || grams > 9999) throw new Error('Invalid portion');
    portions[food] = grams;
  }
  const trophies = new Set(getEarnedTrophies());
  for (const item of imported.trophies ?? []) {
    const id = typeof item === 'string' ? item : item?.id;
    if (typeof id !== 'string' || !id) throw new Error('Invalid trophy');
    trophies.add(id);
  }
  return {
    data: { ...current, entries, animalCounts },
    portions,
    settings: { ...getSettings(), ...(imported.settings ?? {}) },
    trophies: [...trophies],
    lang: imported.lang ?? localStorage.getItem(LANG_KEY) ?? 'en',
  };
}

function applyBackupImport(imported) {
  const next = prepareBackupImport(imported);
  const values = [
    [STORAGE_KEY, JSON.stringify(next.data)],
    [PORTION_KEY, JSON.stringify(next.portions)],
    [SETTINGS_KEY, JSON.stringify(next.settings)],
    [TROPHY_KEY, JSON.stringify(next.trophies)],
    [LANG_KEY, next.lang],
  ];
  const before = values.map(([key]) => [key, localStorage.getItem(key)]);
  try {
    for (const [key, value] of values) localStorage.setItem(key, value);
  } catch (error) {
    for (const [key, value] of before) {
      try { value === null ? localStorage.removeItem(key) : localStorage.setItem(key, value); } catch { /* quota still exceeded */ }
    }
    throw error;
  }
}

// Returns 'ok' | 'duplicate' | 'empty'
function addEntry(date, vegetable) {
  const trimmed = vegetable.trim();
  if (!trimmed) return 'empty';
  const data = getData();
  const norm = trimmed.toLowerCase();
  if (data.entries.some(e => e.date === date && e.vegetable.toLowerCase() === norm)) return 'duplicate';
  data.entries.push({ id: crypto.randomUUID(), date, vegetable: toTitleCase(trimmed) });
  data.entries.sort((a, b) => b.date.localeCompare(a.date) || a.vegetable.localeCompare(b.vegetable));
  saveData(data);
  return 'ok';
}

function removeEntry(id) {
  const data = getData();
  data.entries = data.entries.filter(e => e.id !== id);
  saveData(data);
}

// ── Animal entries (count per food per day; tracked from suggestions only) ───

function getAnimalCounts() {
  return getData().animalCounts ?? {};
}

function incAnimal(date, food) {
  const data = getData();
  data.animalCounts ??= {};
  data.animalCounts[date] ??= {};
  data.animalCounts[date][food] = (data.animalCounts[date][food] ?? 0) + 1;
  saveData(data);
}

function decAnimal(date, food) {
  const data = getData();
  const day = data.animalCounts?.[date];
  if (!day?.[food]) return;
  day[food] -= 1;
  if (day[food] <= 0) delete day[food];
  if (Object.keys(day).length === 0) delete data.animalCounts[date];
  saveData(data);
}

function weeklyAnimalTotals() {
  const ac = getAnimalCounts();
  const ws = getWeekStart(todayStr());
  const we = addDays(ws, 6);
  const totals = {};
  for (const [date, counts] of Object.entries(ac)) {
    if (date < ws || date > we) continue;
    for (const [food, n] of Object.entries(counts)) {
      totals[food] = (totals[food] ?? 0) + n;
    }
  }
  return totals;
}

// ── Portion overrides ────────────────────────────────────────────────────────

function getPortions() {
  try { return JSON.parse(localStorage.getItem(PORTION_KEY) || '{}'); } catch { return {}; }
}
function setPortion(food, grams) {
  const p = getPortions();
  p[food.toLowerCase()] = grams;
  localStorage.setItem(PORTION_KEY, JSON.stringify(p));
}

// ── Generic helpers used by data writers ─────────────────────────────────────

function toTitleCase(str) {
  return str.replace(/\b\w/g, c => c.toUpperCase());
}

// ── Trophies ─────────────────────────────────────────────────────────────────

function getEarnedTrophies() {
  try { return JSON.parse(localStorage.getItem(TROPHY_KEY) || '[]'); } catch { return []; }
}

function saveEarnedTrophies(earned) {
  localStorage.setItem(TROPHY_KEY, JSON.stringify(earned));
}
