import test from 'node:test';
import assert from 'node:assert/strict';
import { KEGEL_LEVELS, kegelPlan, kegelStreak, planSeconds } from './kegel.js';

test('kegel plans follow the hold/rest pattern and grow by level', () => {
  const p0 = kegelPlan(0);
  // 8 slow pairs + 5 quick pairs + a final rest.
  assert.equal(p0.length, 8 * 2 + 5 * 2 + 1);
  assert.deepEqual(p0[0], { kind: 'hold', seconds: 3 });
  assert.deepEqual(p0[1], { kind: 'rest', seconds: 3 });
  assert.equal(p0[p0.length - 1].seconds, 10);
  assert.equal(planSeconds(p0), 8 * 6 + 5 * 2 + 10);
  const p3 = kegelPlan(3);
  assert.equal(p3[0].seconds, KEGEL_LEVELS[3].hold);
  // Out-of-range levels clamp to the ends.
  assert.equal(kegelPlan(99)[0].seconds, 10);
  assert.equal(kegelPlan(-2)[0].seconds, 3);
});

test('kegel streak counts consecutive trained days', () => {
  const before = (key) => ({ '2026-11-30': '2026-11-29', '2026-11-29': '2026-11-28', '2026-11-28': '2026-11-27' }[key] || null);
  const log = { '2026-11-30': 1, '2026-11-29': 2, '2026-11-27': 1 };
  assert.equal(kegelStreak(log, '2026-11-30', before), 2);
  // Nothing today yet: the streak still counts through yesterday.
  assert.equal(kegelStreak({ '2026-11-29': 1, '2026-11-28': 1 }, '2026-11-30', before), 2);
  assert.equal(kegelStreak({}, '2026-11-30', before), 0);
});
