import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';

function loadFoodData() {
  const context = createContext({ Date, console });
  for (const file of ['food-catalog.js', 'nutrition.js']) {
    runInContext(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'), context);
  }
  return context;
}

describe('nutrition catalogue', () => {
  it('has a valid nutrient record for each selectable plant', () => {
    const context = loadFoodData();
    const result = runInContext(`FOOD_CATALOG.map(f => ({ name: f.name, de: f.de, data: NUTRITION_DATA[f.name.toLowerCase()] }))`, context);
    expect(result.length).toBeGreaterThan(200);
    expect(new Set(result.map(f => f.name.toLowerCase())).size).toBe(result.length);
    for (const { name, de, data } of result) {
      expect(de, name).toBeTruthy();
      expect(data, name).toBeDefined();
      if (name !== 'Clementine') {
        expect(data.g, name).toBeGreaterThan(0);
        expect(data.fibre, name).toBeGreaterThanOrEqual(0);
      }
    }
  });

  it('keeps legacy nutrition names without duplicating plant records', () => {
    const context = loadFoodData();
    const values = runInContext(`[
      lookupStatic('Red Cabbage'), lookupStatic('Zucchini'), lookupStatic('Courgette'),
      lookupStatic('Linseeds'), lookupStatic('Flaxseeds')
    ]`, context);
    expect(values[0].g).toBe(80);
    expect(values[0]._per100g.vitc).toBe(57);
    expect(values[1]._per100g).toEqual(values[2]._per100g);
    expect(values[3]._per100g).toEqual(values[4]._per100g);
    expect(runInContext('Object.keys(NUTRITION_DATA).length === FOOD_CATALOG.length + FOOD_CATALOG.reduce((n, f) => n + (f.nutritionKeys?.length ?? 0), 0)', context)).toBe(true);
    expect(runInContext("lookupStatic('Clementine')", context)).toBeNull();
  });
});
