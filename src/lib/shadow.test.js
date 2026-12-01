import { test } from 'node:test';
import assert from 'node:assert/strict';
import { levenshtein, scoreShadow, shadowWords, similarity, soundex } from './shadow.js';

test('normalisation expands contractions and Americanises spellings', () => {
  assert.deepEqual(shadowWords("I don't like the colour."), ['i', 'do', 'not', 'like', 'the', 'color']);
  assert.deepEqual(shadowWords('It’s five o’clock'), ['it', 'is', 'five', 'o', 'clock']);
});

test('levenshtein and similarity behave', () => {
  assert.equal(levenshtein('kitten', 'sitting'), 3);
  assert.equal(similarity('same', 'same'), 1);
  assert.ok(similarity('hospital', 'hospitals') >= 0.8);
  assert.ok(similarity('because', 'becouse') >= 0.55);
});

test('soundex groups homophones', () => {
  assert.equal(soundex('seas'), soundex('seize'));
  assert.equal(soundex('there'), soundex('their'));
  assert.notEqual(soundex('cat'), soundex('dog'));
});

test('a perfect repeat scores 100% and passes', () => {
  const r = scoreShadow('The city council has announced a new plan.', 'the city council has announced a new plan');
  assert.equal(r.score, 1);
  assert.equal(r.passed, true);
  assert.deepEqual(r.missedWords, []);
});

test('a near miss is close, a missing word is caught, names and numbers are free', () => {
  const r = scoreShadow(
    'Sara told 5000 patients that hospitals will change.',
    'sara told patients that hospitels change',
  );
  const byWord = Object.fromEntries(r.items.map((it) => [it.word, it.status]));
  assert.equal(byWord.sara, 'good'); // name, free pass
  assert.equal(byWord['5000'], 'good'); // number, free pass
  assert.equal(byWord.hospitals, 'good'); // one letter off: similarity 8/9 >= 0.85
  assert.equal(byWord.will, 'miss'); // missing is a miss — no leniency downgrade
  assert.ok(r.score < 1 && r.score >= 0.7);
});

test('no leniency: a missed word stays a miss, however good the rest is', () => {
  const target = 'one two three four five six seven eight';
  const r = scoreShadow(target, 'one two three four five six seven banana');
  const statuses = r.items.map((it) => it.status);
  assert.ok(statuses.includes('miss'), `expected a red miss, got ${statuses.join(',')}`);
  assert.equal(r.items.at(-1).status, 'miss');
});

test('strict: a sounds-alike word is close, never correct', () => {
  const r = scoreShadow('i watch the seas', 'i watch the seize');
  const byWord = Object.fromEntries(r.items.map((it) => [it.word, it.status]));
  assert.equal(byWord.seas, 'close'); // Soundex twin of "seize", but not the word
  assert.ok(r.score < 1);
});

test('a badly wrong line fails below 70%', () => {
  const r = scoreShadow('the government hopes the plan will bring care closer to homes', 'i went to the market yesterday and bought some bread and cheese');
  assert.ok(r.score < 0.7);
  assert.equal(r.passed, false);
});

test('alternatives: a word found in any transcript counts', () => {
  const r = scoreShadow('we need more nurses', ['we need more', 'we need more nurses']);
  assert.equal(r.score, 1);
});

test('performance summary counts attempts, passes and the average best score', async () => {
  const { shadowPerformance } = await import('./shadow.js');
  const book = { v1: { 0: { score: 1, passed: true }, 1: { score: 0.5, passed: false }, 3: { score: 0.9, passed: true } } };
  const perf = shadowPerformance(book, 'v1', 4);
  assert.equal(perf.attempted, 3);
  assert.equal(perf.passed, 2);
  assert.equal(perf.total, 4);
  assert.ok(Math.abs(perf.avg - 0.8) < 1e-9, `avg ${perf.avg}`);
  assert.deepEqual(shadowPerformance(book, 'missing', 4), { attempted: 0, passed: 0, total: 4, avg: 0 });
  assert.deepEqual(shadowPerformance(null, 'v1', 0), { attempted: 0, passed: 0, total: 0, avg: 0 });
});

test('the score book keeps the best attempt and a sticky pass', async () => {
  const { mergeShadowResult, shadowPassedCount } = await import('./shadow.js');
  const good = scoreShadow('the plan will work', 'the plan will work');
  const bad = scoreShadow('the plan will work', 'something else entirely now');
  let book = mergeShadowResult({}, 'ex1', 0, bad);
  assert.equal(book.ex1[0].passed, false);
  book = mergeShadowResult(book, 'ex1', 0, good);
  assert.equal(book.ex1[0].score, 1);
  book = mergeShadowResult(book, 'ex1', 0, bad); // a later bad take must not erase the pass
  assert.equal(book.ex1[0].passed, true);
  assert.equal(book.ex1[0].score, 1);
  assert.equal(shadowPassedCount(book, 'ex1', 3), 1);
  assert.equal(shadowPassedCount(book, 'nope', 3), 0);
});
