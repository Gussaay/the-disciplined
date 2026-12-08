import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  JUZ_NAMES,
  JUZ_STARTS,
  SURAHS_N,
  TOTAL_VERSES,
  daysToFinish,
  finishKhatma,
  juzOf,
  khatmaProgress,
  moveBookmark,
  positionIndex,
  versesBefore,
} from './quranProgress.js';

const surahs = JSON.parse(readFileSync(new URL('../data/surahs.json', import.meta.url), 'utf8'));

test('verse counts match the app surah data and total 6236', () => {
  assert.equal(SURAHS_N.length, 114);
  assert.deepEqual(SURAHS_N, surahs.map((s) => s.n));
  assert.equal(TOTAL_VERSES, 6236);
});

test('positions count verses from the start of the mushaf', () => {
  assert.equal(versesBefore(1), 0);
  assert.equal(versesBefore(2), 7);
  assert.equal(positionIndex(1, 7), 7);
  assert.equal(positionIndex(2, 1), 8);
  assert.equal(positionIndex(114, 6), TOTAL_VERSES);
  assert.equal(positionIndex(1, 0), 0);
});

test('juz boundaries follow the standard 30-juz division', () => {
  assert.equal(JUZ_STARTS.length, 30);
  assert.equal(JUZ_NAMES.length, 30);
  assert.equal(juzOf(1, 1), 1);
  assert.equal(juzOf(2, 141), 1);
  assert.equal(juzOf(2, 142), 2);
  assert.equal(juzOf(2, 253), 3);
  assert.equal(juzOf(18, 74), 15);
  assert.equal(juzOf(18, 75), 16);
  assert.equal(juzOf(27, 56), 20);
  assert.equal(juzOf(78, 1), 30);
  assert.equal(juzOf(114, 6), 30);
  // Every juz start lands in its own juz, and starts are strictly increasing.
  JUZ_STARTS.forEach(([s, a], i) => assert.equal(juzOf(s, a), i + 1));
});

test('khatma progress follows the bookmark', () => {
  const fresh = khatmaProgress({});
  assert.equal(fresh.read, 0);
  assert.equal(fresh.juz, 1);
  assert.equal(fresh.done, false);

  const mid = khatmaProgress({ last: { s: 2, a: 142 } });
  assert.equal(mid.read, 149);
  assert.equal(mid.juz, 2);
  assert.equal(mid.inJuz, 1);
  assert.equal(mid.remaining, TOTAL_VERSES - 149);

  const end = khatmaProgress({ last: { s: 114, a: 6 }, khatmas: ['2026-01-01'] });
  assert.equal(end.done, true);
  assert.equal(end.percent, 100);
  assert.equal(end.khatmas, 1);
});

test('finishing a khatma records the date and clears the bookmark', () => {
  const q = { goal: 20, log: { '2026-12-08': 20 }, last: { s: 114, a: 6 } };
  const next = finishKhatma(q, '2026-12-08');
  assert.equal(next.last, null);
  assert.deepEqual(next.khatmas, ['2026-12-08']);
  assert.equal(next.goal, 20);
  assert.deepEqual(next.log, q.log);
  const again = finishKhatma(next, '2027-01-15');
  assert.equal(again.khatmas.length, 2);
});

test('days to finish uses the daily goal', () => {
  assert.equal(daysToFinish(0, 20), 0);
  assert.equal(daysToFinish(100, 20), 5);
  assert.equal(daysToFinish(101, 20), 6);
  assert.equal(daysToFinish(100, 0), null);
});

test('moving the bookmark still counts the day verses as before', () => {
  const q = moveBookmark({}, 2, 10, '2026-12-08');
  assert.deepEqual(q.last, { s: 2, a: 10 });
  assert.equal(q.log['2026-12-08'], 10);
  const q2 = moveBookmark(q, 2, 25, '2026-12-08');
  assert.equal(q2.log['2026-12-08'], 25);
  const q3 = moveBookmark(q2, 2, 5, '2026-12-08');
  assert.equal(q3.log['2026-12-08'], 25);
});
