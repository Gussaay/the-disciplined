import { test } from 'node:test';
import assert from 'node:assert/strict';
import { weeklyReport, levelReadiness } from './weeklyReport.js';

test('weekly report compares last 7 days with the 7 before', () => {
  const log = {
    '2026-12-13': { minutes: 30, done: { a: true } },
    '2026-12-12': { minutes: 30 },
    '2026-12-05': { minutes: 20 },
  };
  const r = weeklyReport(log, '2026-12-13');
  assert.equal(r.thisWeek.minutes, 60);
  assert.equal(r.thisWeek.activeDays, 2);
  assert.equal(r.lastWeek.minutes, 20);
  assert.equal(r.delta, 200);
});

test('level readiness needs 80% of lines passed', () => {
  const rows = [
    { level: 'B2', perf: { total: 100, passed: 85 } },
    { level: 'B1', perf: { total: 50, passed: 50 } },
  ];
  assert.equal(levelReadiness(rows, 'B2').ready, true);
  const rows2 = [{ level: 'B2', perf: { total: 100, passed: 60 } }];
  const r = levelReadiness(rows2, 'B2');
  assert.equal(r.ready, false);
  assert.equal(r.remaining, 20);
});
