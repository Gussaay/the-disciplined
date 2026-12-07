import test from 'node:test';
import assert from 'node:assert/strict';
import { dayOfYear, splitSentences, textKey, todaysPractice, topicForDate } from './coach.js';
import { TOPICS } from '../data/coachTopics.js';

test('day of year counts from 1', () => {
  assert.equal(dayOfYear(new Date(2026, 0, 1)), 1);
  assert.equal(dayOfYear(new Date(2026, 11, 31)), 365);
});

test('the topic rotates daily and cycles through the whole list', () => {
  const topics = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
  assert.equal(topicForDate(topics, new Date(2026, 0, 1)).id, 'a');
  assert.equal(topicForDate(topics, new Date(2026, 0, 2)).id, 'b');
  assert.equal(topicForDate(topics, new Date(2026, 0, 4)).id, 'a');
  assert.equal(topicForDate([], new Date()), null);
  assert.equal(topicForDate(null, new Date()), null);
});

test('the bundled topic list is complete: 30 topics, 3 questions and a word bank each', () => {
  assert.equal(TOPICS.length, 30);
  const ids = new Set();
  for (const t of TOPICS) {
    assert.ok(t.id && !ids.has(t.id), t.id);
    ids.add(t.id);
    assert.ok(t.title.en && t.title.ar, t.id);
    assert.equal(t.questions.length, 3, t.id);
    assert.ok(t.words.length >= 4, t.id);
    for (const w of t.words) assert.ok(w.w && w.ar, `${t.id}: ${JSON.stringify(w)}`);
  }
});

test('splitSentences splits a model answer into shadowable sentences', () => {
  assert.deepEqual(
    splitSentences('I live in Khartoum. It is a big city! Do you know it? Yes, I do.'),
    ['I live in Khartoum.', 'It is a big city!', 'Do you know it?', 'Yes, I do.'],
  );
  assert.deepEqual(splitSentences('One sentence only'), ['One sentence only']);
  assert.deepEqual(splitSentences('  '), []);
  assert.deepEqual(splitSentences(null), []);
});

test('textKey is stable for the same text and differs across texts', () => {
  assert.equal(textKey('Hello world.'), textKey('Hello world.'));
  assert.notEqual(textKey('Hello world.'), textKey('Hello there.'));
});

test("today's practice picks at most 5 lines, 10 words and today's topic", () => {
  const lines = Array.from({ length: 8 }, (_, i) => ({
    id: `v::${i}`, videoId: 'v', index: i, text: `line ${i}`, best: i / 10, at: '2026-12-01',
  }));
  const bank = Array.from({ length: 14 }, (_, i) => ({
    id: `bank:w${i}`, word: `w${i}`, meaning: '', example: '', addedAt: '2026-11-01', dueAt: '2026-11-02', box: 1,
  }));
  const plan = todaysPractice({ lines, bank, topics: TOPICS, date: new Date(2026, 0, 1), today: '2026-12-07' });
  assert.equal(plan.lines.length, 5);
  assert.equal(plan.lines[0].index, 0, 'worst line first');
  assert.equal(plan.words.length, 10);
  assert.equal(plan.topic.id, TOPICS[0].id);
});
