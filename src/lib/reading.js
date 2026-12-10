// Graded reading: the method is one story a day at your level (the
// TeachersHub pattern) — you understand 60–70% easily, the story itself
// teaches the rest, and after a few finished stories with good answers
// the app suggests the next level. This module is the pure logic over
// the bundled library (data/readingLibrary.js): sizes, today's pick,
// stats, the level-up suggestion, and recording a finished story.
import { READING_STORIES, storyById } from '../data/readingLibrary.js';
import { dayKey, addDays } from './dates.js';

export const READING_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const READING_DEFAULTS = {
  level: null, // null = follow the English section's level until set here
  done: {}, // storyId -> { at, score } (score = correct answers, 0..3)
  days: {}, // dayKey -> minutes read
};

// Reading speeds for a learner reading in a second language, by level.
const WPM = { A1: 80, A2: 100, B1: 130, B2: 160, C1: 190, C2: 220 };

export function storyWords(story) {
  return story.paras.join(' ').split(/\s+/).filter(Boolean).length;
}

export function storyMinutes(story) {
  return Math.max(1, Math.round(storyWords(story) / (WPM[story.level] || 130)));
}

export const storiesAt = (level) => READING_STORIES.filter((s) => s.level === level);

/** The next unread story: at your level first, then the levels above. */
export function todaysStory(reading, level) {
  const done = reading?.done || {};
  const start = Math.max(0, READING_LEVELS.indexOf(level));
  for (let i = start; i < READING_LEVELS.length; i += 1) {
    const next = storiesAt(READING_LEVELS[i]).find((s) => !done[s.id]);
    if (next) return next;
  }
  return null;
}

/**
 * Suggests moving up a level when the reader has finished at least
 * three stories at the current level with an average score of 2/3 or
 * better. Returns the next level, or null.
 */
export function levelSuggestion(reading, level) {
  const done = reading?.done || {};
  const mine = storiesAt(level).filter((s) => done[s.id]);
  if (mine.length < 3) return null;
  const avg = mine.reduce((sum, s) => sum + (done[s.id].score || 0), 0) / mine.length;
  if (avg < 2) return null;
  const i = READING_LEVELS.indexOf(level);
  return i >= 0 && i < READING_LEVELS.length - 1 ? READING_LEVELS[i + 1] : null;
}

export function readingStats(reading, now = new Date()) {
  const done = reading?.done || {};
  const days = reading?.days || {};
  const todayKey = dayKey(now);
  const perLevel = {};
  READING_LEVELS.forEach((lv) => {
    perLevel[lv] = { done: storiesAt(lv).filter((s) => done[s.id]).length, total: storiesAt(lv).length };
  });
  let key = todayKey;
  if (!days[key]) key = addDays(key, -1);
  let streak = 0;
  while (days[key] > 0) {
    streak += 1;
    key = addDays(key, -1);
  }
  return {
    totalRead: Object.keys(done).length,
    total: READING_STORIES.length,
    minutesToday: days[todayKey] || 0,
    streak,
    perLevel,
  };
}

/**
 * Records a finished story (score = correct answers). Minutes count
 * once per story per day — re-reading the same story tomorrow counts
 * again, re-reading it tonight does not inflate the day.
 */
export function recordSession(reading, storyId, score, now = new Date()) {
  const story = storyById(storyId);
  if (!story) return reading;
  const key = dayKey(now);
  const prev = reading.done?.[storyId];
  const sameDay = prev && dayKey(new Date(prev.at)) === key;
  return {
    ...reading,
    done: { ...(reading.done || {}), [storyId]: { at: now.getTime(), score } },
    days: sameDay
      ? { ...(reading.days || {}) }
      : { ...(reading.days || {}), [key]: (reading.days?.[key] || 0) + storyMinutes(story) },
  };
}
