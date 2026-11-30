import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addSessionForDay, addSetToExercise, appendExercise, newDaySession, patchSet, removeExercise, removeSession, removeSet } from './gymEdit.js';

const S = (id, date, exercises) => ({ id, date, startedAt: 1, endedAt: 2, exercises });
const base = () => [
  S('a', '2026-11-29', [{ exerciseId: 'bench_press', unit: 'kg', sets: [{ weight: 60, reps: 10, done: true }] }]),
  S('b', '2026-11-28', []),
];

test('newDaySession is a finished workout stamped on the chosen day', () => {
  const s = newDaySession('2026-11-20', 'Workout');
  assert.equal(s.date, '2026-11-20');
  assert.ok(s.endedAt > s.startedAt);
  assert.deepEqual(s.exercises, []);
});

test('addSessionForDay prepends a session for that day', () => {
  const out = addSessionForDay(base(), '2026-11-25', 'Workout');
  assert.equal(out.length, 3);
  assert.equal(out[0].date, '2026-11-25');
});

test('patchSet changes numbers and done follows completeness', () => {
  const input = base();
  let out = patchSet(input, 'a', 0, 0, { reps: 12 });
  assert.equal(out[0].exercises[0].sets[0].reps, 12);
  assert.equal(out[0].exercises[0].sets[0].done, true);
  out = patchSet(out, 'a', 0, 0, { reps: '' });
  assert.equal(out[0].exercises[0].sets[0].done, false);
  // the other session is untouched (same reference), and the input is not mutated
  assert.equal(out[1], input[1]);
  assert.equal(input[0].exercises[0].sets[0].reps, 10);
});

test('addSetToExercise copies the previous set; removeSet drops one', () => {
  let out = addSetToExercise(base(), 'a', 0);
  assert.equal(out[0].exercises[0].sets.length, 2);
  assert.deepEqual(out[0].exercises[0].sets[1], { weight: 60, reps: 10, done: true });
  out = removeSet(out, 'a', 0, 0);
  assert.equal(out[0].exercises[0].sets.length, 1);
});

test('appendExercise normalises done from the numbers; removeExercise and removeSession work', () => {
  const entry = { exerciseId: 'squat', unit: 'kg', sets: [{ weight: 80, reps: '' }, { weight: 80, reps: 5 }] };
  let out = appendExercise(base(), 'b', entry);
  assert.equal(out[1].exercises.length, 1);
  assert.equal(out[1].exercises[0].sets[0].done, false);
  assert.equal(out[1].exercises[0].sets[1].done, true);
  out = removeExercise(out, 'b', 0);
  assert.equal(out[1].exercises.length, 0);
  out = removeSession(out, 'b');
  assert.equal(out.length, 1);
  assert.equal(out[0].id, 'a');
});
