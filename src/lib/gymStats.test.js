import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lastWeeks, muscleStats, toolProgress, weekStartKey, weeklyVolume } from './gymStats.js';

// 2026-11-30 is a Monday; 2026-11-29 a Sunday.
test('weekStartKey lands on the Monday of the week', () => {
  assert.equal(weekStartKey('2026-11-30'), '2026-11-30');
  assert.equal(weekStartKey('2026-11-29'), '2026-11-23');
  assert.equal(weekStartKey('2026-12-02'), '2026-11-30');
});

test('lastWeeks returns whole Monday-Sunday weeks ending this week', () => {
  const weeks = lastWeeks(2, '2026-11-30');
  assert.deepEqual(weeks, [
    { start: '2026-11-23', end: '2026-11-29' },
    { start: '2026-11-30', end: '2026-12-06' },
  ]);
});

const S = (id, date, exercises) => ({ id, date, startedAt: 1, endedAt: 2, exercises });
const E = (exerciseId, sets) => ({ exerciseId, unit: 'kg', sets });
const SET = (weight, reps) => ({ weight, reps, done: true });

const sessions = [
  S('a', '2026-11-24', [E('bench_press', [SET(60, 10), SET(60, 8)])]), // last week, chest
  S('b', '2026-11-30', [E('bench_press', [SET(65, 10)]), E('lat_pulldown', [SET(50, 12)])]), // this week
  S('c', '2026-10-01', [E('bench_press', [SET(40, 10)])]), // outside an 8-week window? no: inside
  { id: 'open', date: '2026-11-30', startedAt: 1, exercises: [E('bench_press', [SET(1, 1)])] }, // unfinished: ignored
];
const index = { bench_press: { muscle: 'chest' }, lat_pulldown: { muscle: 'back' } };

test('muscleStats totals, weekly buckets and trend', () => {
  const rows = muscleStats(sessions, index, { weeks: 2, today: '2026-11-30' });
  const chest = rows.find((r) => r.muscle === 'chest');
  assert.equal(chest.sets, 3);
  assert.equal(chest.volume, 60 * 10 + 60 * 8 + 65 * 10);
  assert.deepEqual(chest.weeklySets, [2, 1]);
  assert.equal(chest.trend, -1);
  const back = rows.find((r) => r.muscle === 'back');
  assert.equal(back.sets, 1);
  assert.equal(back.sessions, 1);
});

test('toolProgress groups exercises by tool and tracks last use', () => {
  const tools = [{ id: 'bench', exerciseIds: ['bench_press'] }, { id: 'cable', exerciseIds: ['lat_pulldown'] }];
  const rows = toolProgress(sessions, tools, { weeks: 2, today: '2026-11-30' });
  assert.equal(rows.length, 2);
  assert.equal(rows[0].toolId, 'bench');
  assert.equal(rows[0].sessions, 2);
  assert.equal(rows[0].lastDate, '2026-11-30');
  assert.deepEqual(rows[0].weeklyVolume, [60 * 10 + 60 * 8, 65 * 10]);
});

test('weeklyVolume sums finished sessions per week', () => {
  const rows = weeklyVolume(sessions, { weeks: 2, today: '2026-11-30' });
  assert.equal(rows[0].sessions, 1);
  assert.equal(rows[1].sessions, 1);
  assert.equal(rows[1].sets, 2);
});
