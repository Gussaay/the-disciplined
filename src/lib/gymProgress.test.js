import test from 'node:test';
import assert from 'node:assert/strict';
import { checkRecord, exerciseRecords, muscleRecovery, nextSuggestion, recoveryStatus, regionRecovery, suggestionStep, swapCandidates, swapTool } from './gymProgress.js';

const set = (weight, reps, done = true) => ({ weight, reps, done });
const session = (id, date, startedAt, exercises) => ({ id, date, startedAt, endedAt: startedAt + 45 * 60000, exercises });
const benchSession = (id, date, startedAt, sets) => session(id, date, startedAt, [{ exerciseId: 'bench_press', sets }]);

test('exercise records: heaviest weight, reps at it, best 1RM and best set volume', () => {
  const records = exerciseRecords([
    benchSession('a', '2026-01-01', 1, [set(50, 10), set(60, 5)]),
    benchSession('b', '2026-01-03', 2, [set(60, 7), set(40, 12), set(70, 3, false)]),
  ]);
  const r = records.bench_press;
  assert.equal(r.maxWeight, 60);
  assert.equal(r.repsAtMax, 7);
  assert.equal(r.best1rm, 74); // 60 x 7 by Epley
  assert.equal(r.bestSetVolume, 500); // 50 x 10
  assert.equal(r.maxReps, 12);
  assert.equal(r.date, '2026-01-03');
});

test('check record: weight first, then reps at that weight, then estimated 1RM', () => {
  const r = exerciseRecords([benchSession('a', '2026-01-01', 1, [set(60, 7)])]).bench_press;
  assert.equal(checkRecord(r, set(62.5, 4)), 'weight'); // heavier, even with fewer reps
  assert.equal(checkRecord(r, set(60, 8)), 'reps'); // same weight, one more rep
  assert.equal(checkRecord(r, set(55, 12)), '1rm'); // lighter but a better estimated max
  assert.equal(checkRecord(r, set(60, 7)), null); // equal is not a record
  assert.equal(checkRecord(r, set(50, 5)), null);
  assert.equal(checkRecord(null, set(20, 10)), 'weight'); // first weighted set ever
  assert.equal(checkRecord(null, set(0, 0)), null);
  assert.equal(checkRecord(r, set(0, 0)), null);
});

test('check record: bodyweight bests are counted by reps', () => {
  const r = exerciseRecords([session('a', '2026-01-01', 1, [{ exerciseId: 'pushup', sets: [set('', 15)] }])]).pushup;
  assert.equal(checkRecord(r, set('', 16)), 'reps');
  assert.equal(checkRecord(r, set('', 15)), null);
});

test('next suggestion: raise, build, repeat and deload branches', () => {
  assert.deepEqual(nextSuggestion({ sets: [set(50, 12), set(50, 12)] }), { weight: 52.5, reps: 8, kind: 'raise' });
  assert.deepEqual(nextSuggestion({ sets: [set(50, 12), set(50, 10)] }), { weight: 50, reps: 11, kind: 'build' });
  assert.deepEqual(nextSuggestion({ sets: [set(50, 12), set(50, 7)] }), { weight: 50, reps: 7, kind: 'repeat' });
  assert.deepEqual(nextSuggestion({ sets: [set(50, 8), set(50, 4)] }), { weight: 47.5, reps: 8, kind: 'deload' });
  assert.deepEqual(nextSuggestion({ sets: [set(50, 12), set(50, 12)] }, { step: 2 }), { weight: 52, reps: 8, kind: 'raise' });
  assert.deepEqual(nextSuggestion({ sets: [set(0, 9)] }), { weight: 0, reps: 10, kind: 'build' });
  assert.equal(nextSuggestion(null), null);
  assert.equal(nextSuggestion({ sets: [] }), null);
});

test('suggestion step: dumbbells move in smaller steps', () => {
  assert.equal(suggestionStep({ equipment: 'dumbbells' }), 2);
  assert.equal(suggestionStep({ equipment: 'bench' }), 2.5);
  assert.equal(suggestionStep(null), 2.5);
  assert.equal(suggestionStep(undefined), 2.5);
});

const tool = (id, muscle, exerciseIds) => ({ id, exercises: exerciseIds.map((x) => ({ id: x, muscle, unit: 'kg' })) });
const CHEST_A = tool('bench', 'chest', ['bench_press']);
const CHEST_B = tool('chest_machine', 'chest', ['machine_chest_press']);
const CHEST_C = tool('cables', 'chest', ['pec_fly']);
const BACK_A = tool('cables_row', 'back', ['seated_row']);
const ALL_TOOLS = [CHEST_A, CHEST_B, CHEST_C, BACK_A];

test('swap candidates: same primary muscle, not itself, not already in the session', () => {
  const active = { exercises: [{ exerciseId: 'bench_press', sets: [] }, { exerciseId: 'pec_fly', sets: [] }] };
  assert.deepEqual(swapCandidates(CHEST_A, ALL_TOOLS, active).map((t) => t.id), ['chest_machine']);
  assert.deepEqual(swapCandidates(BACK_A, ALL_TOOLS, active), []);
  assert.deepEqual(swapCandidates(null, ALL_TOOLS, active), []);
});

test('swap tool: replaces its entries in place and keeps other tools\u2019 logged sets', () => {
  const history = [benchSession('h', '2026-01-01', 1, [set(50, 10), set(50, 9)])];
  const active = {
    id: 'now',
    exercises: [
      { exerciseId: 'seated_row', unit: 'kg', sets: [set(40, 10)] },
      { exerciseId: 'bench_press', unit: 'kg', sets: [set(50, 8)] },
      { exerciseId: 'machine_chest_press', unit: 'kg', sets: [] },
    ],
    doneTools: ['bench'],
  };
  const swapped = swapTool(active, CHEST_A, CHEST_B, history);
  // the bench entries are gone, the row's logged set is untouched
  assert.equal(swapped.exercises.some((e) => e.exerciseId === 'bench_press'), false);
  assert.deepEqual(swapped.exercises[0], active.exercises[0]);
  // the new tool's main exercise lands where the old one was, prefilled from its own history (none: 3 blank sets)
  const added = swapped.exercises[1];
  assert.equal(added.exerciseId, 'machine_chest_press');
  assert.equal(added.sets.length, 3);
  assert.deepEqual(swapped.doneTools, []);
  // swapping a tool for itself, or with missing pieces, changes nothing
  assert.equal(swapTool(active, CHEST_A, CHEST_A, history), active);
  assert.equal(swapTool(active, null, CHEST_B, history), active);
});

test('recovery status bands', () => {
  assert.equal(recoveryStatus(null), 'never');
  assert.equal(recoveryStatus(0), 'recovering');
  assert.equal(recoveryStatus(1), 'recovering');
  assert.equal(recoveryStatus(2), 'almost');
  assert.equal(recoveryStatus(3), 'almost');
  assert.equal(recoveryStatus(4), 'ready');
  assert.equal(recoveryStatus(9), 'ready');
});

test('muscle recovery: last trained day per muscle from finished sessions only', () => {
  const index = { bench_press: { muscle: 'chest' }, seated_row: { muscle: 'back' } };
  const sessions = [
    benchSession('a', '2026-01-05', 1, [set(50, 10)]),
    session('b', '2026-01-02', 2, [{ exerciseId: 'seated_row', sets: [set(40, 10)] }]),
    { id: 'open', date: '2026-01-06', startedAt: 3, exercises: [{ exerciseId: 'bench_press', sets: [set(60, 5)] }] }, // not finished
    benchSession('c', '2026-01-06', 4, [set(55, 8, false)]), // no finished set
  ];
  const rec = muscleRecovery(sessions, index, '2026-01-06');
  assert.deepEqual(rec.chest, { muscle: 'chest', lastDate: '2026-01-05', daysSince: 1, status: 'recovering' });
  assert.deepEqual(rec.back, { muscle: 'back', lastDate: '2026-01-02', daysSince: 4, status: 'ready' });
});

test('region recovery: primary regions of finished sets, resolved by the given targets fn', () => {
  const targets = (id) => (id === 'bench_press' ? { primary: ['chest'] } : { primary: ['lats', 'mid_back'] });
  const sessions = [
    benchSession('a', '2026-01-04', 1, [set(50, 10)]),
    session('b', '2026-01-06', 2, [{ exerciseId: 'seated_row', sets: [set(40, 10)] }]),
  ];
  const rec = regionRecovery(sessions, targets, '2026-01-06');
  assert.deepEqual(rec.chest, { daysSince: 2, status: 'almost' });
  assert.deepEqual(rec.lats, { daysSince: 0, status: 'recovering' });
  assert.deepEqual(rec.mid_back, { daysSince: 0, status: 'recovering' });
});
