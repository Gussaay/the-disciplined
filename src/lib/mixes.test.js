import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aiFoodFromItem, buildMixFood, mixTotals, per100Of, sameFoodName, upsertCustom } from './mixes.js';
import { portion } from './nutrition.js';

// The juice from the request: yogurt, banana and dates, quick-list values.
const YOGURT = { kcal: 61, protein: 3.5, carbs: 4.7, fat: 3.3, sugar: 4.7, fiber: 0 };
const BANANA = { kcal: 89, protein: 1.1, carbs: 23, fat: 0.3, sugar: 12, fiber: 2.6 };
const DATES = { kcal: 282, protein: 2.5, carbs: 75, fat: 0.4, sugar: 63, fiber: 8 };
const JUICE = [
  { name: 'Yogurt', grams: 170, per100: YOGURT },
  { name: 'Banana', grams: 118, per100: BANANA },
  { name: 'Dates', grams: 24, per100: DATES },
];

test('per100Of reads both food shapes', () => {
  assert.deepEqual(per100Of(YOGURT), YOGURT);
  const dbFood = { per100: { energy_kcal: 61, protein_g: 3.5, carbohydrate_g: 4.7, fat_g: 3.3, sugars_g: 4.7, fiber_g: 0, sodium_mg: 46 } };
  assert.deepEqual(per100Of(dbFood), YOGURT);
  assert.deepEqual(per100Of(null), { kcal: 0, protein: 0, carbs: 0, fat: 0, sugar: 0, fiber: 0 });
});

test('mix totals are the sum of the ingredients', () => {
  const t = mixTotals(JUICE);
  assert.equal(t.grams, 312);
  assert.equal(t.kcal, Math.round(61 * 1.7 + 89 * 1.18 + 282 * 0.24)); // 276
  assert.equal(t.protein, 7.8); // 5.95 + 1.30 + 0.60
});

test('a mix becomes one food: per-100 g, serving and recipe kept', () => {
  const food = buildMixFood({ name: 'Yogurt banana juice', ingredients: JUICE, servings: 2 });
  const batch = mixTotals(JUICE);
  assert.equal(food.serving, 156); // half the 312 g batch
  assert.equal(food.kcal, Math.round((batch.kcal * 100) / 312));
  const one = portion(food, food.serving);
  assert.ok(Math.abs(one.kcal - batch.kcal / 2) <= 1, 'one serving is half the batch, within rounding');
  assert.equal(food.mix.servings, 2);
  assert.equal(food.mix.ingredients.length, 3);
  assert.deepEqual(food.mix.ingredients[0].per100, YOGURT);
  // Logging the whole batch as grams gives the batch numbers back.
  assert.ok(Math.abs(portion(food, 312).kcal - batch.kcal) <= 2);
});

test('an AI-estimated item becomes a reusable food', () => {
  const food = aiFoodFromItem({ name: 'Mulah', grams: 250, kcal: 300, protein: 12, carbs: 20, fat: 18, sugar: 3, fiber: 4 });
  assert.equal(food.serving, 250);
  assert.equal(food.kcal, 120); // per 100 g
  assert.equal(food.protein, 4.8);
  assert.equal(portion(food, 250).kcal, 300);
});

test('upsert adds, replaces by name, and never overwrites a mix with an estimate', () => {
  const mix = buildMixFood({ name: { en: 'Mulah', ar: 'ملاح' }, ingredients: JUICE, servings: 1 });
  let list = upsertCustom([], mix);
  assert.equal(list.length, 1);
  const estimate = aiFoodFromItem({ name: 'Mulah', grams: 100, kcal: 90 });
  list = upsertCustom(list, estimate);
  assert.equal(list.length, 1);
  assert.ok(list[0].mix, 'the hand-built mix survives');

  const plain = aiFoodFromItem({ name: 'Kisra', grams: 100, kcal: 200 });
  list = upsertCustom(list, plain);
  assert.equal(list.length, 2);
  const updated = aiFoodFromItem({ name: 'kisra', grams: 100, kcal: 220 });
  list = upsertCustom(list, updated);
  assert.equal(list.length, 2);
  assert.equal(list.find((f) => sameFoodName(f.name, 'Kisra')).kcal, 220);
});

test('name matching folds Arabic marks and case, across name shapes', () => {
  assert.ok(sameFoodName('Mulah', 'mulah'));
  assert.ok(sameFoodName('مَلاح', 'ملاح'));
  assert.ok(sameFoodName({ en: 'Mulah', ar: 'ملاح' }, 'ملاح'));
  assert.ok(sameFoodName('Mulah', { en: 'mulah', ar: 'أرز' }));
  assert.ok(!sameFoodName('Mulah', 'Kisra'));
});
