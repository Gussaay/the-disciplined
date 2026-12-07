import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addResult, buildVocabQuiz, expectedBands, markUnitStep, percentToBand,
  recordQuizScore, roundBand, scoreToBand, stepsDone, unitProgress,
} from './ielts.js';
import { ieltsSpeakingPrompt, ieltsWritingPrompt, readIeltsSpeaking, readIeltsWriting } from './aiPrompts.js';

test('bands round to the nearest half and stay on the 1–9 scale', () => {
  assert.equal(roundBand(6.24), 6);
  assert.equal(roundBand(6.25), 6.5);
  assert.equal(roundBand(6.74), 6.5);
  assert.equal(roundBand(6.75), 7);
  assert.equal(roundBand(9.4), 9);
  assert.equal(roundBand(0.2), 1);
  assert.equal(roundBand('x'), 0);
});

test('percentage conversion follows the published shape (approximate)', () => {
  assert.equal(percentToBand(100), 9);
  assert.equal(percentToBand(95), 9);
  assert.equal(percentToBand(85), 8);
  assert.equal(percentToBand(75), 7);
  assert.equal(percentToBand(60), 6);
  assert.equal(percentToBand(46), 5);
  assert.equal(percentToBand(10), 2.5);
  assert.equal(scoreToBand(30, 40), 7); // the classic 30/40 listening mark
  assert.equal(scoreToBand(0, 0), 0);
});

test('expected bands take the most recent result per skill and average the rest', () => {
  const results = [
    { skill: 'listening', band: 6 },
    { skill: 'reading', band: 6.5 },
    { skill: 'listening', band: 7 },
    { skill: 'overall', band: 5 },
  ];
  const bands = expectedBands(results);
  assert.equal(bands.listening, 7);
  assert.equal(bands.reading, 6.5);
  assert.equal(bands.writing, null);
  assert.equal(bands.speaking, null);
  assert.equal(bands.overall, 7); // mean of 7 and 6.5, rounded to a half band
  assert.equal(expectedBands([]).overall, null);
  assert.equal(expectedBands(null).listening, null);
});

test('results append with a date and stay bounded', () => {
  const one = addResult([], { skill: 'reading', band: 6, label: 'Practice' });
  assert.equal(one.length, 1);
  assert.match(one[0].at, /^\d{4}-\d{2}-\d{2}$/);
  let many = [];
  for (let i = 0; i < 250; i++) many = addResult(many, { skill: 'listening', band: 5 });
  assert.equal(many.length, 200);
});

test('unit progress: steps tick once, quiz keeps the best score', () => {
  let p = markUnitStep({}, 'v1', 'learn');
  assert.equal(stepsDone(p, 'v1'), 1);
  p = markUnitStep(p, 'v1', 'learn');
  assert.equal(stepsDone(p, 'v1'), 1);
  p = recordQuizScore(p, 'v1', 5);
  assert.equal(unitProgress(p, 'v1').bestQuiz, 5);
  assert.equal(stepsDone(p, 'v1'), 2); // learn + quiz
  p = recordQuizScore(p, 'v1', 3);
  assert.equal(unitProgress(p, 'v1').bestQuiz, 5); // never goes down
  p = recordQuizScore(p, 'v1', 8);
  assert.equal(unitProgress(p, 'v1').bestQuiz, 8);
  assert.equal(stepsDone({}, 'nope'), 0);
});

const unit = {
  id: 'v-test',
  words: ['apple', 'bridge', 'cloud', 'dream', 'engine', 'forest', 'garden', 'harbor'].map((w, i) => ({
    w, ar: `معنى${i}`, meaning: `meaning ${i}`, example: `The ${w} is here today.`,
  })),
};

test('vocab quiz: 8 questions, answers point at the right option, stable order', () => {
  const quiz = buildVocabQuiz(unit);
  assert.equal(quiz.length, 8);
  for (const q of quiz) {
    assert.equal(q.options.length, 4);
    assert.ok(q.answer >= 0 && q.answer < 4);
  }
  // meaning questions: the correct option is the word's own Arabic meaning
  const meaningQ = quiz.find((q) => q.q.startsWith('What does'));
  const word = unit.words.find((w) => meaningQ.q.includes(w.w));
  assert.equal(meaningQ.options[meaningQ.answer], word.ar);
  // gap questions: the correct option completes the example sentence
  const gapQ = quiz.find((q) => q.q.includes('_____'));
  assert.ok(gapQ.options[gapQ.answer].length > 0);
  assert.deepEqual(buildVocabQuiz(unit), quiz); // deterministic
  assert.deepEqual(buildVocabQuiz({ id: 'x', words: unit.words.slice(0, 3) }), []);
});

test('IELTS writing reader: band is clamped to halves, junk fails kindly', () => {
  const fb = readIeltsWriting({
    band: '6.3', taskResponse: 'Covers the prompt.', coherence: 'Clear paragraphs.',
    vocabulary: 'Good range.', grammar: 'Some errors.', tip: 'Use more linking words.',
    corrections: [{ wrong: 'peoples', right: 'people' }, { wrong: '', right: 'x' }],
  });
  assert.equal(fb.band, 6.5);
  assert.equal(fb.corrections.length, 1);
  assert.equal(fb.tip, 'Use more linking words.');
  assert.throws(() => readIeltsWriting({}), /not understood/);
  assert.throws(() => readIeltsWriting(null), /not understood/);
  const p = ieltsWritingPrompt({ task: 2, prompt: 'Discuss both views.', text: 'one two three', lang: 'en' });
  assert.match(p.prompt, /3 words/);
  assert.match(p.prompt, /Discuss both views/);
});

test('IELTS speaking reader: notes survive, empty replies fail kindly', () => {
  const fb = readIeltsSpeaking({ band: 7, fluency: 'Steady.', vocabulary: 'Varied.', grammar: 'Mixed.', pronunciation: 'Transcript only.', tip: 'Slow down.' });
  assert.equal(fb.band, 7);
  assert.equal(fb.pronunciation, 'Transcript only.');
  assert.throws(() => readIeltsSpeaking({ band: 'high' }), /not understood/);
  const p = ieltsSpeakingPrompt({ parts: [{ label: 'Part 1', items: [{ q: 'Where do you live?', a: 'In Cairo.' }] }], lang: 'ar' });
  assert.match(p.prompt, /Part 1/);
  assert.match(p.prompt, /In Cairo/);
});
