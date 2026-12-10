import { test } from 'node:test';
import assert from 'node:assert/strict';
import { READING_STORIES } from '../data/readingLibrary.js';
import { storyWords, storyMinutes, storiesAt, todaysStory, levelSuggestion, readingStats, recordSession } from './reading.js';

test('the library holds four original stories at every level A1–C2', () => {
  assert.equal(READING_STORIES.length, 24);
  for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) {
    const at = storiesAt(lv);
    assert.equal(at.length, 4, lv);
    for (const s of at) {
      assert.ok(s.paras.length >= 3 && s.glossary.length >= 4 && s.quiz.length === 3, s.id);
      for (const q of s.quiz) assert.ok(q.options.length === 3 && q.answer >= 0 && q.answer < 3, s.id);
      assert.ok(storyWords(s) > 60, s.id);
    }
  }
  // Levels really do get longer.
  assert.ok(storyWords(storiesAt('C2')[0]) > storyWords(storiesAt('A1')[0]) * 2);
  assert.ok(storyMinutes(storiesAt('A1')[0]) >= 1);
});

test('todaysStory picks the first unread at your level, then climbs', () => {
  const empty = { level: 'A2', done: {}, days: {} };
  assert.equal(todaysStory(empty, 'A2').level, 'A2');
  const allA2 = { ...empty, done: Object.fromEntries(storiesAt('A2').map((s) => [s.id, { at: 1, score: 3 }])) };
  assert.equal(todaysStory(allA2, 'A2').level, 'B1');
  const all = { ...empty, done: Object.fromEntries(READING_STORIES.map((s) => [s.id, { at: 1, score: 3 }])) };
  assert.equal(todaysStory(all, 'A1'), null);
});

test('levelSuggestion needs three finished stories at 2/3 or better', () => {
  const a1 = storiesAt('A1');
  const two = { done: { [a1[0].id]: { at: 1, score: 3 }, [a1[1].id]: { at: 1, score: 3 } }, days: {} };
  assert.equal(levelSuggestion(two, 'A1'), null);
  const three = { done: { ...two.done, [a1[2].id]: { at: 1, score: 2 } }, days: {} };
  assert.equal(levelSuggestion(three, 'A1'), 'A2');
  const weak = { done: { [a1[0].id]: { at: 1, score: 1 }, [a1[1].id]: { at: 1, score: 1 }, [a1[2].id]: { at: 1, score: 1 } }, days: {} };
  assert.equal(levelSuggestion(weak, 'A1'), null);
  assert.equal(levelSuggestion(three, 'C2'), null);
});

test('recordSession stores the score and counts minutes once a day', () => {
  const story = storiesAt('B1')[0];
  const now = new Date(2026, 11, 10, 9, 0);
  const once = recordSession({ level: 'B1', done: {}, days: {} }, story.id, 2, now);
  assert.equal(once.done[story.id].score, 2);
  assert.equal(once.days['2026-12-10'], storyMinutes(story));
  const twice = recordSession(once, story.id, 3, new Date(2026, 11, 10, 21, 0));
  assert.equal(twice.days['2026-12-10'], storyMinutes(story)); // not doubled
  assert.equal(twice.done[story.id].score, 3); // but the score improves
  const stats = readingStats(twice, now);
  assert.equal(stats.totalRead, 1);
  assert.equal(stats.perLevel.B1.done, 1);
  assert.equal(stats.streak, 1);
});
