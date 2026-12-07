// Difficult lines: the shadowing lines the learner keeps missing.
//
// Every scored attempt in the practice studio reports here. A line that
// is not passed joins the list (or updates its best score); a line that
// is passed leaves it. The list lives in the synced `difficultLines`
// store as an array of:
//   { id, videoId, index, text, best, at }
// where `videoId` is the score key of the video / story / lesson the
// line belongs to, `index` the cue number, `best` the best score (0..1)
// seen so far and `at` the day of the last attempt.
import { dayKey } from './dates.js';

const MAX_LINES = 100;

export const difficultId = (videoId, index) => `${videoId}::${index}`;

/**
 * Fold one scored attempt into the list. Pure: returns a new array.
 * A passed attempt removes the line; a failed one adds or refreshes it,
 * keeping the best score ever seen on it.
 */
export function recordDifficultLine(list, { videoId, index, text, score, passed, at = dayKey() }) {
  const arr = Array.isArray(list) ? list : [];
  const id = difficultId(videoId, index);
  if (passed) return arr.filter((e) => e.id !== id);
  const prev = arr.find((e) => e.id === id);
  const entry = {
    id,
    videoId,
    index,
    text: String(text || prev?.text || ''),
    best: Math.max(prev?.best || 0, Number(score) || 0),
    at,
  };
  const next = [...arr.filter((e) => e.id !== id), entry];
  next.sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0));
  return next.slice(-MAX_LINES);
}

export const removeDifficultLine = (list, id) =>
  (Array.isArray(list) ? list : []).filter((e) => e.id !== id);

/** The lines to retry first: worst best-score first, newest first on ties. */
export function dueDifficultLines(list, limit = 5) {
  return [...(Array.isArray(list) ? list : [])]
    .sort((a, b) => (a.best || 0) - (b.best || 0) || (a.at < b.at ? 1 : a.at > b.at ? -1 : 0))
    .slice(0, limit);
}
