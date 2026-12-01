import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';

function loadCatalogue() {
  const storage = new Map();
  const context = createContext({
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
    },
  });
  for (const file of ['food-catalog.js', 'i18n.js']) {
    runInContext(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'), context);
  }
  return { context, storage };
}

describe('food names', () => {
  it('resolves Rotkraut, Rotkohl, and Blaukraut to the same stored plant', () => {
    const { context, storage } = loadCatalogue();
    for (const lang of ['en', 'de']) {
      storage.set('veggie-lang-v1', lang);
      for (const name of ['Rotkraut', 'Rotkohl', 'Blaukraut']) {
        expect(runInContext(`canonicalFood(${JSON.stringify(name)})`, context)).toBe('Red Cabbage');
      }
    }
    expect(runInContext(`tFood('Red Cabbage')`, context)).toBe('Rotkraut');
  });

  it('keeps German labels and English search terms for existing entries', () => {
    const { context, storage } = loadCatalogue();
    storage.set('veggie-lang-v1', 'de');
    expect(runInContext(`tFood('Chicken Liver')`, context)).toBe('Hähnchenleber');
    expect(runInContext(`tFood('Arugula')`, context)).toBe('Rucola');
    expect(runInContext(`canonicalFood('arugula')`, context)).toBe('Rocket');
    expect(runInContext(`canonicalFood('Zucchini')`, context)).toBe('Courgette');
    expect(runInContext(`canonicalFood('custom plant')`, context)).toBe('custom plant');
  });

  it('builds the selectable list from the same catalogue', () => {
    const { context } = loadCatalogue();
    context.document = { addEventListener() {} };
    runInContext(readFileSync(new URL('../app.js', import.meta.url), 'utf8'), context);
    expect(runInContext('FOODS.length === FOOD_CATALOG.length', context)).toBe(true);
    expect(runInContext('FOODS.every(name => FOOD_CATALOG.some(food => food.name === name))', context)).toBe(true);
  });
});
