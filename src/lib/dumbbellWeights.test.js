import test from 'node:test';
import assert from 'node:assert/strict';
import {
  convertExerciseWeights,
  convertSessionWeights,
  convertSessionsWeights,
  isPairDumbbell,
  setVolume,
  totalWeight,
} from './dumbbellWeights.js';
import { sessionVolume, toolStats } from './gym.js';
import { exerciseRecords } from './gymProgress.js';

const oldChest = {
  exerciseId: 'db_press',
  unit: 'kg',
  sets: [
    { weight: 20, reps: 10, done: true },
    { weight: '25', reps: 8, done: true },
    { weight: '', reps: '', done: false },
  ],
};

test('paired dumbbells are entered per hand and totalled as both', () => {
  assert.equal(isPairDumbbell('db_press'), true);
  assert.equal(isPairDumbbell('db_row'), false); // one-arm row
  assert.equal(isPairDumbbell('goblet_squat'), false); // one dumbbell
  assert.equal(isPairDumbbell('db_triceps'), false); // one dumbbell, both hands
  assert.equal(totalWeight('db_press', { weight: 10 }), 20);
  assert.equal(setVolume('db_press', { weight: 10, reps: 10 }), 200);
});

test('old combined dumbbell records convert once, single dumbbells do not', () => {
  const converted = convertExerciseWeights(oldChest);
  assert.deepEqual(converted.sets.map((s) => s.weight), [10, 12.5, '']);
  assert.equal(converted.weightBasis, 'per-dumbbell');
  assert.equal(converted.loadFactor, 2);
  assert.equal(convertExerciseWeights(converted), converted);

  const single = { exerciseId: 'goblet_squat', sets: [{ weight: 20, reps: 10, done: true }] };
  assert.equal(convertExerciseWeights(single), single);
});

test('conversion covers history and the active workout without changing volume', () => {
  const session = {
    id: 's1',
    date: '2026-12-22',
    endedAt: 1,
    exercises: [
      oldChest,
      { exerciseId: 'db_row', unit: 'kg', sets: [{ weight: 20, reps: 10, done: true }] },
    ],
  };
  const [converted] = convertSessionsWeights([session]);
  assert.equal(converted.exercises[0].sets[0].weight, 10);
  assert.equal(converted.exercises[1].sets[0].weight, 20);
  assert.equal(sessionVolume(converted), 20 * 10 + 25 * 8 + 20 * 10);
  assert.equal(convertSessionWeights(converted), converted);

  const stats = toolStats([converted], ['db_press', 'db_row']);
  assert.equal(stats.volume, 20 * 10 + 25 * 8 + 20 * 10);
  assert.equal(stats.perExercise.db_press.volume, 20 * 10 + 25 * 8);

  const record = exerciseRecords([converted]).db_press;
  assert.equal(record.maxWeight, 12.5); // per dumbbell
  assert.equal(record.bestSetVolume, 200); // both dumbbells: 10 x 2 x 10 reps
});
