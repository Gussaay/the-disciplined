// Kegel training, guided the way physiotherapy teaches it: slow
// squeezes held and released on a timer, quick flicks, and levels that
// grow the hold from 3 to 10 seconds. The player counts every phase,
// buzzes at each change, and logs the finished session.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Pause, Play, RotateCcw } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Page, Section, useToast } from '../components/ui';
import GymTabs from '../components/GymTabs';
import { KEGEL_LEVELS, kegelPlan, kegelStreak, planSeconds } from '../lib/kegel';
import { dayKey, fromKey } from '../lib/dates';

const NONE = {};
const dayBefore = (key) => {
  const d = fromKey(key);
  d.setDate(d.getDate() - 1);
  return dayKey(d);
};
const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function GymKegel() {
  const { L, pick } = useLang();
  const toast = useToast();
  const [level, setLevel] = useStore('kegelLevel', 0);
  const [log, setLog] = useStore('kegelLog', NONE);
  const plan = useMemo(() => kegelPlan(level), [level]);
  const total = planSeconds(plan);
  const [idx, setIdx] = useState(0);
  const [left, setLeft] = useState(plan[0]?.seconds || 0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const loggedRef = useRef(false);

  // A new level (or a fresh mount) restarts the player.
  useEffect(() => {
    setIdx(0);
    setLeft(plan[0]?.seconds || 0);
    setRunning(false);
    setDone(false);
    loggedRef.current = false;
  }, [plan]);

  useEffect(() => {
    if (!running) return undefined;
    const t = setInterval(() => {
      setLeft((prev) => {
        if (prev > 1) return prev - 1;
        // Phase over: buzz and move on, or finish.
        navigator.vibrate?.(80);
        if (idx + 1 >= plan.length) {
          setRunning(false);
          setDone(true);
          if (!loggedRef.current) {
            loggedRef.current = true;
            const today = dayKey();
            setLog({ ...log, [today]: (log[today] || 0) + 1 });
            toast(L('Session logged. Well done.', 'سُجّلت الجلسة. أحسنت.'));
          }
          return 0;
        }
        setIdx(idx + 1);
        return plan[idx + 1].seconds;
      });
    }, 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, idx, plan]);

  const phase = plan[Math.min(idx, plan.length - 1)];
  const squeezing = phase?.kind.includes('hold');
  const elapsed = plan.slice(0, idx).reduce((s, p) => s + p.seconds, 0) + ((phase?.seconds || 0) - left);
  const today = dayKey();
  const streak = kegelStreak(log, today, dayBefore);
  const totalSessions = Object.values(log).reduce((s, n) => s + (Number(n) || 0), 0);

  return (
    <Page goal="gym" title={L('Kegel training', 'تدريب كيجل')} back="/gym">
      <GymTabs />

      <div className="flex flex-wrap gap-1.5">
        {KEGEL_LEVELS.map((lv, i) => (
          <button key={lv.name.en} className={`chip ${level === i ? 'chip-on' : ''}`} onClick={() => setLevel(i)}>
            {L(`Level ${i + 1}`, `المستوى ${i + 1}`)} · {pick(lv.name)}
          </button>
        ))}
      </div>
      <p className="muted px-1 text-sm">
        {L(
          `Hold ${KEGEL_LEVELS[level].hold}s, rest the same, ${KEGEL_LEVELS[level].slow} times — then ${KEGEL_LEVELS[level].quick} quick flicks. About ${clock(total)} in all. Move up a level when this one feels easy for a week.`,
          `اعصر ${KEGEL_LEVELS[level].hold} ثوانٍ واسترح مثلها، ${KEGEL_LEVELS[level].slow} مرات — ثم ${KEGEL_LEVELS[level].quick} عصرات سريعة. المجموع نحو ${clock(total)}. اصعد مستوى عندما يصير هذا سهلاً لأسبوع.`,
        )}
      </p>

      <div className="card space-y-3 text-center">
        {done ? (
          <>
            <p className="text-5xl" aria-hidden>✅</p>
            <p className="text-xl font-extrabold">{L('Session complete', 'اكتملت الجلسة')}</p>
            <p className="muted text-sm">{L('The usual advice is up to three sessions a day, spread out.', 'النصيحة المعتادة حتى ثلاث جلسات في اليوم، موزعة.')}</p>
          </>
        ) : (
          <>
            <p className={`text-2xl font-extrabold ${squeezing ? 'text-brand-700 dark:text-brand-300' : ''}`}>
              {squeezing ? L('Squeeze & lift…', 'اعصر وارفع…') : L('Relax completely…', 'استرخِ تماماً…')}
            </p>
            <p className="tabular text-6xl font-extrabold leading-none">{left}</p>
            <p className="muted text-sm">
              {phase?.kind.startsWith('quick') ? L('Quick flicks', 'عصرات سريعة') : L('Slow squeezes', 'عصرات بطيئة')}
              {' · '}
              {L(`${Math.min(idx + 1, plan.length)} of ${plan.length}`, `${Math.min(idx + 1, plan.length)} من ${plan.length}`)}
            </p>
            <div className="h-2 overflow-hidden rounded-full bg-brand-900/10 dark:bg-white/10">
              <div className="h-full rounded-full bg-brand-600 transition-all" style={{ width: `${total ? Math.min(100, (elapsed / total) * 100) : 0}%` }} />
            </div>
          </>
        )}
        <div className="flex gap-2">
          <button
            className="btn-soft !min-h-[44px] !px-3"
            aria-label={L('Restart', 'من البداية')}
            onClick={() => { setIdx(0); setLeft(plan[0]?.seconds || 0); setRunning(false); setDone(false); loggedRef.current = false; }}
          >
            <RotateCcw size={18} />
          </button>
          <button
            className="btn-primary flex-1"
            onClick={() => {
              if (done) {
                setIdx(0);
                setLeft(plan[0]?.seconds || 0);
                setDone(false);
                loggedRef.current = false;
                setRunning(true);
              } else {
                setRunning(!running);
              }
            }}
          >
            {running ? <><Pause size={18} /> {L('Pause', 'إيقاف مؤقت')}</> : done ? <><Play size={18} /> {L('Again', 'مرة أخرى')}</> : <><Play size={18} /> {idx > 0 || left < (plan[0]?.seconds || 0) ? L('Resume', 'استئناف') : L('Start', 'ابدأ')}</>}
          </button>
        </div>
      </div>

      <Section title={L('Your training', 'تدريبك')}>
        <div className="grid grid-cols-3 gap-2 text-center">
          {[
            [log[today] || 0, L('Sessions today', 'جلسات اليوم')],
            [streak, L('Day streak', 'أيام متتالية')],
            [totalSessions, L('All sessions', 'كل الجلسات')],
          ].map(([v, label]) => (
            <div key={label} className="card !p-3">
              <p className="tabular text-xl font-extrabold">{v}</p>
              <p className="muted text-xs">{label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title={L('How to do it right', 'كيف تؤديه صحيحاً')}>
        <div className="card space-y-2 text-sm">
          {[
            L('Find the muscle: the one that stops the flow of urine, or lifts as if holding in wind. Squeeze and lift it inward — that is the whole movement.', 'اعرف العضلة: هي التي توقف تدفق البول، أو ترفع كأنك تحبس ريحاً. اعصرها وارفعها للداخل — هذه هي الحركة كلها.'),
            L('Breathe normally throughout. Your belly, thighs and buttocks stay soft — if they are working, the wrong muscles are.', 'تنفس طبيعياً طوال الوقت. البطن والفخذان والأرداف تبقى مرتخية — إن كانت تعمل فالعضلات خاطئة.'),
            L('Empty your bladder first, and never practise by actually stopping your urine stream.', 'فرّغ مثانتك أولاً، ولا تتدرب بإيقاف البول فعلياً.'),
            L('The rest matters as much as the squeeze: let go fully every time, or the muscle tires and the session stops working.', 'الاسترخاء مهم كالعصر: اترك العضلة تماماً كل مرة، وإلا أُجهدت وتوقفت فائدة الجلسة.'),
            L('Progress slowly — a level a week is the standard pace. Stop and seek advice if there is any pain.', 'تقدّم ببطء — مستوى كل أسبوع هو الإيقاع المعتاد. توقف واستشر إن شعرت بأي ألم.'),
          ].map((line) => (
            <p key={line} className="flex items-start gap-2">
              <Check size={16} className="mt-0.5 shrink-0 text-brand-700 dark:text-brand-300" />
              <span>{line}</span>
            </p>
          ))}
          <p className="muted text-xs">{L('Built on standard pelvic-floor physiotherapy guidance.', 'مبني على إرشادات العلاج الطبيعي المعتادة لعضلات قاع الحوض.')}</p>
        </div>
      </Section>
    </Page>
  );
}
