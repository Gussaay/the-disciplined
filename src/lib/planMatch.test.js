import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchPlanItems } from './planMatch.js';
import { TRAINER_PLAN } from '../data/trainerPlan.js';

const breakfast1 = TRAINER_PLAN.meals[0].options[0]; // egg 150, baladi 120, qareesh 50, veg 100

test('plan-written entries match by key, with target vs actual', () => {
  const entries = [
    { id: 'a', key: 'egg', grams: 150, name: { en: 'Egg', ar: 'بيض' } },
    { id: 'b', key: 'baladi', grams: 100, name: { en: 'Baladi bread', ar: 'عيش بلدي' } },
  ];
  const m = matchPlanItems(breakfast1, entries);
  assert.equal(m.entryPlan.get('a'), 0);
  assert.equal(m.entryPlan.get('b'), 1);
  assert.equal(m.plan[0].grams, 150);
  assert.equal(m.actual.get(0), 150);
  assert.equal(m.actual.get(1), 100); // ate 100 of the 120 g target
  assert.deepEqual(m.missing.map((x) => x.grams), [50, 100]); // cottage cheese + veg untouched
});

test('a manually added food matches by its database id, duplicates add up', () => {
  const entries = [
    { id: 'a', foodId: 'egg', grams: 100, name: { en: 'Egg, boiled', ar: 'بيض مسلوق' } },
    { id: 'b', foodId: 'egg', grams: 50, name: { en: 'Egg, boiled', ar: 'بيض مسلوق' } },
  ];
  const m = matchPlanItems(breakfast1, entries);
  assert.equal(m.actual.get(0), 150);
});

test('an older plan entry without a key still matches by name', () => {
  const entries = [{ id: 'a', grams: 120, name: { en: 'Baladi bread', ar: 'عيش بلدي' }, source: 'trainer' }];
  const m = matchPlanItems(breakfast1, entries);
  assert.equal(m.entryPlan.get('a'), 1);
  assert.equal(m.actual.get(1), 120);
});

test('an item that is not in the option is off-plan', () => {
  const entries = [{ id: 'a', foodId: 'tuna_can', grams: 150, name: { en: 'Tuna in water, canned', ar: 'تونة' } }];
  const m = matchPlanItems(breakfast1, entries);
  assert.equal(m.entryPlan.has('a'), false);
  assert.equal(m.missing.length, 4);
});
