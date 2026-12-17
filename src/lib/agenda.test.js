import test from 'node:test';
import assert from 'node:assert/strict';
import { formatClock, habitStats, timeLeftToday, todayPercent, toggleHabit, weekKeys } from './agenda.js';

test('agenda helpers', () => {
  assert.deepEqual(timeLeftToday(new Date(2026, 11, 17, 17, 24)), { hours: 6, minutes: 36 });
  assert.equal(weekKeys('2026-12-17')[0], '2026-12-13');
  const h = { id: 'x', log: { '2026-12-15': { done: true, seconds: 60 }, '2026-12-16': { done: false }, '2026-12-17': { done: true, seconds: 120 } } };
  const s = habitStats(h, '2026-12-17');
  assert.equal(s.completed, 2); assert.equal(s.missed, 1); assert.equal(s.percent, 67);
  assert.equal(s.seconds, 180); assert.equal(s.averageSeconds, 90);
  assert.equal(todayPercent([h], '2026-12-17'), 100);
  assert.equal(toggleHabit([h], 'x', '2026-12-17')[0].log['2026-12-17'].done, false);
  assert.equal(formatClock(3661), '01:01:01');
});
