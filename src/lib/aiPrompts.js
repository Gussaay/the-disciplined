// What the AI is asked, and how its answers are read. Kept apart from the
// network code so the prompts and the parsing can be unit-tested.

const langName = (lang) => (lang === 'ar' ? 'Arabic' : 'English');

/** Pulls the first JSON object or array out of a model reply (it may be fenced). */
/**
 * Repairs the slips models make inside JSON: a backslash before a letter
 * that is not a JSON escape ("\\wide grip", "don\\'t") — the cause of the
 * "Bad escaped character in JSON" error the person saw — a broken \\u
 * escape, a literal newline typed inside a string, and trailing commas.
 */
function repairJson(text) {
  let out = '';
  let inString = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (!inString) {
      if (ch === '"') inString = true;
      out += ch;
      continue;
    }
    if (ch === '"') { inString = false; out += ch; continue; }
    if (ch === '\\') {
      const next = text[i + 1] || '';
      if ('"\\/bfnrt'.includes(next)) { out += ch + next; i += 1; continue; }
      if (next === 'u' && /^[0-9a-fA-F]{4}$/.test(text.slice(i + 2, i + 6))) { out += text.slice(i, i + 6); i += 5; continue; }
      continue; // a stray backslash: drop it, keep the letter after it
    }
    if (ch < ' ') { out += ch === '\n' ? '\\n' : ch === '\r' ? '\\r' : ch === '\t' ? '\\t' : ' '; continue; }
    out += ch;
  }
  return out.replace(/,\s*([}\]])/g, '$1');
}

export function parseJson(text) {
  const raw = String(text || '').replace(/```(?:json)?/gi, '').trim();
  try {
    return JSON.parse(raw);
  } catch { /* look for the JSON inside the prose */ }
  const start = raw.search(/[[{]/);
  if (start < 0) throw new Error('The AI reply was not understood');
  const open = raw[start];
  const close = open === '{' ? '}' : ']';
  const end = raw.lastIndexOf(close);
  if (end <= start) throw new Error('The AI reply was not understood');
  const slice = raw.slice(start, end + 1);
  try {
    return JSON.parse(slice);
  } catch { /* repair the model's slips and try once more */ }
  try {
    return JSON.parse(repairJson(slice));
  } catch { /* fall through to the friendly error */ }
  throw new Error('The AI reply was not understood');
}

const num = (v) => {
  const n = Number(String(v ?? '').replace(/[^\d.]/g, ''));
  return Number.isFinite(n) ? Math.round(n * 10) / 10 : 0;
};

export function equipmentPrompt(catalog, lang) {
  return {
    system:
      'You are a gym coach who recognises gym equipment from photos. Answer with JSON only.',
    prompt: [
      'Identify the gym machine or equipment in this photo.',
      `Choose the best match from this list of ids: ${catalog.map((e) => `${e.id} (${e.name.en})`).join(', ')}.`,
      'If nothing in the list matches, use id "other" and describe the equipment yourself.',
      `Write the texts in ${langName(lang)}.`,
      'Reply as JSON: {"id": "<id from the list or other>", "name": "<equipment name>", "confidence": <0-1>,',
      '"exercises": [{"name": "...", "muscle": "...", "how": "<one or two sentences>"}] (2-4 exercises, only when id is "other"),',
      '"tip": "<one safety or setup tip for this equipment>"}',
      'If the photo does not show gym equipment, reply {"id": "none"}.',
    ].join('\n'),
  };
}

export function readEquipment(json) {
  const id = String(json?.id || 'none');
  return {
    id,
    name: String(json?.name || ''),
    confidence: Math.max(0, Math.min(1, Number(json?.confidence) || 0)),
    tip: String(json?.tip || ''),
    exercises: (Array.isArray(json?.exercises) ? json.exercises : [])
      .filter((x) => x?.name)
      .slice(0, 6)
      .map((x) => ({ name: String(x.name), muscle: String(x.muscle || ''), how: String(x.how || '') })),
  };
}

const FOOD_SHAPE =
  '{"items": [{"name": "<food>", "search": "<the same food in plain English as a nutrition table would name it, e.g. egg whole hard-boiled>", "grams": <number>, "kcal": <number>, "protein": <g>, "carbs": <g>, "fat": <g>, "sugar": <g>, "fiber": <g>}], "note": "<one short remark, e.g. what was assumed>"}';

const knownLine = (known) =>
  known?.length
    ? `Foods this person often eats (when one of them is what you see, use exactly that name): ${known.slice(0, 40).join('; ')}.`
    : '';

export function foodPhotoPrompt(lang, hint, known) {
  return {
    system:
      'You are a dietitian who estimates food portions and nutrients from photos. You know Sudanese, Gulf and Middle Eastern dishes well. Answer with JSON only.',
    prompt: [
      'List every food and drink visible in this photo with your best estimate of the portion in grams and its nutrients for that portion.',
      hint ? `The person adds: "${hint}".` : '',
      knownLine(known),
      `Write the food names and the note in ${langName(lang)}.`,
      `Reply as JSON: ${FOOD_SHAPE}`,
      'If the photo shows no food, reply {"items": []}.',
    ].filter(Boolean).join('\n'),
  };
}

export function foodTextPrompt(text, lang, known) {
  return {
    system:
      'You are a dietitian. You estimate nutrients of meals described in words. You know Sudanese, Gulf and Middle Eastern dishes well. Answer with JSON only.',
    prompt: [
      `The person ate: "${text}".`,
      'Split it into foods, estimate each portion in grams (use a typical serving when no amount is given) and its nutrients for that portion.',
      knownLine(known),
      `Write the food names and the note in ${langName(lang)}.`,
      `Reply as JSON: ${FOOD_SHAPE}`,
    ].filter(Boolean).join('\n'),
  };
}

export function readFoods(json) {
  const items = (Array.isArray(json?.items) ? json.items : Array.isArray(json) ? json : [])
    .filter((x) => x?.name)
    .slice(0, 20)
    .map((x) => ({
      name: String(x.name),
      search: x.search ? String(x.search).slice(0, 80) : '',
      grams: num(x.grams),
      kcal: Math.round(num(x.kcal ?? x.calories)),
      protein: num(x.protein),
      carbs: num(x.carbs),
      fat: num(x.fat),
      sugar: num(x.sugar),
      fiber: num(x.fiber ?? x.fibre),
    }));
  return { items, note: String(json?.note || '') };
}

export function mealIdeasPrompt({ left, targets, meal, likes, lang }) {
  return {
    system: 'You are a dietitian planning practical, affordable meals. Answer with JSON only.',
    prompt: [
      `Suggest 3 ideas for ${meal}. Daily targets: ${targets.kcal} kcal, ${targets.protein} g protein.`,
      `Still available today: ${Math.max(0, Math.round(left.kcal))} kcal, ${Math.max(0, Math.round(left.protein))} g protein, ${Math.max(0, Math.round(left.sugar))} g sugar.`,
      likes ? `Preferences and foods at home: ${likes}.` : 'Prefer foods common in Sudan and the Gulf; halal only.',
      `Write in ${langName(lang)}.`,
      'Reply as JSON: {"ideas": [{"title": "<meal name>", "why": "<one sentence>", "items": [{"name": "...", "grams": <n>, "kcal": <n>, "protein": <g>, "carbs": <g>, "fat": <g>, "sugar": <g>, "fiber": <g>}]}]}',
    ].join('\n'),
  };
}

export function readMealIdeas(json) {
  return (Array.isArray(json?.ideas) ? json.ideas : [])
    .slice(0, 5)
    .map((idea) => ({ title: String(idea?.title || ''), why: String(idea?.why || ''), items: readFoods(idea).items }))
    .filter((idea) => idea.title && idea.items.length);
}

export function workoutPrompt({ profile, equipment, days, minutes, lang }) {
  return {
    system: 'You are a strength coach who writes safe, simple programmes. Answer with JSON only.',
    prompt: [
      `Write a ${days}-day weekly training programme, about ${minutes} minutes per session.`,
      `Person: ${profile.sex || 'male'}, ${profile.age || 30} years, ${profile.weight || 70} kg, goal: ${profile.goal || 'maintain'}, level: ${profile.level || 'beginner'}.`,
      `Use only these exercise ids: ${equipment.join(', ')}.`,
      `Write day names and the note in ${langName(lang)}.`,
      'Reply as JSON: {"name": "<programme name>", "note": "<one sentence on how to progress>", "days": [{"name": "<day name>", "exercises": ["<exercise id>", ...]}]} with 4-6 exercises per day.',
    ].join('\n'),
  };
}

export function readWorkout(json, validIds) {
  const days = (Array.isArray(json?.days) ? json.days : [])
    .map((d, i) => ({
      name: String(d?.name || `Day ${i + 1}`),
      exercises: (Array.isArray(d?.exercises) ? d.exercises : []).map(String).filter((id) => validIds.includes(id)),
    }))
    .filter((d) => d.exercises.length);
  if (!days.length) throw new Error('The AI did not return a usable programme');
  return { name: String(json?.name || 'AI programme'), note: String(json?.note || ''), days };
}

export function videoTranscriptPrompt() {
  return {
    system: 'You transcribe the speech in videos into timed subtitles. Answer with JSON only.',
    prompt: [
      'Watch this YouTube video and transcribe everything that is said, in the language spoken.',
      'Split the speech into subtitle cues: one short line of speech per cue, never more than about two subtitle lines.',
      'Give every cue a start and an end time in seconds (decimals are fine), covering the whole video from the first spoken word to the last.',
      'Reply as a JSON array only: [{"start": 0, "end": 3.5, "text": "..."}]',
    ].join('\n'),
  };
}

const cueTime = (v) => {
  if (typeof v !== 'number' && typeof v !== 'string') return NaN;
  const n = Number(v);
  return Number.isFinite(n) ? Math.round(n * 1000) / 1000 : NaN;
};

/** Cleans an AI transcript answer into [{ start, end, text }] in seconds:
 *  rows with broken times or no words are dropped, numbers stay numbers,
 *  and the cues come back sorted by start. Accepts a bare array or an
 *  object with a `cues` array. */
export function readTranscriptCues(json) {
  const rows = Array.isArray(json) ? json : Array.isArray(json?.cues) ? json.cues : [];
  return rows
    .map((c) => ({
      start: cueTime(c?.start),
      end: cueTime(c?.end),
      text: String(c?.text || '').replace(/\s+/g, ' ').trim(),
    }))
    .filter((c) => Number.isFinite(c.start) && Number.isFinite(c.end) && c.end > c.start && c.text)
    .sort((a, b) => a.start - b.start)
    .slice(0, 3000);
}

export function tutorSystem(level, lang) {
  return [
    `You are a friendly English tutor for an Arabic speaker at CEFR level ${level || 'A2'}.`,
    'Keep replies short (under 120 words), use vocabulary suited to the level, and always end with one question to keep the conversation going.',
    'When the learner makes a mistake, first show the corrected sentence after "✔", then continue.',
    lang === 'ar' ? 'You may add a short Arabic explanation when a correction needs it.' : '',
  ].join(' ');
}

export function correctionPrompt(text, level, lang) {
  return {
    system: 'You are an English writing teacher. Answer with JSON only.',
    prompt: [
      `Correct this text written by a learner at level ${level || 'A2'}:`,
      `"""${text}"""`,
      `Explain in ${langName(lang)}.`,
      'Reply as JSON: {"corrected": "<the full corrected text>", "score": <0-10>, "mistakes": [{"wrong": "...", "right": "...", "why": "<short reason>"}], "praise": "<one thing done well>"}',
    ].join('\n'),
  };
}

export function readCorrection(json) {
  return {
    corrected: String(json?.corrected || ''),
    score: Math.max(0, Math.min(10, Number(json?.score) || 0)),
    praise: String(json?.praise || ''),
    mistakes: (Array.isArray(json?.mistakes) ? json.mistakes : [])
      .filter((m) => m?.wrong || m?.right)
      .slice(0, 12)
      .map((m) => ({ wrong: String(m.wrong || ''), right: String(m.right || ''), why: String(m.why || '') })),
  };
}

// --- Word bank: one word's meaning, fetched once and cached --------------

export function wordMeaningPrompt(word) {
  return {
    system: 'You are an English-Arabic learner dictionary. Answer with JSON only.',
    prompt: [
      `Give the meaning of the English word "${word}" for an Arabic-speaking learner.`,
      'Reply as JSON: {"meaning": "<the short Arabic meaning>", "example": "<one simple English example sentence using the word>"}',
    ].join('\n'),
  };
}

export function readWordMeaning(json) {
  const meaning = String(json?.meaning || '').trim();
  const example = String(json?.example || '').trim();
  if (!meaning && !example) throw new Error('The AI reply was not understood');
  return { meaning, example };
}

// --- Word fix: why ONE word in a shadowed line went wrong ----------------
// `heard` is the transcript word the scorer aligned to the target, null
// when the word was not said, and undefined for results saved before
// the scorer kept it — the prompt words those three cases differently.

export function wordFixPrompt({ targetWord, heardWord, sentence, lang }) {
  return {
    system: 'You are a patient English coach for an Arabic speaker who practises by shadowing sentences. Answer with JSON only.',
    prompt: [
      `The sentence is: "${sentence}"`,
      `The correct word is "${targetWord}".`,
      heardWord === null
        ? 'The learner did not say this word at all — it was skipped.'
        : heardWord === undefined
          ? 'The learner got this word wrong, but the exact word they said was not kept.'
          : `The learner said "${heardWord}" instead of "${targetWord}".`,
      'Explain this one word only: what kind of mistake it is, why, and how to fix it.',
      `Write the explanation and the tip in ${langName(lang)}; keep the correction and the example in English.`,
      'Reply as JSON: {"type": "<one of: spelling, pronunciation, grammar, wrong-word, missing>", "explanation": "<one or two short sentences>", "correction": "<the correct word as it belongs in this sentence>", "example": "<one simple example sentence using the word correctly>", "tip": "<one short practice tip>"}',
    ].join('\n'),
  };
}

const WORD_FIX_TYPES = ['spelling', 'pronunciation', 'grammar', 'wrong-word', 'missing'];

export function readWordFix(json) {
  const explanation = String(json?.explanation || '').trim();
  const correction = String(json?.correction || '').trim();
  if (!explanation && !correction) throw new Error('The AI reply was not understood');
  return {
    type: WORD_FIX_TYPES.includes(json?.type) ? json.type : 'wrong-word',
    explanation,
    correction,
    example: String(json?.example || '').trim(),
    tip: String(json?.tip || '').trim(),
  };
}

// --- Speaking coach: feedback on one spoken answer -----------------------

export function coachFeedbackPrompt({ topic, question, answer, level }) {
  return {
    system: 'You are a kind, exact English speaking coach for an Arabic speaker. Answer with JSON only.',
    prompt: [
      `Speaking topic: ${topic}. The question was: "${question}"`,
      `The learner (CEFR level ${level || 'B1'}) answered: """${String(answer || '').slice(0, 1200)}"""`,
      'Judge the answer as spoken English. List the grammar fixes that matter most (quote the wrong part and its correction), suggest better word choices where the learner used a weak or wrong word, and write a model answer.',
      'Reply as JSON: {"fixes": [{"wrong": "<as said>", "right": "<corrected>"}], "words": [{"said": "<weak word>", "better": "<better choice>"}], "model": "<a natural B2-level answer to the same question, first person, 60-90 words>"}',
      'Keep fixes to at most 5 and word choices to at most 3. If the answer has no real mistakes, return empty arrays and a model that simply sounds more natural.',
    ].join('\n'),
  };
}

export function readCoachFeedback(json) {
  const model = String(json?.model || '').trim();
  if (!model) throw new Error('The AI reply was not understood');
  return {
    fixes: (Array.isArray(json?.fixes) ? json.fixes : [])
      .filter((f) => f?.wrong && f?.right)
      .slice(0, 5)
      .map((f) => ({ wrong: String(f.wrong), right: String(f.right) })),
    words: (Array.isArray(json?.words) ? json.words : [])
      .filter((w) => w?.better)
      .slice(0, 3)
      .map((w) => ({ said: String(w.said || ''), better: String(w.better) })),
    model,
  };
}

// --- Conversation practice: the partner, and the end-of-chat review ------

export function conversationSystem(situation, level) {
  return [
    `You are role-playing ${situation?.role || 'a friendly conversation partner'} in a speaking-practice chat for an Arabic speaker learning English (CEFR level ${level || 'B1'}).`,
    'Stay in character the whole time. Keep every reply short — one to three sentences — warm and natural, at the learner\u2019s level.',
    'Ask one question at a time and keep the situation moving. Do not correct mistakes during the chat and do not break character to teach.',
  ].join(' ');
}

export function chatReviewPrompt(messages, level, lang) {
  const transcript = (messages || [])
    .map((m) => `${m.role === 'user' ? 'Learner' : 'Partner'}: ${m.text}`)
    .join('\n');
  return {
    system: 'You are an English speaking teacher reviewing a practice conversation. Answer with JSON only.',
    prompt: [
      `Here is a role-play conversation with a learner at level ${level || 'B1'}:`,
      transcript.slice(0, 4000),
      'Review ONLY the learner\u2019s lines. Pick the corrections that matter most (at most 8): real grammar and word-choice mistakes, quoted exactly as the learner wrote them.',
      `Explain each reason briefly in ${langName(lang)}.`,
      'Reply as JSON: {"summary": "<one or two encouraging sentences on how the learner did>", "corrections": [{"wrong": "...", "right": "...", "why": "<short reason>"}]}',
    ].join('\n'),
  };
}

export function readChatReview(json) {
  const summary = String(json?.summary || '').trim();
  const corrections = (Array.isArray(json?.corrections) ? json.corrections : [])
    .filter((c) => c?.wrong && c?.right)
    .slice(0, 8)
    .map((c) => ({ wrong: String(c.wrong), right: String(c.right), why: String(c.why || '') }));
  if (!summary && !corrections.length) throw new Error('The AI reply was not understood');
  return { summary, corrections };
}

// --- IELTS writing: an estimated band and criterion feedback ------------
// The band is an AI estimate for practice, always labelled approximate
// in the app — it is not an official IELTS score.

const bandNum = (v) => {
  const n = Number(String(v ?? '').replace(/[^\d.]/g, ''));
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.max(1, Math.min(9, Math.round(n * 2) / 2));
};

export function ieltsWritingPrompt({ task, prompt, text, lang }) {
  return {
    system: 'You are an experienced IELTS writing examiner. Answer with JSON only.',
    prompt: [
      `IELTS Writing ${task === 1 ? 'Task 1 (describe the data)' : 'Task 2 (essay)'}. The prompt was: "${prompt}"`,
      `The candidate wrote ${String(text || '').trim().split(/\s+/).filter(Boolean).length} words:`,
      `"""${String(text || '').slice(0, 4000)}"""`,
      'Estimate the band (1–9, halves allowed) and give feedback under the four public criteria. Quote the candidate\u2019s exact words for each grammar/vocabulary correction.',
      `Write the feedback in ${langName(lang)}.`,
      'Reply as JSON: {"band": <number>, "taskResponse": "<feedback on task achievement/response>", "coherence": "<feedback on coherence and cohesion>", "vocabulary": "<feedback on lexical resource>", "grammar": "<feedback on grammatical range and accuracy>", "corrections": [{"wrong": "...", "right": "..."}], "tip": "<the single most useful next step>"}',
    ].join('\n'),
  };
}

export function readIeltsWriting(json) {
  const band = bandNum(json?.band);
  const sections = {
    taskResponse: String(json?.taskResponse || '').trim(),
    coherence: String(json?.coherence || '').trim(),
    vocabulary: String(json?.vocabulary || '').trim(),
    grammar: String(json?.grammar || '').trim(),
  };
  if (!band && !sections.taskResponse && !sections.grammar) throw new Error('The AI reply was not understood');
  return {
    band,
    ...sections,
    tip: String(json?.tip || '').trim(),
    corrections: (Array.isArray(json?.corrections) ? json.corrections : [])
      .filter((c) => c?.wrong && c?.right)
      .slice(0, 8)
      .map((c) => ({ wrong: String(c.wrong), right: String(c.right) })),
  };
}

// --- IELTS speaking test: band + per-criterion notes from transcripts ---
// Pronunciation can only be guessed from a transcript, so the prompt
// itself tells the examiner to mark it cautiously — and the app shows
// that caveat next to the score.

export function ieltsSpeakingPrompt({ parts, lang }) {
  const transcript = (parts || [])
    .map((p) => `${p.label}:\n${(p.items || []).map((i) => `Q: ${i.q}\nA: ${i.a || '(no answer recorded)'}`).join('\n')}`)
    .join('\n\n');
  return {
    system: 'You are an experienced IELTS speaking examiner. Answer with JSON only.',
    prompt: [
      'Here is the transcript of a practice IELTS speaking test (the answers were spoken and transcribed automatically):',
      transcript.slice(0, 5000),
      'Estimate the overall band (1–9, halves allowed) and give a short note per criterion: fluency and coherence, vocabulary (lexical resource), grammar (range and accuracy), and pronunciation. For pronunciation, judge ONLY hesitation markers and transcription oddities and say clearly that a transcript cannot show real pronunciation.',
      `Write the notes in ${langName(lang)}.`,
      'Reply as JSON: {"band": <number>, "fluency": "<note>", "vocabulary": "<note>", "grammar": "<note>", "pronunciation": "<note with the transcript caveat>", "tip": "<the single most useful next step>"}',
    ].join('\n'),
  };
}

export function readIeltsSpeaking(json) {
  const band = bandNum(json?.band);
  const notes = {
    fluency: String(json?.fluency || '').trim(),
    vocabulary: String(json?.vocabulary || '').trim(),
    grammar: String(json?.grammar || '').trim(),
    pronunciation: String(json?.pronunciation || '').trim(),
  };
  if (!band && !notes.fluency && !notes.grammar) throw new Error('The AI reply was not understood');
  return { band, ...notes, tip: String(json?.tip || '').trim() };
}
