import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bodyType, idealWeight, zoneColors, planTargets, bodyAiPrompt, readBodyAi } from './bodyAnalysis.js';

const slim = { weight: 57.2, bmi: 18.9, fat: 9.3, muscle: 48.8, water: 60.1, visceral: 3, bone: 3.1, protein: 25.2, bmr: 1450 };
const profile = { height: 174, age: 35, sex: 'male', activity: 'moderate' };

test('body type and ideal weight', () => {
  assert.equal(bodyType({ ...slim, bmi: 18.2 }), 'slimMuscular');
  assert.equal(bodyType({ ...slim, bmi: 22, fat: 15 }), 'healthy');
  assert.equal(bodyType({ ...slim, bmi: 27, fat: 12 }), 'muscular');
  assert.equal(idealWeight(174), 65.1);
});

test('zones colour by status: low fat abdomen blue, muscle green', () => {
  const z = zoneColors(slim, profile);
  assert.equal(z.abdomen, '#38BDF8');
  assert.equal(z.chest, '#22C55E');
  assert.equal(z.head, '#22C55E');
  const heavy = zoneColors({ ...slim, bmi: 32, fat: 31, visceral: 16 }, profile);
  assert.equal(heavy.head, '#DC2626');
  assert.equal(heavy.abdomen, '#DC2626');
});

test('targets: lean gain surplus and protein', () => {
  const t = planTargets(slim, profile);
  assert.equal(t.direction, 'gain');
  assert.equal(t.kcal, t.maintenance + 300);
  assert.ok(t.protein >= 110);
});

test('prompt carries measurements and JSON shape; reader is defensive', () => {
  const p = bodyAiPrompt({ latest: slim, profile, targets: planTargets(slim, profile), lang: 'ar' });
  assert.match(p.prompt, /57\.2kg/);
  assert.match(p.system, /never advise gaining mostly fat/);
  const r = readBodyAi({ summary: 'x', diet: 'one', training: ['a', 'b'] });
  assert.deepEqual(r.diet, ['one']);
  assert.equal(r.training.length, 2);
});
