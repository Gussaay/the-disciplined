import { test } from 'node:test';
import assert from 'node:assert';
import { unifiedFoodSearch } from './foodSearch.js';

const data = {
  custom: [{ id: 'c1', name: 'فاصوليا خضراء مطبوخة' }],
  foods: [{ id: 'f1', name: { en: 'Green beans', ar: 'فاصوليا خضراء' } }, { id: 'f2', name: { en: 'Rice', ar: 'أرز' } }],
  meals: [{ id: 'm1', name: 'غداء الجمعة', items: [{ name: 'فاصوليا' }] }],
  dbFoods: [{ id: 'd1', name: { en: 'Beans, snap, green, cooked' } }],
};

test('searches every source at once', () => {
  const r = unifiedFoodSearch('فاصوليا', data);
  assert.equal(r.mine.length, 1);
  assert.equal(r.list.length, 1);
  assert.equal(r.meals.length, 1);
  assert.equal(r.total, 3);
});

test('english query hits list and database', () => {
  const r = unifiedFoodSearch('beans', data);
  assert.equal(r.list.length, 1);
  assert.equal(r.database.length, 1);
});

test('empty query finds nothing (AI item stays hidden)', () => {
  assert.equal(unifiedFoodSearch('  ', data).total, 0);
});
