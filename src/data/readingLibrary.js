// The graded reading library: 24 original stories, four at each CEFR
// level from A1 to C2, in the graded-readers pattern — read a story a
// day at your level; you understand most of it, the story teaches you
// the rest, and the level quietly rises under you.
import { READING_A } from './readingA.js';
import { READING_B } from './readingB.js';
import { READING_C } from './readingC.js';

export const READING_STORIES = [...READING_A, ...READING_B, ...READING_C];
export const storyById = (id) => READING_STORIES.find((s) => s.id === id) || null;
