import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { askAI, aiAvailable } from '../lib/ai';
import { parseIssues, writingScore, applyFix, segments } from '../lib/grammar';
import { addWord } from '../lib/wordBank';
import { addDays, dayKey } from '../lib/dates';

// Perfect Talk-inspired additions (approved preview 2026-12-13):
// pronunciation coach, core-4000 words, writing course, live radio,
// timed IELTS mock with predicted band. Original content throughout.

const speak = (text, accent) => {
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = accent; u.rate = 0.85;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch { /* TTS unavailable */ }
};

const SOUND_CHAPTERS = [
  { id: 'th', title: 'th sounds', ar: 'أصوات th', sounds: [
    { ipa: '/θ/', words: ['think', 'three', 'bath'], sentence: 'I think three is enough.' },
    { ipa: '/ð/', words: ['this', 'mother', 'breathe'], sentence: 'This is my mother.' } ] },
  { id: 'vowels', title: 'Short vs long vowels', ar: 'حركات قصيرة وطويلة', sounds: [
    { ipa: '/ɪ/ vs /iː/', words: ['ship / sheep', 'live / leave'], sentence: 'The sheep is on the ship.' },
    { ipa: '/æ/ vs /ʌ/', words: ['cat / cut', 'bad / bud'], sentence: 'The cat cut the bag.' } ] },
  { id: 'pb', title: 'p vs b', ar: 'p مقابل b', sounds: [
    { ipa: '/p/ vs /b/', words: ['park / bark', 'cap / cab'], sentence: 'Please park the car.' } ] },
  { id: 'fv', title: 'f vs v', ar: 'f مقابل v', sounds: [
    { ipa: '/f/ vs /v/', words: ['fan / van', 'leaf / leave'], sentence: 'Five leaves fell.' } ] },
  { id: 'shch', title: 'sh vs ch', ar: 'sh مقابل ch', sounds: [
    { ipa: '/ʃ/ vs /tʃ/', words: ['ship / chip', 'wash / watch'], sentence: 'Watch the ship.' } ] },
  { id: 'r', title: 'The r sound', ar: 'صوت r', sounds: [
    { ipa: '/r/', words: ['red', 'river', 'brother'], sentence: 'My brother runs by the river.' } ] },
  { id: 'ed', title: '-ed endings', ar: 'نهايات ed', sounds: [
    { ipa: '/t/ /d/ /ɪd/', words: ['worked', 'played', 'wanted'], sentence: 'We worked, played, and wanted more.' } ] },
  { id: 'stress', title: 'Word stress', ar: 'نبر الكلمات', sounds: [
    { ipa: 'PHO-to vs pho-TOG-ra-phy', words: ['photo', 'photography', 'record (noun/verb)'], sentence: 'Take a photo of the photographer.' } ] },
  { id: 'linking', title: 'Linking sounds', ar: 'ربط الأصوات', sounds: [
    { ipa: 'linking', words: ['turn it off', 'pick it up', 'an apple'], sentence: 'Turn it off and pick it up.' } ] },
];

export function PronunciationCoach() {
  const { L } = useLang();
  const [accent, setAccent] = useStore('pronAccent', 'en-US');
  const [done, setDone] = useStore('pronDone', {});
  const [open, setOpen] = useState(null);
  return (
    <div className="space-y-2">
      <div className="card flex items-center justify-between">
        <p className="font-extrabold">🎙️ {L('Pronunciation coach', 'مدرب النطق')}</p>
        <div className="flex gap-1">
          {[['en-US', '🇺🇸 American'], ['en-GB', '🇬🇧 British']].map(([v, label]) => (
            <button key={v} onClick={() => setAccent(v)}
              className={`rounded-full px-3 py-1 text-xs font-bold ${accent === v ? 'bg-brand-600 text-white' : 'bg-brand-900/5 dark:bg-white/10'}`}>{label}</button>
          ))}
        </div>
      </div>
      {SOUND_CHAPTERS.map((ch) => (
        <div key={ch.id} className="card !p-3">
          <button className="flex w-full items-center justify-between text-start font-bold" onClick={() => setOpen(open === ch.id ? null : ch.id)}>
            <span>{L(ch.title, ch.ar)} {done[ch.id] && '✅'}</span><span>{open === ch.id ? '−' : '+'}</span>
          </button>
          {open === ch.id && ch.sounds.map((s) => (
            <div key={s.ipa} className="mt-2 rounded-xl bg-brand-900/5 p-3 dark:bg-white/5">
              <p className="font-extrabold" dir="ltr">{s.ipa}</p>
              <div className="mt-1 flex flex-wrap gap-1" dir="ltr">
                {s.words.map((w) => (
                  <button key={w} onClick={() => speak(w.replace(' / ', '. '), accent)} className="chip bg-white dark:bg-white/10">🔊 {w}</button>
                ))}
              </div>
              <button onClick={() => speak(s.sentence, accent)} className="mt-2 text-start text-sm font-bold" dir="ltr">🔊 {s.sentence}</button>
              <p className="muted mt-1 text-xs">{L('Listen, repeat aloud, then mark the chapter done.', 'اسمع، كرر بصوت عالٍ، ثم علّم الفصل كمكتمل.')}</p>
            </div>
          ))}
          {open === ch.id && (
            <button className="btn-soft mt-2 w-full" onClick={() => setDone({ ...done, [ch.id]: !done[ch.id] })}>
              {done[ch.id] ? L('Mark not done', 'إلغاء الإكمال') : L('Mark chapter done', 'أنهيت هذا الفصل')}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

const CORE_UNITS = [
  { id: 'u1', title: 'Unit 1 · Daily life', words: [['arrive','يصل','We arrive at eight.'],['borrow','يستعير','Can I borrow your pen?'],['careful','حذر','Be careful on the road.'],['decide','يقرر','I decide quickly.'],['empty','فارغ','The room is empty.'],['finish','ينهي','Finish your work.'],['grow','ينمو','Children grow fast.'],['healthy','صحي','Eat healthy food.'],['invite','يدعو','Invite your friends.'],['join','ينضم','Join our team.']] },
  { id: 'u2', title: 'Unit 2 · Health', words: [['ache','ألم','My head aches.'],['breath','نَفَس','Take a deep breath.'],['clinic','عيادة','The clinic opens at nine.'],['fever','حمى','The child has a fever.'],['medicine','دواء','Take your medicine.'],['pain','ألم','He feels pain.'],['recover','يتعافى','She will recover soon.'],['treatment','علاج','The treatment works.'],['vaccine','لقاح','The vaccine protects children.'],['weight','وزن','Check the baby weight.']] },
  { id: 'u3', title: 'Unit 3 · Work & study', words: [['achieve','يحقق','Achieve your goal.'],['challenge','تحدي','A new challenge.'],['effort','جهد','Make an effort.'],['focus','يركز','Focus on the lesson.'],['improve','يحسّن','Improve every day.'],['knowledge','معرفة','Knowledge is power.'],['practice','يتدرب','Practice makes perfect.'],['result','نتيجة','A good result.'],['skill','مهارة','A useful skill.'],['success','نجاح','Success needs patience.']] },
  { id: 'u4', title: 'Unit 4 · Travel & places', words: [['airport','مطار','The airport is busy.'],['bridge','جسر','Cross the bridge.'],['journey','رحلة','A long journey.'],['market','سوق','The market is crowded.'],['passport','جواز سفر','Show your passport.'],['station','محطة','The station is near.'],['ticket','تذكرة','Buy a ticket.'],['village','قرية','A quiet village.'],['weather','طقس','Nice weather today.'],['window','نافذة','Open the window.']] },
];

export function Core4000() {
  const { L } = useLang();
  const [bank, setBank] = useStore('wordBank', []);
  const inBank = new Set((Array.isArray(bank) ? bank : [])
    .filter((e) => (e.box || 0) >= 1)
    .map((e) => String(e.word || '').toLowerCase()));
  const knows = (w) => inBank.has(String(w || '').toLowerCase());
  const total = CORE_UNITS.reduce((s, u) => s + u.words.length, 0);
  const count = CORE_UNITS.reduce((s, u) => s + u.words.filter(([w]) => knows(w)).length, 0);
  return (
    <div className="space-y-2">
      <div className="card">
        <p className="font-extrabold">📚 {L('The core 4000 words', 'الـ4000 كلمة الأساسية')}</p>
        <p className="muted text-sm">{L(`Path units with meaning + example. Known ${count}/${total} in these units — more units ship in updates. Shadow each example aloud.`, `وحدات بالمعنى والمثال. تعرف ${count}/${total} في هذه الوحدات — وحدات أكثر في التحديثات. كرر كل مثال بصوت عالٍ.`)}</p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-brand-900/10 dark:bg-white/10">
          <div className="h-full rounded-full bg-emerald-500" style={{ width: `${total ? (count / total) * 100 : 0}%` }} />
        </div>
      </div>
      {CORE_UNITS.map((u) => (
        <div key={u.id} className="card !p-3">
          <p className="font-bold" dir="ltr">{u.title}</p>
          {u.words.map(([w, ar, ex]) => (
            <div key={w} className="flex items-center gap-2 py-1.5">
              <button onClick={() => speak(`${w}. ${ex}`, 'en-US')} className="font-extrabold" dir="ltr">🔊 {w}</button>
              <span className="muted text-sm">{ar}</span>
              <span className="min-w-0 flex-1 truncate text-sm" dir="ltr">{ex}</span>
              <button onClick={() => setBank((cur) => addWord(cur, w, { box: 2, dueAt: addDays(dayKey(), 2), source: 'core4000' }))}
                className={`rounded-full px-2 py-0.5 text-xs font-bold ${knows(w) ? 'bg-emerald-500 text-white' : 'bg-brand-900/5 dark:bg-white/10'}`}>
                {knows(w) ? '✓' : L('Know', 'أعرفها')}
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

const WRITING_LESSONS = [
  ['A1', 'Sentences about you', 'اكتب 5 جمل عن نفسك: اسمك، عملك، مدينتك، هوايتك، هدفك.'],
  ['A2', 'Daily routine paragraph', 'اكتب فقرة عن يومك باستخدام first, then, after that, finally.'],
  ['B1', 'Opinion paragraph', 'اكتب رأيك في التعلم عبر الإنترنت مع سببين ومثال.'],
  ['B2', 'Advantages & disadvantages', 'اكتب عن العمل من المنزل: ميزتان وعيبان وخاتمة برأيك.'],
  ['C1', 'Argument essay', 'ناقش: هل يجب أن تكون الرعاية الصحية مجانية للجميع؟'],
  ['C2', 'Formal report', 'اكتب تقريراً رسمياً عن مشكلة في عيادتك وحلول مقترحة.'],
];

export function WritingCourse() {
  const { L } = useLang();
  const [level, setLevel] = useState('B1');
  const [text, setText] = useState('');
  const [result, setResult] = useState('');
  const [busy, setBusy] = useState(false);
  const lesson = WRITING_LESSONS.find(([l]) => l === level);
  const correct = async () => {
    if (!text.trim() || busy) return;
    setBusy(true); setResult('');
    try {
      const out = await askAI({
        system: 'You are an English writing teacher for an Arabic speaker. Reply in Arabic + English: 1) list each error with correction and short reason, 2) an improved version, 3) one tip. Keep the writer meaning. Never invent facts about the writer.',
        prompt: `Level ${level}. Task: ${lesson[1]}. My writing:\n${text}`,
      });
      setResult(out);
    } catch { setResult(L('AI unavailable — check your key in Settings.', 'الذكاء غير متاح — تحقق من مفتاحك في الإعدادات.')); }
    setBusy(false);
  };
  return (
    <div className="space-y-2">
      <div className="card">
        <p className="font-extrabold">✍️ {L('Learn writing', 'تعلّم الكتابة')}</p>
        <div className="mt-2 flex flex-wrap gap-1">
          {WRITING_LESSONS.map(([l]) => (
            <button key={l} onClick={() => setLevel(l)} className={`rounded-full px-3 py-1 text-xs font-bold ${level === l ? 'bg-brand-600 text-white' : 'bg-brand-900/5 dark:bg-white/10'}`}>{l}</button>
          ))}
        </div>
        <p className="mt-2 font-bold" dir="ltr">{lesson[1]}</p>
        <p className="muted text-sm">{lesson[2]}</p>
        <textarea className="input mt-2 min-h-[140px]" dir="ltr" value={text} onChange={(e) => setText(e.target.value)}
          placeholder="Write here in English…" />
        <button className="btn-primary mt-2 w-full" disabled={busy || !text.trim()} onClick={correct}>
          {busy ? L('Correcting…', 'جارٍ التصحيح…') : L('Correct my writing', 'صحّح كتابتي')}
        </button>
        {!aiAvailable() && <p className="muted mt-1 text-xs">{L('Needs your AI key (Settings).', 'يحتاج مفتاح الذكاء الخاص بك (الإعدادات).')}</p>}
        {result && <pre className="mt-2 whitespace-pre-wrap rounded-xl bg-brand-900/5 p-3 text-sm dark:bg-white/5">{result}</pre>}
      </div>
    </div>
  );
}

// Grammarly-style check (approved preview 2026-12-13): underlines,
// correction cards, score, tone goal, rephrase. Editing only.
export function GrammarCheck() {
  const { L } = useLang();
  const [text, setText] = useState('');
  const [issues, setIssues] = useState([]);
  const [tone, setTone] = useState('academic');
  const [busy, setBusy] = useState(false);
  const [rephrases, setRephrases] = useState([]);
  const check = async () => {
    if (!text.trim() || busy) return;
    setBusy(true); setIssues([]); setRephrases([]);
    try {
      const out = await askAI({
        system: 'You are a Grammarly-style English writing checker for an Arabic speaker. Return ONLY a JSON array, no other text. Each item: {"original":"exact substring from the text","correction":"fixed substring","type":"grammar|clarity|tone","reason":"short reason in Arabic"}. Original must match the text exactly. Do not change meaning, numbers or names. Medical terms are not errors.',
        prompt: `Tone goal: ${tone}. Check this text:\n${text}`,
      });
      setIssues(parseIssues(out));
    } catch { /* keep empty */ }
    setBusy(false);
  };
  const rephrase = async () => {
    if (!text.trim() || busy) return;
    setBusy(true);
    try {
      const out = await askAI({
        system: 'Rewrite the sentence three ways, same meaning, numbers unchanged. Return ONLY a JSON array of three strings.',
        prompt: text,
      });
      const m = String(out).match(/\[[\s\S]*\]/);
      setRephrases(m ? JSON.parse(m[0]).slice(0, 3) : []);
    } catch { setRephrases([]); }
    setBusy(false);
  };
  const color = { grammar: '#e11d48', clarity: '#2563eb', tone: '#7c3aed' };
  const score = writingScore(text, issues);
  return (
    <div className="card mt-2">
      <p className="font-extrabold">✓ {L('Grammar check', 'فحص القواعد والأسلوب')}</p>
      <div className="mt-2 flex flex-wrap gap-1">
        {[['academic', L('Academic', 'أكاديمي')], ['formal', L('Formal', 'رسمي')], ['friendly', L('Friendly', 'ودود')]].map(([t, label]) => (
          <button key={t} onClick={() => setTone(t)} className={`rounded-full px-3 py-1 text-xs font-bold ${tone === t ? 'bg-brand-600 text-white' : 'bg-brand-900/5 dark:bg-white/10'}`}>{label}</button>
        ))}
        {issues.length > 0 && <span className="ms-auto font-extrabold">{score}/100</span>}
      </div>
      <textarea className="input mt-2 min-h-[110px]" dir="ltr" value={text} onChange={(e) => setText(e.target.value)}
        placeholder="Paste or write English text…" />
      <div className="mt-2 flex gap-2">
        <button className="btn-primary flex-1" disabled={busy || !text.trim()} onClick={check}>{busy ? '…' : L('Check', 'افحص')}</button>
        <button className="btn-ghost flex-1" disabled={busy || !text.trim()} onClick={rephrase}>{L('Rephrase ×3', 'إعادة صياغة ×3')}</button>
      </div>
      {!aiAvailable() && <p className="muted mt-1 text-xs">{L('Needs your AI key (Settings).', 'يحتاج مفتاح الذكاء الخاص بك (الإعدادات).')}</p>}
      {issues.length > 0 && (
        <p className="mt-2 rounded-xl bg-brand-900/5 p-3 text-sm leading-7 dark:bg-white/5" dir="ltr">
          {segments(text, issues).map((s, i) => s.issue
            ? <span key={i} style={{ textDecoration: 'underline wavy', textDecorationColor: color[s.issue.type], textUnderlineOffset: 3 }}>{s.text}</span>
            : <span key={i}>{s.text}</span>)}
        </p>
      )}
      {issues.map((issue, i) => (
        <div key={i} className="mt-2 rounded-xl border p-3 text-sm" style={{ borderColor: color[issue.type] }}>
          <p dir="ltr"><s>{issue.original}</s> → <b>{issue.correction}</b></p>
          {issue.reason && <p className="muted mt-1">{issue.reason}</p>}
          <div className="mt-2 flex gap-2">
            <button className="btn-primary flex-1" onClick={() => { setText(applyFix(text, issue)); setIssues(issues.filter((_, j) => j !== i)); }}>{L('Accept', 'قبول')}</button>
            <button className="btn-ghost flex-1" onClick={() => setIssues(issues.filter((_, j) => j !== i))}>{L('Dismiss', 'تجاهل')}</button>
          </div>
        </div>
      ))}
      {rephrases.map((r, i) => (
        <button key={i} className="mt-2 block w-full rounded-xl bg-brand-900/5 p-3 text-start text-sm dark:bg-white/5" dir="ltr"
          onClick={() => { setText(r); setRephrases([]); }}>{r}</button>
      ))}
    </div>
  );
}

const STATIONS = [
  ['SomaFM Groove Salad', 'https://ice1.somafm.com/groovesalad-128-mp3'],
  ['SomaFM Lush', 'https://ice1.somafm.com/lush-128-mp3'],
  ['SomaFM Sonic Universe', 'https://ice1.somafm.com/sonicuniverse-128-mp3'],
  ['SomaFM Fluid', 'https://ice1.somafm.com/fluid-128-mp3'],
];

export function LiveRadio() {
  const { L } = useLang();
  const [playing, setPlaying] = useState(null);
  const audioRef = useRef(null);
  const toggle = (name, url) => {
    const a = audioRef.current;
    if (playing === name) { a.pause(); setPlaying(null); return; }
    a.src = url; a.play().catch(() => setPlaying(null)); setPlaying(name);
  };
  return (
    <div className="card space-y-2">
      <p className="font-extrabold">📻 {L('Live radio — listen daily', 'راديو لايف — اسمع يومياً')}</p>
      <p className="muted text-sm">{L('Background listening builds your ear. Keep it on while you work.', 'الاستماع في الخلفية يبني أذنك. شغّله أثناء عملك.')}</p>
      {STATIONS.map(([name, url]) => (
        <button key={name} onClick={() => toggle(name, url)} className="flex w-full items-center justify-between rounded-xl bg-brand-900/5 px-3 py-2.5 font-bold dark:bg-white/5" dir="ltr">
          <span>{name}</span><span>{playing === name ? '⏸' : '▶'}</span>
        </button>
      ))}
      <audio ref={audioRef} preload="none" />
    </div>
  );
}

export function IeltsTimedMock() {
  const { L } = useLang();
  const [seconds, setSeconds] = useState(null);
  const [scores, setScores] = useStore('ieltsMockScores', {});
  useEffect(() => {
    if (seconds == null || seconds <= 0) return undefined;
    const t = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);
  const skills = [['listening', 40, 30], ['reading', 40, 60], ['writing', 9, 60], ['speaking', 9, 15]];
  const band = (skill, raw) => {
    if (raw == null || raw === '') return null;
    const n = Number(raw);
    if (skill === 'writing' || skill === 'speaking') return Math.min(9, Math.max(0, n));
    const table = [[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[10,4]];
    return (table.find(([min]) => n >= min) || [0, 3.5])[1];
  };
  const bands = skills.map(([s]) => band(s, scores[s])).filter((b) => b != null);
  const overall = bands.length === 4 ? Math.round((bands.reduce((a, b) => a + b, 0) / 4) * 2) / 2 : null;
  const mmss = seconds == null ? '' : `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  return (
    <div className="card space-y-2">
      <p className="font-extrabold">⏱️ {L('Timed IELTS mock', 'امتحان آيلتس كامل بالتوقيت')}</p>
      <p className="muted text-sm">{L('Real timings: Listening 30m · Reading 60m · Writing 60m · Speaking 15m. Enter your raw scores after each section for a predicted band.', 'التوقيت الحقيقي: استماع 30د · قراءة 60د · كتابة 60د · محادثة 15د. أدخل درجاتك بعد كل قسم لباند متوقع.')}</p>
      <div className="flex flex-wrap gap-1">
        {skills.map(([s, , mins]) => (
          <button key={s} onClick={() => setSeconds(mins * 60)} className="rounded-full bg-brand-900/5 px-3 py-1 text-xs font-bold capitalize dark:bg-white/10" dir="ltr">
            {s} {mins}m
          </button>
        ))}
        {seconds != null && <span className="tabular rounded-full bg-red-500 px-3 py-1 text-xs font-extrabold text-white" dir="ltr">{mmss}</span>}
      </div>
      {skills.map(([s, max]) => (
        <label key={s} className="flex items-center justify-between gap-2 text-sm font-bold capitalize" dir="ltr">
          {s} {s === 'writing' || s === 'speaking' ? '(band)' : `(/40)`}
          <input type="number" min="0" max={max} className="input !w-24" value={scores[s] ?? ''}
            onChange={(e) => setScores({ ...scores, [s]: e.target.value })} />
          <span className="tabular w-14 text-end">{band(s, scores[s]) != null ? `Band ${band(s, scores[s])}` : ''}</span>
        </label>
      ))}
      {overall != null && <p className="text-center text-lg font-extrabold">🎓 {L(`Predicted overall band: ${overall}`, `الباند الكلي المتوقع: ${overall}`)}</p>}
    </div>
  );
}
