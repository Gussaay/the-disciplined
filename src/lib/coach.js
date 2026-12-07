// The speaking coach's small pure pieces: which topic belongs to today,
// how a model answer splits into shadowable sentences, and how the
// ~10-minute "today's practice" session is picked from what is due.
import { dayKey } from './dates.js';
import { dueDifficultLines } from './difficult.js';
import { dueBankWords } from './wordsBank.js';

/** 1-based day of the year, the coach's rotation key. */
export function dayOfYear(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date - start) / 86400000);
}

/** One topic per day, cycling through the bundled list. */
export function topicForDate(topics, date = new Date()) {
  if (!Array.isArray(topics) || !topics.length) return null;
  return topics[(dayOfYear(date) - 1) % topics.length];
}

/** Splits a text into sentences for the listen/record/score loop. */
export function splitSentences(text) {
  const flat = String(text || '').replace(/\s+/g, ' ').trim();
  if (!flat) return [];
  const parts = flat.split(/(?<=[.!?])\s+(?=["'“(]?[A-Z0-9])/).map((s) => s.trim()).filter(Boolean);
  return parts.length ? parts : [flat];
}

/** A short stable key for a piece of text (own-text practice scores). */
export function textKey(text) {
  const s = String(text || '');
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return `own-${h.toString(36)}`;
}

/**
 * Today's practice: up to 5 difficult lines to retry, up to 10 bank
 * words due for review, and today's speaking topic — about ten minutes
 * of work, one tap each.
 */
export function todaysPractice({ lines, bank, topics, date = new Date(), today = dayKey() }) {
  return {
    lines: dueDifficultLines(lines, 5),
    words: dueBankWords(bank, today).slice(0, 10),
    topic: topicForDate(topics, date),
  };
}
