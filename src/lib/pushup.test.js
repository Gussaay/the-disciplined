import { test } from 'node:test';
import assert from 'node:assert/strict';
import { jointAngle, elbowAngle, createRepCounter, buildPushupItems, pushupDue, pushupStreak, pushupTotals } from './pushup.js';

const L = (en) => en;
const kp = (name, x, y, score = 0.9) => ({ name, x, y, score });
const arm = (prefix, elbowDeg, score = 0.9) => {
  // Shoulder at (0,0), elbow at (1,0); the wrist is placed so the elbow
  // angle comes out at elbowDeg.
  const rad = ((180 - elbowDeg) * Math.PI) / 180;
  return [
    kp(`${prefix}_shoulder`, 0, 0, score),
    kp(`${prefix}_elbow`, 1, 0, score),
    kp(`${prefix}_wrist`, 1 + Math.cos(rad), Math.sin(rad), score),
  ];
};

test('jointAngle: straight is 180, a right angle is 90', () => {
  assert.equal(jointAngle({ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }), 180);
  assert.equal(jointAngle({ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }), 90);
  assert.equal(jointAngle(null, { x: 1, y: 0 }, { x: 2, y: 0 }), null);
});

test('elbowAngle reads the better-seen arm and ignores faint ones', () => {
  const bent = elbowAngle([...arm('left', 80), ...arm('right', 170, 0.4)]);
  assert.ok(Math.abs(bent.angle - 80) <= 1);
  assert.equal(elbowAngle([...arm('left', 80, 0.1), ...arm('right', 170, 0.1)]), null);
  assert.equal(elbowAngle([]), null);
});

test('the counter counts a full down-up as one rep, and only that', () => {
  const c = createRepCounter();
  assert.equal(c.update(170), null);
  assert.equal(c.update(120), null); // not deep enough
  assert.equal(c.update(90), 'down');
  assert.equal(c.update(100), null);
  assert.equal(c.update(160), 'rep');
  assert.equal(c.count, 1);
  assert.equal(c.update(165), null); // staying up counts nothing
  assert.equal(c.update(null), null);
  c.update(85);
  c.update(158);
  assert.equal(c.count, 2);
});

test('buildPushupItems: a week of alarms with nags, done days silent', () => {
  const now = new Date(2026, 11, 9, 4, 0, 0); // a Wednesday, before the alarm
  const config = { enabled: true, time: '05:30', reps: 12, days: [0, 1, 2, 3, 4, 5, 6], history: {} };
  const items = buildPushupItems({ config, L, now });
  assert.equal(items.length, 7 * 6); // alarm + 5 nags per day
  assert.ok(items.every((i) => i.channelId === 'alarm' && i.extra.kind === 'pushup'));
  assert.ok(items[0].body.includes('12 push-ups'));

  const doneToday = { ...config, history: { '2026-12-09': { reps: 12, done: true } } };
  assert.equal(buildPushupItems({ config: doneToday, L, now }).length, 6 * 6);

  const skipped = { ...config, history: { '2026-12-09': { reps: 3, done: false, skipped: true } } };
  const skippedItems = buildPushupItems({ config: skipped, L, now });
  assert.equal(skippedItems.filter((i) => i.at.getDate() === 9).length, 1); // the alarm only, no nags

  assert.deepEqual(buildPushupItems({ config: { ...config, enabled: false }, L, now }), []);
  const weekdays = buildPushupItems({ config: { ...config, days: [1] }, L, now });
  assert.ok(weekdays.every((i) => i.at.getDay() === 1));
});

test('pushupDue: only inside the 90 minutes after the time, and not when done', () => {
  const config = { enabled: true, time: '05:30', reps: 10, days: [0, 1, 2, 3, 4, 5, 6], history: {} };
  assert.equal(pushupDue(config, new Date(2026, 11, 9, 5, 29)).due, false);
  assert.equal(pushupDue(config, new Date(2026, 11, 9, 5, 45)).due, true);
  assert.equal(pushupDue(config, new Date(2026, 11, 9, 7, 30)).due, false);
  const done = { ...config, history: { '2026-12-09': { reps: 10, done: true } } };
  assert.equal(pushupDue(done, new Date(2026, 11, 9, 5, 45)).due, false);
});

test('streak and totals read the history the way the page writes it', () => {
  const history = {
    '2026-12-07': { reps: 10, done: true },
    '2026-12-08': { reps: 10, done: true },
    '2026-12-09': { reps: 4, done: false, skipped: true },
  };
  assert.equal(pushupStreak(history, new Date(2026, 11, 9, 8, 0)), 2);
  history['2026-12-09'] = { reps: 10, done: true };
  assert.equal(pushupStreak(history, new Date(2026, 11, 9, 8, 0)), 3);
  assert.deepEqual(pushupTotals(history), { days: 3, reps: 30 });
});
