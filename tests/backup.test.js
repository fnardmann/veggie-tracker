import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';

function loadApp() {
  const values = new Map();
  const localStorage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: key => values.delete(key),
  };
  const context = createContext({
    localStorage, structuredClone, document: { addEventListener() {} },
  });
  for (const file of ['food-catalog.js', 'i18n.js', 'nutrition.js', 'data.js', 'app.js']) {
    runInContext(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'), context);
  }
  const evaluate = expression => runInContext(expression, context);
  return { values, evaluate, importBackup: backup => {
    context.backup = backup;
    try { evaluate('applyBackupImport(backup)'); }
    finally { delete context.backup; }
  } };
}

describe('backup import', () => {
  it('merges missing animal counts and trophy IDs safely, even on repeated import', () => {
    const { values, evaluate, importBackup } = loadApp();
    const date = '2026-12-01';
    const existing = { id: 'existing', date, vegetable: 'Red Cabbage' };
    values.set('veggie-tracker-v1', JSON.stringify({ entries: [existing], animalCounts: { [date]: { Eggs: 2 } } }));
    values.set('veggie-trophies-v1', JSON.stringify(['streak_3']));
    const backup = {
      version: 1,
      entries: [existing, { id: 'new', date, vegetable: 'White Cabbage' },
        { id: 'duplicate-food', date, vegetable: 'White Cabbage' }],
      animalCounts: { [date]: { Eggs: 1, Milk: 3 } },
      portions: { 'white cabbage': 120 },
      trophies: ['unique_5', { id: 'weekly_goal_1' }],
    };
    importBackup(backup);
    importBackup(backup);
    const data = JSON.parse(values.get('veggie-tracker-v1'));
    expect(data.entries.map(e => e.id).sort()).toEqual(['existing', 'new']);
    expect(data.animalCounts[date]).toEqual({ Eggs: 2, Milk: 3 });
    expect(JSON.parse(values.get('veggie-trophies-v1'))).toEqual(['streak_3', 'unique_5', 'weekly_goal_1']);
    expect(evaluate('getPortions()["white cabbage"]')).toBe(120);
  });

  it('accepts a legacy export without animal entries and rejects invalid data before writing', () => {
    const { values, importBackup } = loadApp();
    importBackup({ entries: [{ id: 'a', date: '2026-12-01', vegetable: 'Apple' }] });
    expect(JSON.parse(values.get('veggie-tracker-v1')).animalCounts).toEqual({});
    const snapshot = [...values];
    expect(() => importBackup({ entries: [{ id: 'bad', date: '2026-02-31', vegetable: 'Apple' }] })).toThrow();
    expect(() => importBackup({ entries: [], portions: { apple: 'unknown' } })).toThrow();
    expect([...values]).toEqual(snapshot);
  });
});

describe('plant identity', () => {
  it('counts preparations of the same plant once across days and names', () => {
    const { evaluate } = loadApp();
    const identities = evaluate(`uniqueVeggies([
      {vegetable:'Cabbage'}, {vegetable:'White Cabbage'}, {vegetable:'Sauerkraut'},
      {vegetable:'Red Cabbage'}, {vegetable:'Rotkraut'},
      {vegetable:'Soybeans'}, {vegetable:'Tofu'}, {vegetable:'Tempeh'}
    ])`);
    expect(identities).toEqual(['white cabbage', 'red cabbage', 'soybeans']);
    expect(evaluate(`plantIdentity('Green Tea') === plantIdentity('Matcha')`)).toBe(true);
    expect(evaluate(`plantIdentity('Red Cabbage') === plantIdentity('White Cabbage')`)).toBe(false);
  });
});
