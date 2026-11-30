import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildLogReminders, buildMissedTaskItems } from './reminderPlan.js';

const L = (en) => en;
const MORNING = new Date('2026-11-30T07:00:00');

const sameDay = (items, day) => items.filter((n) => n.at.getDate() === day);

test('unlogged prayers get a reminder 30 min after the time and an alarm 1 h later', () => {
  // 00:30 is before Fajr in any timezone the prayer math can land in.
  const items = buildLogReminders({ L, now: new Date('2026-11-30T00:30:00') });
  const fajr = sameDay(items, 30).filter((n) => n.title.includes('Fajr'));
  assert.equal(fajr.length, 2);
  assert.equal(fajr[0].channelId, 'alert');
  assert.equal(fajr[1].channelId, 'alarm');
  assert.equal(fajr[1].at - fajr[0].at, 3600000);
});

test('a logged prayer gets neither reminder nor alarm', () => {
  const key = '2026-11-30';
  const items = buildLogReminders({ L, now: MORNING, prayerLog: { [key]: { fajr: { s: 'ontime', m: true } } } });
  assert.equal(sameDay(items, 30).filter((n) => n.title.includes('Fajr')).length, 0);
  assert.ok(sameDay(items, 30).some((n) => n.title.includes('Dhuhr')));
});

test('food: an entered meal is skipped, a missing meal reminds then alarms', () => {
  const key = '2026-11-30';
  const items = buildLogReminders({ L, now: MORNING, foodLog: { [key]: [{ meal: 'breakfast', kcal: 400 }] } });
  assert.equal(sameDay(items, 30).filter((n) => n.title.includes('breakfast')).length, 0);
  const lunch = sameDay(items, 30).filter((n) => n.title.includes('lunch'));
  assert.equal(lunch.length, 2);
  assert.equal(lunch[1].at - lunch[0].at, 3600000);
});

test('missed tasks: one combined 21:00 alarm naming the undone tasks', () => {
  const tasks = [
    { title: 'Call the bank', done: false, due: '2026-11-29' },
    { title: 'Buy tickets', done: false, due: '2026-11-30' },
    { title: 'Finished thing', done: true, due: '2026-11-29' },
    { title: 'Future thing', done: false, due: '2026-12-05' },
  ];
  const items = buildMissedTaskItems({ tasks, L, now: MORNING });
  const combined = items.find((n) => n.id === 900);
  assert.ok(combined);
  assert.equal(combined.channelId, 'alarm');
  assert.equal(combined.at.getHours(), 21);
  assert.ok(combined.body.includes('Call the bank'));
  assert.ok(!combined.body.includes('Finished'));
  assert.ok(!combined.body.includes('Future'));
});

test('a timed task with a reminder gets a +1h escalation alarm', () => {
  const tasks = [{ title: 'Dentist', done: false, remind: true, due: '2026-11-30', time: '10:00' }];
  const items = buildMissedTaskItems({ tasks, L, now: MORNING });
  const esc = items.find((n) => n.id === 100);
  assert.ok(esc);
  assert.equal(esc.at.getHours(), 11);
  assert.equal(esc.body, 'Dentist');
});
