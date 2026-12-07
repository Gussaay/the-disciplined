import test from 'node:test';
import assert from 'node:assert/strict';
import { DRILL_MODES, drillMaxStep, drillTokens, slowSpeed } from './drills.js';

const TEXT = 'the quick brown fox jumps';
const shown = (tokens) => tokens.filter((t) => t.shown).map((t) => t.word);
const hidden = (tokens) => tokens.filter((t) => !t.shown).map((t) => t.word);

test('normal and slow drills show every word', () => {
  for (const mode of ['normal', 'slow']) {
    assert.deepEqual(shown(drillTokens(TEXT, mode, 0)), ['the', 'quick', 'brown', 'fox', 'jumps']);
  }
});

test('build-up reveals words from the start, one step at a time', () => {
  assert.deepEqual(shown(drillTokens(TEXT, 'buildup', 1)), ['the']);
  assert.deepEqual(shown(drillTokens(TEXT, 'buildup', 3)), ['the', 'quick', 'brown']);
  assert.deepEqual(shown(drillTokens(TEXT, 'buildup', 99)), ['the', 'quick', 'brown', 'fox', 'jumps']);
  assert.deepEqual(shown(drillTokens(TEXT, 'buildup', 0)), ['the'], 'at least one word is always shown');
});

test('back-chain reveals words from the end', () => {
  assert.deepEqual(shown(drillTokens(TEXT, 'backchain', 1)), ['jumps']);
  assert.deepEqual(shown(drillTokens(TEXT, 'backchain', 2)), ['fox', 'jumps']);
  assert.deepEqual(shown(drillTokens(TEXT, 'backchain', 99)), ['the', 'quick', 'brown', 'fox', 'jumps']);
});

test('vanish hides a growing share across stages, keeping the first word', () => {
  assert.deepEqual(hidden(drillTokens(TEXT, 'vanish', 0)), []);
  assert.deepEqual(hidden(drillTokens(TEXT, 'vanish', 1)), ['quick']);
  assert.deepEqual(hidden(drillTokens(TEXT, 'vanish', 2)), ['quick', 'brown']);
  assert.deepEqual(shown(drillTokens(TEXT, 'vanish', 3)), ['the']);
  assert.deepEqual(shown(drillTokens(TEXT, 'vanish', 9)), ['the'], 'stages clamp at 3');
});

test('an empty line drills to nothing', () => {
  assert.deepEqual(drillTokens('', 'buildup', 2), []);
  assert.deepEqual(drillTokens(null, 'vanish', 2), []);
});

test('drillMaxStep is the word count, at least one', () => {
  assert.equal(drillMaxStep(TEXT), 5);
  assert.equal(drillMaxStep('hello'), 1);
  assert.equal(drillMaxStep(''), 1);
});

test('the slow drill steps 0.5 → 0.75 → 1 and stays at natural speed', () => {
  assert.equal(slowSpeed(0), 0.5);
  assert.equal(slowSpeed(1), 0.75);
  assert.equal(slowSpeed(2), 1);
  assert.equal(slowSpeed(7), 1);
  assert.deepEqual(DRILL_MODES, ['normal', 'buildup', 'backchain', 'vanish', 'slow']);
});

test('practice view: a drill always beats a stored verdict', async () => {
  const { practiceView } = await import('./drills.js');
  assert.equal(practiceView(true, 'vanish'), 'drill');
  assert.equal(practiceView(true, 'buildup'), 'drill');
  assert.equal(practiceView(true, 'backchain'), 'drill');
  assert.equal(practiceView(true, 'slow'), 'drill');
  assert.equal(practiceView(false, 'vanish'), 'drill');
  assert.equal(practiceView(true, 'normal'), 'result');
  assert.equal(practiceView(false, 'normal'), 'line');
  assert.equal(practiceView(true, undefined), 'result');
});
