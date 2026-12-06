import test from 'node:test';
import assert from 'node:assert/strict';
import { assessLevel, candidatePool, generateProgram, startProgramDay, workFor, RISKY } from './program.js';
import { EQUIPMENT, EXERCISES } from '../data/equipment.js';

const answers = (over = {}) => ({
  experience: 'm6_24', goal: 'muscle', days: 3, gear: 'gym', pushups: 'many', limitations: [], ...over,
});

test('assessment: every level is reachable', () => {
  assert.equal(assessLevel(answers({ experience: 'never', pushups: 'none' })).level, 'beginner');
  assert.equal(assessLevel(answers({ experience: 'lt6', pushups: 'some' })).level, 'beginner'); // 1 + 1
  assert.equal(assessLevel(answers({ experience: 'm6_24', pushups: 'some' })).level, 'intermediate'); // 2 + 1
  assert.equal(assessLevel(answers({ experience: 'gt24', pushups: 'many' })).level, 'advanced'); // 3 + 2
  assert.equal(assessLevel(answers({ experience: 'gt24', pushups: 'lots' })).level, 'advanced'); // 3 + 3
});

test('assessment: edge cases — never trained caps at beginner, missing answers are a beginner', () => {
  assert.equal(assessLevel(answers({ experience: 'never', pushups: 'lots' })).level, 'beginner');
  assert.equal(assessLevel({}).level, 'beginner');
  assert.equal(assessLevel(null).level, 'beginner');
  assert.equal(assessLevel(answers({ experience: 'lt6', pushups: 'lots' })).level, 'intermediate'); // 1 + 3, no cap needed
});

test('work: rep ranges differ by goal, sets shift with level', () => {
  assert.equal(workFor('strength', 'intermediate').reps, '4–6');
  assert.equal(workFor('muscle', 'intermediate').reps, '8–12');
  assert.equal(workFor('fat', 'intermediate').reps, '12–15');
  assert.equal(workFor('fitness', 'intermediate').reps, '10–15');
  assert.ok(workFor('muscle', 'beginner').sets < workFor('muscle', 'intermediate').sets);
  assert.ok(workFor('muscle', 'advanced').sets > workFor('muscle', 'intermediate').sets);
  for (const goal of ['strength', 'muscle', 'fat', 'fitness']) {
    for (const level of ['beginner', 'intermediate', 'advanced']) {
      const { sets } = workFor(goal, level);
      assert.ok(sets >= 2 && sets <= 5, `${goal}/${level} sets ${sets}`);
    }
  }
});

test('generator: the week has exactly the days asked for, in the right shape', () => {
  for (const days of [2, 3, 4, 5]) {
    const p = generateProgram(answers({ days }));
    assert.equal(p.days.length, days);
    assert.equal(p.daysPerWeek, days);
    assert.equal(p.nextDayIndex, 0);
    for (const day of p.days) {
      assert.ok(day.nameEn && day.nameAr);
      assert.ok(day.items.length >= 4, `${day.nameEn} has ${day.items.length} items`);
    }
  }
  const ppl = generateProgram(answers({ days: 3, experience: 'gt24', pushups: 'lots' }));
  assert.deepEqual(ppl.days.map((d) => d.nameEn), ['Push', 'Pull', 'Legs']);
  const full = generateProgram(answers({ days: 3 }));
  assert.deepEqual(full.days.map((d) => d.nameEn), ['Full body A', 'Full body B', 'Full body C']);
  const ul = generateProgram(answers({ days: 4 }));
  assert.deepEqual(ul.days.map((d) => d.nameEn), ['Upper 1', 'Lower 1', 'Upper 2', 'Lower 2']);
});

test('generator: every item is a real catalogue exercise on the named tool', () => {
  const toolIds = new Set(EQUIPMENT.map((t) => t.id));
  for (const gear of ['gym', 'dumbbells', 'bodyweight']) {
    const p = generateProgram(answers({ gear, days: 5 }));
    for (const day of p.days) {
      for (const item of day.items) {
        assert.ok(toolIds.has(item.toolId), item.toolId);
        const exercise = EXERCISES[item.exerciseId];
        assert.ok(exercise, item.exerciseId);
        assert.equal(exercise.equipment, item.toolId);
        assert.ok(item.sets >= 2 && item.sets <= 5);
        assert.ok(typeof item.reps === 'string' && item.reps.includes('–'));
      }
    }
  }
});

test('generator: the equipment answer limits the tools', () => {
  const gymTools = new Set(generateProgram(answers({ gear: 'gym', days: 5 })).days.flatMap((d) => d.items.map((i) => i.toolId)));
  assert.ok(gymTools.has('leg_press') || gymTools.has('rack'));
  const home = generateProgram(answers({ gear: 'bodyweight', days: 5 }));
  for (const day of home.days) {
    for (const item of day.items) assert.ok(['bodyweight', 'bands'].includes(item.toolId), item.toolId);
  }
  const db = generateProgram(answers({ gear: 'dumbbells', days: 5 }));
  for (const day of db.days) {
    for (const item of day.items) assert.ok(['dumbbells', 'bodyweight', 'bands'].includes(item.toolId), item.toolId);
  }
  assert.ok(db.days.flatMap((d) => d.items).some((i) => i.toolId === 'dumbbells'));
});

test('generator: limitations keep the risky exercises out', () => {
  for (const area of Object.keys(RISKY)) {
    const p = generateProgram(answers({ days: 5, limitations: [area] }));
    const used = new Set(p.days.flatMap((d) => d.items.map((i) => i.exerciseId)));
    for (const id of RISKY[area]) assert.ok(!used.has(id), `${area}: ${id} slipped in`);
    assert.deepEqual(p.limitations, [area]);
  }
  // The same tool can still appear through a safer exercise (rack without squat/deadlift).
  const back = generateProgram(answers({ days: 4, limitations: ['back'] }));
  const backPool = candidatePool('gym', ['back']);
  assert.ok(backPool.some((c) => c.toolId === 'rack'));
  assert.ok(!backPool.some((c) => c.exerciseId === 'deadlift'));
  assert.ok(back.days.every((d) => d.items.length >= 4));
});

test('generator: goal drives the rep range of every item', () => {
  for (const [goal, reps] of [['strength', '4–6'], ['muscle', '8–12'], ['fat', '12–15'], ['fitness', '10–15']]) {
    const p = generateProgram(answers({ goal, days: 4 }));
    assert.equal(p.goal, goal);
    for (const day of p.days) for (const item of day.items) assert.equal(item.reps, reps);
  }
});

test('generator: muscle balance — no day stacks one muscle, the big three show up in a full-body week', () => {
  const p = generateProgram(answers({ days: 3 }));
  const weekMuscles = new Set();
  for (const day of p.days) {
    const counts = {};
    for (const item of day.items) {
      const muscle = EXERCISES[item.exerciseId].muscle;
      counts[muscle] = (counts[muscle] || 0) + 1;
      weekMuscles.add(muscle);
      assert.ok(counts[muscle] <= 2, `${day.nameEn}: ${muscle} x${counts[muscle]}`);
    }
    // No exercise repeats inside one day.
    assert.equal(new Set(day.items.map((i) => i.exerciseId)).size, day.items.length);
  }
  for (const muscle of ['chest', 'back', 'legs']) assert.ok(weekMuscles.has(muscle), muscle);
  // Consecutive full-body days do not simply repeat each other.
  assert.notDeepEqual(p.days[0].items.map((i) => i.exerciseId), p.days[1].items.map((i) => i.exerciseId));
});

test('generator: stored shape matches the program store contract', () => {
  const p = generateProgram(answers({ days: 4, gear: 'dumbbells', limitations: ['knees'] }), 12345);
  assert.deepEqual(Object.keys(p).sort(), ['createdAt', 'days', 'daysPerWeek', 'equipment', 'goal', 'level', 'limitations', 'nextDayIndex'].sort());
  assert.equal(p.createdAt, 12345);
  assert.equal(p.equipment, 'dumbbells');
  assert.equal(p.level, 'intermediate');
});

test('startProgramDay: session carries the day, the set counts and the rep targets', () => {
  const p = generateProgram(answers({ days: 3 }));
  const s = startProgramDay(p, 1, []);
  assert.equal(s.programDay, 1);
  assert.equal(s.exercises.length, p.days[1].items.length);
  s.exercises.forEach((entry, i) => {
    assert.equal(entry.sets.length, p.days[1].items[i].sets);
    assert.equal(entry.targetReps, p.days[1].items[i].reps);
    assert.ok(entry.sets.every((set) => !set.done));
  });
  assert.equal(startProgramDay(p, 9, []), null);
  assert.equal(startProgramDay(null, 0, []), null);
});
