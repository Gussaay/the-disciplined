// One shadowing exercise from the B2 lessons, full page: the practice
// card plus the line list. Passing every line marks the exercise done
// in today's English log, exactly as the inline studio did.
import { useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Check, Play } from 'lucide-react';
import { Page, Section } from '../components/ui';
import ShadowPractice from '../components/ShadowPractice';
import { speakLine } from '../components/ShadowStudio';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { LESSONS } from '../data/lessons';
import { dayProgress } from '../lib/english';
import { dayKey } from '../lib/dates';
import { shadowPassedCount } from '../lib/shadow';

const NONE = {};
const EMPTY_OBJ = {};

export default function ShadowLessonPage() {
  const { exerciseId } = useParams();
  const { L, pick } = useLang();
  const [english, setEnglish] = useStore('english', NONE);
  const [book] = useStore('shadowScores', EMPTY_OBJ);
  const [index, setIndex] = useState(0);
  const practiceRef = useRef(null);

  const lesson = LESSONS.find((l) => l.exercises.some((e) => e.id === exerciseId));
  const exercise = lesson?.exercises.find((e) => e.id === exerciseId);
  const lines = exercise?.lines || [];
  const passed = exercise ? shadowPassedCount(book, exercise.id, lines.length) : 0;

  const markDone = () => {
    const today = dayKey();
    const done = english.log?.[today]?.done || NONE;
    if (done[exercise.id]) return;
    const nextDone = { ...done, [exercise.id]: true };
    const planMinutes = dayProgress(english, { [today]: { done: nextDone } }, new Date()).minutes;
    const lessonMinutes = LESSONS.flatMap((l) => l.exercises).filter((e) => nextDone[e.id]).reduce((s, e) => s + e.minutes, 0);
    setEnglish({ ...english, log: { ...(english.log || {}), [today]: { done: nextDone, minutes: planMinutes + lessonMinutes } } });
  };

  const jumpTo = (i) => {
    setIndex(i);
    practiceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => speakLine(lines[i].en.replace(/^[A-Za-z]+:\s*/, ''), 1), 350);
  };

  if (!exercise) {
    return (
      <Page title={L('Shadowing', 'المحاكاة')} back="/english" goal="english">
        <div className="px-4 pt-6">
          <div className="card text-center">
            <p className="font-extrabold">{L('This exercise is not available.', 'هذا التمرين غير متاح.')}</p>
          </div>
        </div>
      </Page>
    );
  }

  return (
    <Page title={pick(exercise.title)} subtitle={pick(lesson.title)} back="/english" goal="english">
      <div className="space-y-4 px-4 pt-4">
        <div className="card">
          <p className="leading-relaxed">{pick(exercise.instructions)}</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-brand-900/10 dark:bg-white/10">
            <div className="h-full rounded-full transition-all" style={{ width: `${lines.length ? (passed / lines.length) * 100 : 0}%`, background: '#2F7D4F' }} />
          </div>
          <button onClick={() => jumpTo(passed < lines.length ? passed : 0)} className="btn-primary mt-4 w-full">
            <Play size={18} /> {passed > 0 && passed < lines.length ? L(`Continue · line ${passed + 1}`, `واصل · السطر ${passed + 1}`) : L('Start Shadowing', 'ابدأ المحاكاة')}
          </button>
        </div>

        <div ref={practiceRef} className="scroll-mt-20">
          <ShadowPractice
            items={lines.map((l) => ({ text: l.en, sub: l.ar }))}
            scoreKey={exercise.id}
            index={index}
            onIndex={setIndex}
            onPlay={(i, speed) => speakLine(lines[i].en.replace(/^[A-Za-z]+:\s*/, ''), speed)}
            onAllPassed={markDone}
          />
        </div>

        <Section title={L('Lines · tap one to practise it', 'السطور · انقر سطراً للتدرب عليه')}>
          <div className="card divide-y divide-black/5 p-0 dark:divide-white/5">
            {lines.map((l, i) => {
              const done = Boolean(book[exercise.id]?.[i]?.passed);
              const current = i === index;
              return (
                <button key={i} onClick={() => jumpTo(i)} className={`flex w-full items-start gap-3 px-3.5 py-2.5 text-start ${current ? 'bg-brand-900/5 dark:bg-white/5' : ''}`}>
                  <span className="muted tabular w-7 shrink-0 pt-0.5 text-sm font-bold">{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block leading-relaxed" dir="ltr" lang="en">{l.en}</span>
                    <span className="muted block text-sm leading-relaxed">{l.ar}</span>
                  </span>
                  {done && <Check size={16} className="mt-1 shrink-0" style={{ color: '#2F7D4F' }} />}
                </button>
              );
            })}
          </div>
        </Section>
      </div>
    </Page>
  );
}
