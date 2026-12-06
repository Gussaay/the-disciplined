import { test } from 'node:test';
import assert from 'node:assert/strict';
import { moveEntries } from './foodMove.js';

const a = { id: 'a', meal: 'breakfast', grams: 100, kcal: 200 };
const b = { id: 'b', meal: 'lunch', grams: 50, kcal: 90 };
const c = { id: 'c', meal: 'dinner', grams: 80, kcal: 300 };

test('moves only the chosen ids and preserves the entry objects', () => {
  const log = { '2026-12-05': [a, b, c], '2026-12-06': [] };
  const next = moveEntries(log, '2026-12-05', '2026-12-06', ['a', 'c']);
  assert.deepEqual(next['2026-12-05'], [b]);
  assert.deepEqual(next['2026-12-06'], [a, c]);
  assert.equal(next['2026-12-06'][0], a); // same object, untouched
  assert.equal(log['2026-12-05'].length, 3); // input not mutated
});

test('creates the target day array when absent, appends after existing entries', () => {
  const existing = { id: 'x', meal: 'snack', grams: 10, kcal: 5 };
  const log = { '2026-12-05': [a], '2026-12-04': [existing] };
  const next = moveEntries(log, '2026-12-05', '2026-12-04', ['a']);
  assert.deepEqual(next['2026-12-04'], [existing, a]);
  const fresh = moveEntries(log, '2026-12-05', '2026-12-03', ['a']);
  assert.deepEqual(fresh['2026-12-03'], [a]);
});

test('moving to the same day is a no-op', () => {
  const log = { '2026-12-05': [a, b] };
  assert.equal(moveEntries(log, '2026-12-05', '2026-12-05', ['a']), log);
});

test('moving everything leaves the source day empty', () => {
  const log = { '2026-12-05': [a, b] };
  const next = moveEntries(log, '2026-12-05', '2026-12-06', ['a', 'b']);
  assert.deepEqual(next['2026-12-05'], []);
  assert.deepEqual(next['2026-12-06'], [a, b]);
});

test('ids that are not on the source day change nothing', () => {
  const log = { '2026-12-05': [a] };
  assert.equal(moveEntries(log, '2026-12-05', '2026-12-06', ['zzz']), log);
  assert.equal(moveEntries(log, '2026-12-07', '2026-12-06', ['a']), log);
});
