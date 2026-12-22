// Life-situation English: Tiny Lesson, Slang Hang and Word Cam prompts.
// Original implementation of the idea; pure prompt builders + readers.
const arr = (v, n = 12) => (Array.isArray(v) ? v.slice(0, n) : []);
const str = (v) => String(v || '').trim();

export function tinyLessonPrompt(situation, level = 'B2') {
  return {
    system: 'You are an English teacher for an Arabic-speaking doctor. Use only real, natural English. Arabic meanings must be accurate.',
    prompt: `Make a tiny English lesson for this situation: "${situation}". Learner level ${level}.
Return JSON only: {"title":"short English title","vocab":[{"word":"...","meaning":"Arabic meaning","example":"short English example"}],"phrases":[{"en":"useful phrase","ar":"Arabic meaning"}],"grammar":[{"point":"grammar point","tip":"one-line Arabic explanation with an English example"}]}
8 vocab items, 6 phrases, 3 grammar points.`,
    json: true,
  };
}

export function readTinyLesson(raw) {
  return {
    title: str(raw?.title),
    vocab: arr(raw?.vocab).map((v) => ({ word: str(v?.word), meaning: str(v?.meaning), example: str(v?.example) })).filter((v) => v.word),
    phrases: arr(raw?.phrases).map((p) => ({ en: str(p?.en), ar: str(p?.ar) })).filter((p) => p.en),
    grammar: arr(raw?.grammar, 5).map((g) => ({ point: str(g?.point), tip: str(g?.tip) })).filter((g) => g.point),
  };
}

export function slangPrompt(topic, level = 'B2') {
  return {
    system: 'You write natural spoken English dialogues. Use only well-established slang and idioms that native speakers really use; never invent slang. Mark anything informal clearly.',
    prompt: `Write a short natural conversation between two native English speakers about: "${topic}". Learner level ${level}.
Return JSON only: {"dialogue":[{"who":"A or B","en":"line","ar":"Arabic translation"}],"slang":[{"term":"the slang/idiom","meaning":"Arabic meaning","note":"when it is used, and whether it is informal"}]}
8-10 dialogue lines, 5 slang terms actually used in the dialogue.`,
    json: true,
  };
}

export function readSlang(raw) {
  return {
    dialogue: arr(raw?.dialogue, 14).map((d) => ({ who: str(d?.who) || 'A', en: str(d?.en), ar: str(d?.ar) })).filter((d) => d.en),
    slang: arr(raw?.slang, 8).map((s) => ({ term: str(s?.term), meaning: str(s?.meaning), note: str(s?.note) })).filter((s) => s.term),
  };
}

export function wordCamPrompt() {
  return {
    system: 'You label objects in a photo for an English learner. Name only objects clearly visible.',
    prompt: `List the main objects visible in this photo for learning English.
Return JSON only: {"objects":[{"word":"English name","meaning":"Arabic meaning","describe":"one short English sentence describing it"}]}
Up to 10 objects, most prominent first.`,
    json: true,
  };
}

export function readWordCam(raw) {
  return arr(raw?.objects, 10)
    .map((o) => ({ word: str(o?.word), meaning: str(o?.meaning), describe: str(o?.describe) }))
    .filter((o) => o.word);
}
