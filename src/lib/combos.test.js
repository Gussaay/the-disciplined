import { test } from 'node:test';
import assert from 'node:assert/strict';
import { suggestCombos } from './combos.js';

// FOODS-shaped fixtures (values per 100 g), chosen so the expected picks
// are unambiguous: tuna and chicken are the lean protein anchors, rice /
// pasta / bread the carb fillers, and honey / banana / peanut butter /
// cheese the foods a spent sugar or fat budget must keep out.
const FOODS = [
  { id: 'tuna', name: { en: 'Tuna', ar: 'تونة' }, category: 'protein', kcal: 132, protein: 28, carbs: 0, fat: 1, sugar: 0, fiber: 0, serving: 100 },
  { id: 'chicken', name: { en: 'Chicken', ar: 'فراخ' }, category: 'protein', kcal: 165, protein: 31, carbs: 0, fat: 3.6, sugar: 0.4, fiber: 0, serving: 120 },
  { id: 'rice', name: { en: 'Rice', ar: 'رز' }, category: 'grains', kcal: 130, protein: 2.7, carbs: 28, fat: 0.3, sugar: 0, fiber: 0.4, serving: 180 },
  { id: 'pasta', name: { en: 'Pasta', ar: 'مكرونة' }, category: 'grains', kcal: 158, protein: 5.8, carbs: 31, fat: 0.9, sugar: 0.6, fiber: 1.8, serving: 180 },
  { id: 'bread', name: { en: 'Bread', ar: 'عيش' }, category: 'grains', kcal: 265, protein: 9, carbs: 49, fat: 3.2, sugar: 2, fiber: 4, serving: 60 },
  { id: 'honey', name: { en: 'Honey', ar: 'عسل' }, category: 'sweets', kcal: 304, protein: 0.3, carbs: 82, fat: 0, sugar: 82, fiber: 0, serving: 20 },
  { id: 'banana', name: { en: 'Banana', ar: 'موز' }, category: 'fruit', kcal: 89, protein: 1.1, carbs: 23, fat: 0.3, sugar: 12, fiber: 2.6, serving: 120 },
  { id: 'peanut_butter', name: { en: 'Peanut butter', ar: 'زبدة فول سوداني' }, category: 'fats', kcal: 588, protein: 25, carbs: 20, fat: 50, sugar: 9, fiber: 6, serving: 30 },
  { id: 'cheese', name: { en: 'Cheese', ar: 'جبنة' }, category: 'dairy', kcal: 350, protein: 22, carbs: 1, fat: 28, sugar: 0.5, fiber: 0, serving: 30 },
];

test('a combo closes a 690 kcal / 20 g protein gap with fat full and sugar over', () => {
  const left = { kcal: 690, protein: 20, carbs: 146, fat: 2, sugar: -2 };
  const combos = suggestCombos(FOODS, left);
  assert.ok(combos.length >= 1 && combos.length <= 3, `expected 1-3 combos, got ${combos.length}`);
  const banned = ['honey', 'banana', 'peanut_butter', 'cheese'];
  for (const combo of combos) {
    assert.ok(
      combo.totals.kcal >= 690 * 0.85 && combo.totals.kcal <= 690 * 1.05,
      `combo kcal ${combo.totals.kcal} outside 85-105% of 690`,
    );
    assert.ok(combo.totals.protein >= 15, `combo protein ${combo.totals.protein} does not close most of the 20 g gap`);
    assert.ok(combo.totals.fat <= 12, `combo fat ${combo.totals.fat} too high for a nearly full fat budget`);
    for (const item of combo.items) {
      assert.ok(!banned.includes(item.food.id), `${item.food.id} must not be picked with sugar over / fat full`);
    }
  }
  // The anchor varies between combos.
  const anchors = new Set(combos.map((c) => c.items[0].food.id));
  assert.ok(anchors.size >= 2 || combos.length === 1, 'combos should vary their anchor');
});

test('no protein anchor when the protein gap is small', () => {
  const left = { kcal: 500, protein: 4, carbs: 80, fat: 30, sugar: 10 };
  const combos = suggestCombos(FOODS, left);
  assert.ok(combos.length >= 1, 'filler-only combos are still offered');
  for (const combo of combos) {
    for (const item of combo.items) {
      assert.ok(!['tuna', 'chicken'].includes(item.food.id), `${item.food.id} anchored a combo with only a 4 g protein gap`);
    }
    assert.ok(combo.totals.kcal >= 500 * 0.75, `combo kcal ${combo.totals.kcal} too far under the 500 left`);
  }
});

test('nothing is suggested when fewer than 150 kcal remain', () => {
  assert.deepEqual(suggestCombos(FOODS, { kcal: 149, protein: 30, carbs: 40, fat: 20, sugar: 5 }), []);
  assert.deepEqual(suggestCombos(FOODS, { kcal: 0, protein: 0, carbs: 0, fat: 0, sugar: 0 }), []);
  assert.deepEqual(suggestCombos(FOODS, { kcal: -50, protein: 0, carbs: 0, fat: 0, sugar: 0 }), []);
});

test('grams come out rounded to 5 or 10', () => {
  const combos = suggestCombos(FOODS, { kcal: 690, protein: 20, carbs: 146, fat: 2, sugar: -2 });
  for (const combo of combos) {
    for (const item of combo.items) {
      assert.equal(item.grams % 5, 0, `${item.food.id} grams ${item.grams} not rounded to 5`);
    }
  }
});
