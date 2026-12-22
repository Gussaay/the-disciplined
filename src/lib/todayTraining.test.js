import test from 'node:test';
import assert from 'node:assert/strict';
import { trainingSummary, readTodayTraining } from './todayTraining.js';

const EX = {
  bench_press: { id: 'bench_press', name: { en: 'Bench press' }, muscle: 'chest', equipment: 'bench' },
  squat: { id: 'squat', name: { en: 'Squat' }, muscle: 'legs', equipment: 'rack' },
};


test('summarises recovery, weekly sets and performance', () => {
    const sessions = [{
      date: '2026-12-10', endedAt: 1,
      exercises: [{ exerciseId: 'bench_press', sets: [
        { weight: 60, reps: 12, done: true }, { weight: 60, reps: 12, done: true },
      ] }],
    }];
    const s = trainingSummary(sessions, EX, '2026-12-11');
    assert.equal(s.sessionsLast14Days, 1);
    assert.equal(s.weeklySets.chest, 2);
    assert.equal(s.recovery[0].status, 'recovering');
    assert.ok(s.performance[0].suggestion.includes('62.5'));
  });

test('validates AI plan against catalogue', () => {
    const plan = readTodayTraining(JSON.stringify({
      title: 'Legs', rationale: 'Chest trained yesterday.',
      exercises: [
        { exerciseId: 'squat', sets: 4, reps: '6-8', weightKg: 80, restSec: 180, why: 'Fresh' },
        { exerciseId: 'invented', sets: 3, reps: '10' },
      ],
    }), EX);
    assert.equal(plan.exercises.length, 1);
    assert.equal(plan.exercises[0].exerciseId, 'squat');
    assert.equal(readTodayTraining('no json', EX), null);
});

test('today prompt uses the app message shape the AI layer expects', async () => {
  const { todayTrainingPrompt } = await import('./todayTraining.js');
  const prompt = todayTrainingPrompt({ sessionsLast14Days: 0 }, EX, { lang: 'ar' });
  assert.equal(prompt.messages[0].role, 'user');
  assert.match(prompt.messages[0].text, /Goal:/);
  assert.equal(prompt.messages[0].content, undefined);
});
