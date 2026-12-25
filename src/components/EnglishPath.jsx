import { useMemo, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { LEVELS } from '../lib/english';
import { GRADED_READERS, LEVEL_EXAMS } from '../data/gradedReaders';

const PATH = [...LEVELS.map((l) => l.id), 'C1'];
const NONE = {};

function speak(text) {
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-GB';
    u.rate = 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch { /* no speech on this device */ }
}

// One road A1..C1: today's step, graded reading with audio and questions,
// and a level exam whose pass earns an in-app certificate.
export default function EnglishPath({ english, setEnglish, setTab }) {
  const { L, pick } = useLang();
  const [path, setPath] = useStore('englishPath', NONE);
  const [answers, setAnswers] = useState({});
  const [examAnswers, setExamAnswers] = useState({});
  const current = english.level || 'A1';
  const currentIdx = Math.max(0, PATH.indexOf(current));
  const reader = useMemo(
    () => GRADED_READERS.find((r) => r.level === current) || GRADED_READERS[0],
    [current],
  );
  const exam = LEVEL_EXAMS[current] || [];
  const examScore = exam.filter((q, i) => examAnswers[i] === q.answer).length;
  const examDone = exam.length > 0 && Object.keys(examAnswers).length === exam.length;
  const passed = examDone && examScore / exam.length >= 0.7;
  const cert = path.certificates?.[current];

  const claim = () => {
    setPath({
      ...path,
      certificates: {
        ...(path.certificates || {}),
        [current]: { score: examScore, total: exam.length, at: new Date().toISOString().slice(0, 10) },
      },
    });
    const next = PATH[currentIdx + 1];
    if (next && next !== 'C1') setEnglish({ ...english, level: next });
  };

  return (
    <div className="space-y-3">
      <section className="card">
        <p className="font-extrabold">🗺️ {L('Your road', 'طريقك')} A1 ← C1</p>
        <div className="mt-3 flex items-center justify-between" dir="ltr">
          {PATH.map((id, i) => (
            <div key={id} className="flex flex-1 items-center last:flex-none">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${
                  i < currentIdx || path.certificates?.[id]
                    ? 'bg-emerald-600 text-white'
                    : i === currentIdx
                      ? 'bg-brand-600 text-white ring-4 ring-brand-100'
                      : 'bg-stone-200 text-stone-500'
                }`}
              >
                {path.certificates?.[id] ? '✓' : id}
              </div>
              {i < PATH.length - 1 && <div className={`h-1 flex-1 ${i < currentIdx ? 'bg-emerald-600' : 'bg-stone-200'}`} />}
            </div>
          ))}
        </div>
        <p className="muted mt-2 text-sm">
          {L('You are at', 'أنت في')} <b>{current}</b>
          {cert ? ` · ${L('certificate', 'شهادة')} ${cert.score}/${cert.total} · ${cert.at}` : ''}
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <button type="button" className="card py-2 text-sm font-bold" onClick={() => setTab('today')}>🎯 {L("Today's step", 'خطوة اليوم')}</button>
          <button type="button" className="card py-2 text-sm font-bold" onClick={() => setTab('words')}>🗂️ {L('Review words', 'مراجعة كلمات')}</button>
          <button type="button" className="card py-2 text-sm font-bold" onClick={() => setTab('videos')}>🎬 {L('Shadowing', 'المحاكاة')}</button>
        </div>
      </section>

      <section className="card">
        <div className="flex items-center justify-between gap-2">
          <p className="font-extrabold">📖 {L('Graded reading', 'قراءة متدرجة')} · {reader.level}</p>
          <button type="button" aria-label={L('Listen', 'استمع')} onClick={() => speak(reader.text)}>
            <Volume2 size={20} />
          </button>
        </div>
        <p className="mt-1 font-bold">{pick(reader.title)}</p>
        <p className="mt-2 leading-7" dir="ltr" style={{ textAlign: 'left' }}>{reader.text}</p>
        <p className="muted mt-2 text-sm">
          {reader.words.map((w) => `${w.w} = ${w.ar}`).join(' · ')}
        </p>
        {reader.questions.map((q, qi) => (
          <div key={qi} className="mt-3">
            <p className="font-bold" dir="ltr" style={{ textAlign: 'left' }}>{q.q}</p>
            <div className="mt-1 flex flex-wrap gap-2">
              {q.options.map((opt, oi) => (
                <button
                  key={oi}
                  type="button"
                  onClick={() => setAnswers({ ...answers, [qi]: oi })}
                  className={`rounded-full border px-3 py-1 text-sm font-bold ${
                    answers[qi] === oi
                      ? oi === q.answer ? 'border-emerald-600 bg-emerald-50' : 'border-red-500 bg-red-50'
                      : ''
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="card">
        <p className="font-extrabold">🎓 {L('Level exam', 'امتحان المستوى')} {current}</p>
        <p className="muted text-sm">{L('Pass at 70% to earn your certificate and move up.', 'النجاح من 70% لشهادتك والانتقال للمستوى التالي.')}</p>
        {exam.map((q, qi) => (
          <div key={qi} className="mt-3">
            <p className="font-bold" dir="ltr" style={{ textAlign: 'left' }}>{qi + 1}. {q.q}</p>
            <div className="mt-1 flex flex-wrap gap-2">
              {q.options.map((opt, oi) => (
                <button
                  key={oi}
                  type="button"
                  onClick={() => setExamAnswers({ ...examAnswers, [qi]: oi })}
                  className={`rounded-full border px-3 py-1 text-sm font-bold ${examAnswers[qi] === oi ? 'border-brand-600 bg-brand-50' : ''}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
        {examDone && (
          <div className="mt-4 text-center">
            <p className="text-lg font-extrabold">{examScore}/{exam.length}</p>
            {passed ? (
              <>
                <p>🏆 {L('Passed! Your certificate is ready.', 'نجحت! شهادتك جاهزة.')}</p>
                <button type="button" className="btn mt-2" onClick={claim}>
                  {L('Claim certificate', 'استلم الشهادة')}
                </button>
              </>
            ) : (
              <p className="muted">{L('Not yet — review and try again.', 'ليس بعد، راجع وحاول مرة أخرى.')}</p>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
