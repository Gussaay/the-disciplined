// One story from the graded library: read it (tap any underlined word
// for its meaning, or listen to it read aloud), then answer three
// questions. Finishing records the day in the `reading` store.
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ALargeSmall, ArrowRight, BookOpen, CheckCircle2, Volume2, VolumeX, XCircle } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Empty, Page, Section } from '../components/ui';
import { storyById } from '../data/readingLibrary';
import { READING_DEFAULTS, recordSession, storyMinutes, storyWords, todaysStory } from '../lib/reading';

const NONE = {};
const clean = (tok) => tok.replace(/[^A-Za-z'’-]/g, '').toLowerCase();
const baseOf = (w) => w.replace(/\(.*\)/, '').trim().toLowerCase();

function speak(text, onEnd) {
  try {
    const synth = window.speechSynthesis;
    if (!synth) { onEnd?.(); return null; }
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const voice = (synth.getVoices() || []).find((v) => /^en[-_]GB/i.test(v.lang)) || (synth.getVoices() || []).find((v) => /^en/i.test(v.lang));
    if (voice) u.voice = voice;
    u.lang = voice?.lang || 'en-US';
    u.rate = 0.95;
    u.onend = () => onEnd?.();
    u.onerror = () => onEnd?.();
    synth.speak(u);
    return u;
  } catch { onEnd?.(); return null; }
}

export default function ReadingStory() {
  const { id } = useParams();
  const { L } = useLang();
  const [reading, setReading] = useStore('reading', READING_DEFAULTS);
  const story = storyById(id);
  const [fontSize, setFontSize] = useState(18);
  const [word, setWord] = useState(null); // a glossary entry being shown
  const [speaking, setSpeaking] = useState(false);
  const [mode, setMode] = useState('read'); // read | quiz | result
  const [answers, setAnswers] = useState([]);
  const [saved, setSaved] = useState(null); // the reading object after recording

  useEffect(() => () => { try { window.speechSynthesis?.cancel(); } catch { /* none */ } }, []);
  useEffect(() => { setMode('read'); setAnswers([]); setSaved(null); setWord(null); }, [id]);

  const glossaryWords = useMemo(() => {
    if (!story) return new Map();
    const map = new Map();
    story.glossary.forEach((g) => {
      baseOf(g.w).split(/\s+/).forEach((part) => { if (part && !map.has(part)) map.set(part, g); });
    });
    return map;
  }, [story]);

  if (!story) {
    return (
      <Page title={L('Reading', 'القراءة')} back="/english/reading" goal="english">
        <Empty icon="📖" title={L('Story not found', 'القصة غير موجودة')}>
          <Link to="/english/reading" className="btn-primary mt-3">{L('Back to the library', 'عودة إلى المكتبة')}</Link>
        </Empty>
      </Page>
    );
  }

  const done = reading.done?.[story.id];
  const score = answers.reduce((sum, a, i) => sum + (a === story.quiz[i].answer ? 1 : 0), 0);
  const finish = () => {
    const next = recordSession(reading, story.id, score);
    setSaved(next);
    setReading(next);
    setMode('result');
  };
  const nextStory = saved ? todaysStory(saved, saved.level || story.level) : null;

  const toggleSpeak = () => {
    if (speaking) {
      try { window.speechSynthesis?.cancel(); } catch { /* none */ }
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    speak(story.paras.join(' '), () => setSpeaking(false));
  };

  return (
    <Page
      title={story.title}
      subtitle={`${story.level} · ${storyWords(story)} ${L('words', 'كلمة')} · ~${storyMinutes(story)} ${L('min', 'دقيقة')}`}
      back="/english/reading"
      goal="english"
    >
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <button type="button" className="btn-soft flex-1 !min-h-[40px] text-sm" onClick={toggleSpeak}>
            {speaking ? <VolumeX size={16} /> : <Volume2 size={16} />} {speaking ? L('Stop', 'إيقاف') : L('Listen', 'استمع')}
          </button>
          <button
            type="button"
            className="btn-soft !min-h-[40px] !px-3 text-sm"
            onClick={() => setFontSize((f) => (f >= 23 ? 15 : f + 2))}
            aria-label={L('Text size', 'حجم الخط')}
          >
            <ALargeSmall size={16} /> {fontSize}
          </button>
          {done && (
            <span className="chip chip-on">
              <CheckCircle2 size={13} /> {L('Read', 'مقروءة')} · {done.score}/3
            </span>
          )}
        </div>

        {mode === 'read' && (
          <>
            <article className="card space-y-4 p-5" style={{ fontSize, lineHeight: 1.85 }}>
              {story.paras.map((para, pi) => (
                <p key={pi}>
                  {para.split(/(\s+)/).map((tok, ti) => {
                    const g = glossaryWords.get(clean(tok));
                    if (!g || !clean(tok)) return <span key={ti}>{tok}</span>;
                    return (
                      <button
                        key={ti}
                        type="button"
                        onClick={() => setWord(g)}
                        className="font-semibold text-brand-800 underline decoration-dotted decoration-brand-400 underline-offset-4"
                        style={{ fontSize: 'inherit' }}
                      >
                        {tok}
                      </button>
                    );
                  })}
                </p>
              ))}
            </article>

            {word && (
              <div className="card flex items-start gap-3 border-brand-200 bg-brand-50 p-4">
                <BookOpen className="mt-0.5 shrink-0 text-brand-700" size={19} />
                <div className="flex-1">
                  <p className="font-bold">{baseOf(word.w)}</p>
                  <p className="text-sm text-slate-600">{word.ar}</p>
                </div>
                <button type="button" className="btn-soft !min-h-[32px] !px-2 text-xs" onClick={() => setWord(null)}>
                  {L('Close', 'إغلاق')}
                </button>
              </div>
            )}

            <Section title={L('Words in this story', 'كلمات هذه القصة')}>
              <div className="card flex flex-wrap gap-1.5 p-3">
                {story.glossary.map((g) => (
                  <button key={g.w} type="button" className="chip" onClick={() => setWord(g)}>
                    {baseOf(g.w)} · {g.ar}
                  </button>
                ))}
              </div>
            </Section>

            <button type="button" className="btn-primary w-full" onClick={() => setMode('quiz')}>
              {L('I finished — answer the questions', 'انتهيت — أجب عن الأسئلة')}
            </button>
          </>
        )}

        {mode === 'quiz' && (
          <div className="space-y-3">
            {story.quiz.map((q, qi) => (
              <div key={qi} className="card space-y-2 p-4">
                <p className="font-bold">{qi + 1}. {q.q}</p>
                {q.options.map((opt, oi) => (
                  <button
                    key={oi}
                    type="button"
                    onClick={() => setAnswers((a) => { const n = [...a]; n[qi] = oi; return n; })}
                    className={`block w-full rounded-xl border p-3 text-left text-sm font-medium ${answers[qi] === oi ? 'border-brand-600 bg-brand-50 text-brand-900' : 'border-slate-200 bg-white'}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ))}
            <button
              type="button"
              className="btn-primary w-full"
              disabled={answers.filter((a) => a !== undefined).length < story.quiz.length}
              onClick={finish}
            >
              {L('Check my answers', 'تحقق من إجاباتي')}
            </button>
          </div>
        )}

        {mode === 'result' && (
          <div className="space-y-3">
            <div className="card p-5 text-center">
              {score === 3 ? <CheckCircle2 className="mx-auto text-emerald-500" size={36} /> : <BookOpen className="mx-auto text-brand-600" size={36} />}
              <p className="mt-2 text-2xl font-extrabold">{score} / 3</p>
              <p className="mt-1 text-sm text-slate-500">
                {score === 3
                  ? L('Perfect — you understood the whole story.', 'ممتاز — فهمت القصة كلها.')
                  : score === 2
                    ? L('Well read. The day counts.', 'قراءة جيدة. اليوم يُحتسب.')
                    : L('The day counts. Re-reading it tomorrow will feel easier — that is the method working.', 'اليوم يُحتسب. إعادة قراءتها غداً ستبدو أسهل — هكذا تعمل الطريقة.')}
              </p>
            </div>
            {story.quiz.map((q, qi) => (
              <div key={qi} className="card flex items-start gap-2 p-3 text-sm">
                {answers[qi] === q.answer ? <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-500" /> : <XCircle size={17} className="mt-0.5 shrink-0 text-red-500" />}
                <div>
                  <p className="font-semibold">{q.q}</p>
                  <p className="text-slate-500">{L('Answer', 'الإجابة')}: {q.options[q.answer]}</p>
                </div>
              </div>
            ))}
            <div className="flex gap-2">
              <Link to="/english/reading" className="btn-soft flex-1 text-center">{L('The library', 'المكتبة')}</Link>
              {nextStory && nextStory.id !== story.id && (
                <Link to={`/english/reading/${nextStory.id}`} className="btn-primary flex-1 text-center">
                  {L('Next story', 'القصة التالية')} <ArrowRight size={16} />
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </Page>
  );
}
