import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tinyLessonPrompt, readTinyLesson, slangPrompt, readSlang, wordCamPrompt, readWordCam } from './lifeLessons.js';

test('prompts carry situation and honesty rules', () => {
  assert.match(tinyLessonPrompt('airport check-in').prompt, /airport check-in/);
  assert.match(slangPrompt('coffee').system, /never invent slang/);
  assert.match(wordCamPrompt().prompt, /objects/);
});

test('readers filter junk', () => {
  const t = readTinyLesson({ title: 'x', vocab: [{ word: 'gate', meaning: 'بوابة' }, {}], phrases: [{ en: 'Where is…?' }], grammar: [] });
  assert.equal(t.vocab.length, 1);
  const s = readSlang({ dialogue: [{ who: 'A', en: 'Hey' }, {}], slang: [{ term: 'grab a coffee', meaning: 'نشرب قهوة' }] });
  assert.equal(s.dialogue.length, 1);
  assert.equal(readWordCam({ objects: [{ word: 'mug', meaning: 'كوب' }, null] }).length, 1);
});
