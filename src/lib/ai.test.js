import test from 'node:test';
import assert from 'node:assert/strict';
import { equipmentPrompt, parseJson, readCorrection, readEquipment, readFoods, readMealIdeas, readTranscriptCues, readWorkout, videoTranscriptPrompt } from './aiPrompts.js';

test('JSON is found bare, fenced, or inside prose', () => {
  assert.deepEqual(parseJson('{"a":1}'), { a: 1 });
  assert.deepEqual(parseJson('```json\n{"a":1}\n```'), { a: 1 });
  assert.deepEqual(parseJson('Here you go: {"a":[1,2]} hope it helps'), { a: [1, 2] });
  assert.throws(() => parseJson('sorry, no idea'));
});

test('JSON with the slips models make is repaired, and junk fails kindly', () => {
  assert.deepEqual(parseJson('{"tip":"use a \\wide grip"}'), { tip: 'use a wide grip' });
  assert.deepEqual(parseJson("{\"tip\":\"don\\'t stop\"}"), { tip: "don't stop" });
  assert.deepEqual(parseJson('{"a":1,}'), { a: 1 });
  assert.deepEqual(parseJson('{"a":"one\ntwo"}'), { a: 'one\ntwo' });
  assert.throws(() => parseJson('{"a": }'), /not understood/);
  assert.throws(() => parseJson('{broken'), /not understood/);
});

test('food answers are cleaned: numbers from text, alternate field names, junk rows dropped', () => {
  const { items, note } = readFoods({
    items: [
      { name: 'Rice', search: 'rice white cooked', grams: '180 g', calories: '234', protein: '4.9g', carbs: 50, fat: 0.5 },
      { grams: 50 },
      { name: 'Tea', grams: 250, kcal: 'abc' },
    ],
    note: 'assumed white rice',
  });
  assert.equal(items.length, 2);
  assert.deepEqual(items[0], { name: 'Rice', search: 'rice white cooked', grams: 180, kcal: 234, protein: 4.9, carbs: 50, fat: 0.5, sugar: 0, fiber: 0 });
  assert.equal(items[1].kcal, 0);
  assert.equal(items[1].search, '');
  assert.equal(note, 'assumed white rice');
  assert.deepEqual(readFoods(null).items, []);
});

test('equipment answers and prompt', () => {
  const p = equipmentPrompt([{ id: 'treadmill', name: { en: 'Treadmill' } }], 'ar');
  assert.match(p.prompt, /treadmill \(Treadmill\)/);
  assert.match(p.prompt, /Arabic/);
  assert.equal(readEquipment({ id: 'treadmill', confidence: 7 }).confidence, 1);
  assert.equal(readEquipment({}).id, 'none');
  assert.equal(readEquipment({ id: 'other', exercises: [{ name: 'Sled push' }, {}] }).exercises.length, 1);
});

test('a programme keeps only exercises the app knows', () => {
  const plan = readWorkout({ name: 'P', days: [{ name: 'A', exercises: ['squat', 'made_up'] }, { name: 'B', exercises: ['nope'] }] }, ['squat']);
  assert.deepEqual(plan.days, [{ name: 'A', exercises: ['squat'] }]);
  assert.throws(() => readWorkout({ days: [] }, ['squat']));
});

test('meal ideas without items are dropped; corrections are bounded', () => {
  const ideas = readMealIdeas({ ideas: [{ title: 'Ful', items: [{ name: 'Ful', grams: 250, kcal: 275 }] }, { title: 'Empty', items: [] }] });
  assert.equal(ideas.length, 1);
  assert.equal(readCorrection({ corrected: 'I went.', score: 14, mistakes: [{ wrong: 'goed', right: 'went' }, {}] }).score, 10);
  assert.equal(readCorrection({ mistakes: [{ wrong: 'goed', right: 'went' }, {}] }).mistakes.length, 1);
});

test('the video transcript prompt asks for a JSON array of timed cues', () => {
  const p = videoTranscriptPrompt();
  assert.match(p.system, /JSON/);
  assert.match(p.prompt, /"start"/);
  assert.match(p.prompt, /seconds/);
});

test('AI transcript cues are cleaned: junk dropped, sorted, numbers stay numbers', () => {
  const cues = readTranscriptCues([
    { start: '4.5', end: 6, text: '  Second   line ' },
    { start: 0, end: 2.25, text: 'First line' },
    { start: 7, end: 7, text: 'Zero length' },
    { start: 8, end: 5, text: 'Backwards' },
    { start: 9, end: 10, text: '   ' },
    { start: 'soon', end: 12, text: 'No time' },
    { end: 3, text: 'No start' },
    null,
    'junk',
  ]);
  assert.deepEqual(cues, [
    { start: 0, end: 2.25, text: 'First line' },
    { start: 4.5, end: 6, text: 'Second line' },
  ]);
  assert.deepEqual(readTranscriptCues({ cues: [{ start: 1, end: 2, text: 'Hi' }] }), [{ start: 1, end: 2, text: 'Hi' }]);
  assert.deepEqual(readTranscriptCues(null), []);
  assert.deepEqual(readTranscriptCues('nope'), []);
  assert.deepEqual(readTranscriptCues([]), []);
});

test('Groq models are chosen automatically from the available list, never hard-coded', async () => {
  const { groqBody, rankGroqModels } = await import('./groq.js');
  // Shape of Groq's /models answer (ids as listed in late 2026, plus noise).
  const available = [
    { id: 'openai/gpt-oss-120b', active: true, context_window: 131072, supported_features: ['tools', 'json_mode', 'structured_outputs', 'reasoning'] },
    { id: 'openai/gpt-oss-20b', active: true, context_window: 131072, supported_features: ['tools', 'json_mode', 'structured_outputs', 'reasoning'] },
    { id: 'openai/gpt-oss-safeguard-20b', active: true, context_window: 131072, supported_features: ['json_mode'] },
    { id: 'qwen/qwen3.8-27b', active: true, context_window: 131072, supported_features: ['tools', 'json_mode', 'reasoning'] },
    { id: 'whisper-large-v3-turbo', active: true, context_window: 448 },
    { id: 'whisper-large-v3', active: true, context_window: 448 },
    { id: 'canopylabs/orpheus-arabic-saudi', active: true, context_window: 4000 },
    { id: 'meta-llama/llama-prompt-guard-2-86m', active: true, context_window: 512 },
  ];
  assert.equal(rankGroqModels(available, 'vision')[0], 'qwen/qwen3.8-27b');
  assert.equal(rankGroqModels(available, 'text')[0], 'openai/gpt-oss-120b');
  assert.equal(rankGroqModels(available, 'speech')[0], 'whisper-large-v3-turbo');
  // When Groq retires the vision model it leaves the list and the ranking
  // moves on by itself; guards/speech are never picked for chat.
  const afterRetirement = available.filter((m) => m.id !== 'qwen/qwen3.8-27b');
  assert.ok(!rankGroqModels(afterRetirement, 'vision').includes('qwen/qwen3.8-27b'));
  assert.ok(!rankGroqModels(available, 'text').some((id) => /whisper|orpheus|guard|safeguard/.test(id)));

  const visionModel = rankGroqModels(available, 'vision')[0];
  const photo = groqBody({ system: 'Count food', prompt: 'What is this?', image: { mimeType: 'image/jpeg', base64: 'AAA' }, json: true }, visionModel, available);
  assert.equal(photo.model, visionModel);
  assert.equal(photo.reasoning_effort, 'none');
  assert.equal(photo.response_format.type, 'json_object');
  assert.match(photo.messages[0].content, /JSON/);
  assert.equal(photo.messages[1].content[1].image_url.url, 'data:image/jpeg;base64,AAA');
  const textModel = rankGroqModels(available, 'text')[0];
  const chat = groqBody({ system: 'Tutor', messages: [{ role: 'user', text: 'hi' }, { role: 'assistant', text: 'hello' }] }, textModel, available);
  assert.equal(chat.model, textModel);
  assert.equal(chat.reasoning_effort, 'low');
  assert.deepEqual(chat.messages.map((m) => m.role), ['system', 'user', 'assistant']);
  // Older callers used OpenAI-style `content`; it must never reach Groq empty.
  const legacy = groqBody({ system: 'Coach', messages: [{ role: 'user', content: 'Build today' }] }, textModel, available);
  assert.equal(legacy.messages[1].content, 'Build today');
  assert.equal(chat.response_format, undefined);
});

test('word meaning replies are read, and empty ones rejected', async () => {
  const { readWordMeaning } = await import('./aiPrompts.js');
  assert.deepEqual(readWordMeaning({ meaning: 'رحلة', example: 'The journey was long.' }), { meaning: 'رحلة', example: 'The journey was long.' });
  assert.throws(() => readWordMeaning({}));
  assert.throws(() => readWordMeaning(null));
});

test('coach feedback needs a model answer; fixes and word choices are trimmed', async () => {
  const { readCoachFeedback } = await import('./aiPrompts.js');
  const fb = readCoachFeedback({
    fixes: [{ wrong: 'I am go', right: 'I go' }, { wrong: '', right: 'x' }, null],
    words: [{ said: 'big', better: 'huge' }, { said: 'nope' }],
    model: 'I usually go to the gym in the morning.',
  });
  assert.deepEqual(fb.fixes, [{ wrong: 'I am go', right: 'I go' }]);
  assert.deepEqual(fb.words, [{ said: 'big', better: 'huge' }]);
  assert.ok(fb.model.includes('gym'));
  assert.throws(() => readCoachFeedback({ fixes: [] }), /not understood/);
  assert.throws(() => readCoachFeedback('junk'), /not understood/);
});

test('chat reviews keep the summary and cap corrections at 8', async () => {
  const { readChatReview } = await import('./aiPrompts.js');
  const many = Array.from({ length: 12 }, (_, i) => ({ wrong: `w${i}`, right: `r${i}`, why: 'because' }));
  const review = readChatReview({ summary: 'You did well.', corrections: many });
  assert.equal(review.summary, 'You did well.');
  assert.equal(review.corrections.length, 8);
  assert.throws(() => readChatReview({}), /not understood/);
  assert.throws(() => readChatReview({ summary: '', corrections: [{ wrong: 'x' }] }), /not understood/);
});

test('the conversation system keeps the partner in character and the review only quotes the learner', async () => {
  const { conversationSystem, chatReviewPrompt } = await import('./aiPrompts.js');
  const system = conversationSystem({ role: 'a helpful pharmacist' }, 'B1');
  assert.ok(system.includes('pharmacist'));
  assert.ok(system.includes('Stay in character'));
  const { prompt } = chatReviewPrompt([{ role: 'user', text: 'I wants tea' }, { role: 'assistant', text: 'Of course.' }], 'B1', 'ar');
  assert.ok(prompt.includes('Learner: I wants tea'));
  assert.ok(prompt.includes('Arabic'));
});

test('word-fix explanations are read forgivingly', async () => {
  const { readWordFix, wordFixPrompt } = await import('./aiPrompts.js');
  const full = readWordFix({
    type: 'grammar',
    explanation: 'You used the present form.',
    correction: 'met',
    example: 'I met him yesterday.',
    tip: 'Shadow the sentence slowly.',
  });
  assert.deepEqual(full, {
    type: 'grammar',
    explanation: 'You used the present form.',
    correction: 'met',
    example: 'I met him yesterday.',
    tip: 'Shadow the sentence slowly.',
  });
  // An unknown type falls back, missing extras stay empty.
  const odd = readWordFix({ type: 'vibes', correction: 'met' });
  assert.equal(odd.type, 'wrong-word');
  assert.equal(odd.example, '');
  // Nothing usable at all is an error, never a blank card.
  assert.throws(() => readWordFix({}), /not understood/);
  assert.throws(() => readWordFix(null), /not understood/);
  // The prompt names the word, the sentence, and what was heard instead.
  const said = wordFixPrompt({ targetWord: 'met', heardWord: 'meet', sentence: 'I met him.', lang: 'ar' });
  assert.match(said.prompt, /"met"/);
  assert.match(said.prompt, /"meet" instead/);
  const skipped = wordFixPrompt({ targetWord: 'will', heardWord: null, sentence: 'I will go.', lang: 'en' });
  assert.match(skipped.prompt, /did not say/);
});
