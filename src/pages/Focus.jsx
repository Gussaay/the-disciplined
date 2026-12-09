// Focus with the cat: a Pomodoro timer with a companion (the Cat on
// Chair idea). The cat sits on her chair through the session; finishing
// one earns a gift she brings, and gifts collect on a shelf. The running
// session is stored with a wall-clock end (lib/focus.js), so leaving the
// page — or the app — never loses the countdown, and a notification
// marks the end while the phone is in a pocket.
import { useEffect, useRef, useState } from 'react';
import {
  Bell, BookOpen, Coffee, Cookie, Crown, Fish, Flower2, Gem, Gift, Heart, Milk, Moon,
  Pause, Play, SkipForward, Square, Star, Trophy, Flame,
} from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Page, Ring, Section, Segmented } from '../components/ui';
import FocusCat from '../components/FocusCat';
import {
  FOCUS_DEFAULTS, FOCUS_TAGS, GIFTS, focusStats, formatClock, giftById, phaseLeft, pickGift, remainingMs,
} from '../lib/focus';
import { FOCUS_RANGE, setReminders } from '../lib/notify';
import { dayKey } from '../lib/dates';

const GIFT_ICONS = { Fish, Milk, Cookie, Bell, Flower2, Heart, Star, Coffee, BookOpen, Moon, Crown, Gem, Trophy };
const RARITY = {
  common: { en: 'Common', ar: 'عادية', cls: 'bg-slate-100 text-slate-600' },
  rare: { en: 'Rare', ar: 'نادرة', cls: 'bg-violet-100 text-violet-700' },
  legendary: { en: 'Legendary', ar: 'أسطورية', cls: 'bg-amber-100 text-amber-700' },
};

function chime(freq = 880) {
  try {
    const ctx = chime.ctx || (chime.ctx = new (window.AudioContext || window.webkitAudioContext)());
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = freq;
    o.connect(g);
    g.connect(ctx.destination);
    g.gain.setValueAtTime(0.12, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    o.start();
    o.stop(ctx.currentTime + 0.35);
  } catch { /* silent device: the screen still shows it */ }
}

export default function Focus() {
  const { L, pick } = useLang();
  const [cfg, setCfg] = useStore('focus', FOCUS_DEFAULTS);
  const [tag, setTag] = useState('study');
  const [now, setNow] = useState(() => Date.now());
  const settledRef = useRef(0);
  const active = cfg.active;
  const stats = focusStats(cfg.history || []);
  const gift = giftById(cfg.pendingGift);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, []);

  const syncNotif = (a) => {
    if (!a || a.paused) {
      setReminders([], FOCUS_RANGE);
      return;
    }
    setReminders([{
      id: 1,
      title: a.phase === 'focus' ? L('Focus complete', 'انتهت جلسة التركيز') : L('Break over', 'انتهت الاستراحة'),
      body: a.phase === 'focus'
        ? L('The cat has brought you a gift.', 'القطة جلبت لك هدية.')
        : L('Back to the chair — ready for another session?', 'عدنا إلى الكرسي — جاهز لجلسة أخرى؟'),
      at: new Date(a.endAt),
      channelId: 'alert',
    }], FOCUS_RANGE);
  };

  // Settle a phase whose time ran out — exactly once per endAt.
  useEffect(() => {
    if (!active || active.paused || remainingMs(active, now) > 0) return;
    if (settledRef.current === active.endAt) return;
    settledRef.current = active.endAt;
    if (active.phase === 'focus') {
      const minutes = Math.round((active.totalSec || 0) / 60);
      const brought = pickGift();
      chime(880);
      setTimeout(() => chime(1174), 160);
      setCfg((cur) => {
        const next = (cur.breakMin ?? 5) > 0
          ? { phase: 'break', endAt: Date.now() + (cur.breakMin ?? 5) * 60000, totalSec: (cur.breakMin ?? 5) * 60, tag: active.tag, paused: false }
          : null;
        syncNotif(next);
        return {
          ...cur,
          history: [...(cur.history || []), { key: dayKey(), minutes, tag: active.tag, at: Date.now() }],
          pendingGift: brought.id,
          active: next,
        };
      });
    } else {
      chime(659);
      syncNotif(null);
      setCfg((cur) => ({ ...cur, active: null }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now, active]);

  const start = () => {
    const totalSec = (cfg.focusMin || 25) * 60;
    const a = { phase: 'focus', endAt: Date.now() + totalSec * 1000, totalSec, tag, paused: false };
    settledRef.current = 0;
    setCfg((cur) => ({ ...cur, active: a }));
    syncNotif(a);
  };
  const pause = () => {
    const a = { ...active, paused: true, remainingMs: remainingMs(active) };
    setCfg((cur) => ({ ...cur, active: a }));
    syncNotif(a);
  };
  const resume = () => {
    const a = { ...active, paused: false, endAt: Date.now() + (active.remainingMs || 0) };
    settledRef.current = 0;
    setCfg((cur) => ({ ...cur, active: a }));
    syncNotif(a);
  };
  const stop = () => {
    settledRef.current = 0;
    setCfg((cur) => ({ ...cur, active: null }));
    syncNotif(null);
  };
  const collect = () => {
    if (!gift) return;
    setCfg((cur) => ({
      ...cur,
      gifts: { ...(cur.gifts || {}), [gift.id]: (cur.gifts?.[gift.id] || 0) + 1 },
      pendingGift: null,
    }));
  };

  const mood = gift ? 'happy' : !active ? 'idle' : active.phase === 'break' ? 'sleep' : 'focus';
  const caption = gift
    ? L('I brought you something!', 'جلبت لك شيئاً!')
    : !active
      ? L('Pick a session and sit with me.', 'اختر جلسة واجلس معي.')
      : active.paused
        ? L('Waiting… even the clock is holding its breath.', 'أنتظر… حتى الساعة تحبس أنفاسها.')
        : active.phase === 'break'
          ? L('My turn to nap. Stretch a little.', 'دوري في النوم. تمدّد قليلاً.')
          : L("Purring… keep going, I'm watching the clock.", 'أخرخر… كمّل، أنا أراقب الساعة.');
  const tagLabel = (t) => pick(FOCUS_TAGS.find((x) => x.id === t) || FOCUS_TAGS[0]);

  return (
    <Page
      title={L('Focus', 'التركيز')}
      subtitle={L('Pomodoro sessions with the cat — finish one, earn a gift', 'جلسات بومودورو مع القطة — أنهِ جلسة واكسب هدية')}
      back="/tasks"
      goal="tasks"
    >
      <div className="space-y-4">
        <div className="card flex flex-col items-center p-4">
          <FocusCat mood={mood} className="h-44 w-auto" />
          <p className="mt-1 text-sm font-medium text-slate-500">{caption}</p>
          <div className="mt-3">
            <Ring value={active ? phaseLeft(active, now) : 1} size={188} stroke={11} color={active?.phase === 'break' ? '#7C8DA6' : '#1D6059'}>
              <span className="text-4xl font-bold tabular-nums">
                {active ? formatClock(remainingMs(active, now)) : formatClock((cfg.focusMin || 25) * 60000)}
              </span>
              <span className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                {!active
                  ? L('Ready', 'جاهز')
                  : active.phase === 'break'
                    ? L('Break', 'استراحة')
                    : `${L('Focusing', 'تركيز')} · ${tagLabel(active.tag)}`}
              </span>
            </Ring>
          </div>

          {!active ? (
            <div className="mt-4 w-full space-y-4">
              <div>
                <p className="mb-2 text-sm font-medium">{L('Session length', 'طول الجلسة')}</p>
                <Segmented
                  value={String(cfg.focusMin || 25)}
                  onChange={(v) => setCfg((cur) => ({ ...cur, focusMin: Number(v) }))}
                  options={[15, 25, 50, 90].map((n) => ({ value: String(n), label: `${n} ${L('min', 'د')}` }))}
                />
              </div>
              <div>
                <p className="mb-2 text-sm font-medium">{L('Then a break of', 'ثم استراحة')}</p>
                <Segmented
                  value={String(cfg.breakMin ?? 5)}
                  onChange={(v) => setCfg((cur) => ({ ...cur, breakMin: Number(v) }))}
                  options={[0, 5, 10].map((n) => ({ value: String(n), label: n === 0 ? L('None', 'بدون') : `${n} ${L('min', 'د')}` }))}
                />
              </div>
              <div>
                <p className="mb-2 text-sm font-medium">{L('What are we focusing on?', 'على ماذا نركّز؟')}</p>
                <div className="flex flex-wrap gap-1.5">
                  {FOCUS_TAGS.map((t) => (
                    <button key={t.id} type="button" onClick={() => setTag(t.id)} className={`chip ${tag === t.id ? 'chip-on' : ''}`}>
                      {pick(t)}
                    </button>
                  ))}
                </div>
              </div>
              <button type="button" className="btn-primary w-full" onClick={start}>
                <Play size={18} /> {L('Start the session', 'ابدأ الجلسة')}
              </button>
            </div>
          ) : (
            <div className="mt-4 flex w-full gap-2">
              {active.phase === 'break' ? (
                <button type="button" className="btn-primary flex-1" onClick={stop}>
                  <SkipForward size={17} /> {L('Skip the break', 'تخطَّ الاستراحة')}
                </button>
              ) : active.paused ? (
                <button type="button" className="btn-primary flex-1" onClick={resume}>
                  <Play size={17} /> {L('Resume', 'استئناف')}
                </button>
              ) : (
                <button type="button" className="btn-primary flex-1" onClick={pause}>
                  <Pause size={17} /> {L('Pause', 'إيقاف مؤقت')}
                </button>
              )}
              <button type="button" className="btn-soft flex-1" onClick={stop}>
                <Square size={16} /> {L('End', 'إنهاء')}
              </button>
            </div>
          )}
          {active && (
            <p className="mt-2 text-center text-xs text-slate-400">
              {L('Ending early keeps the minutes out of your record — the cat only rewards finished sessions.', 'الإنهاء المبكر لا يُحتسب في سجلك — القطة تكافئ الجلسات المكتملة فقط.')}
            </p>
          )}
        </div>

        {gift && (
          <div className="card flex items-center gap-4 border-amber-200 bg-amber-50 p-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-amber-500 shadow-sm">
              {(() => { const Icon = GIFT_ICONS[gift.icon] || Gift; return <Icon size={30} />; })()}
            </span>
            <div className="flex-1">
              <p className="font-bold">{L('The cat brought you', 'القطة جلبت لك')}: {pick(gift)}</p>
              <span className={`chip mt-1 ${RARITY[gift.rarity].cls}`}>{pick(RARITY[gift.rarity])}</span>
            </div>
            <button type="button" className="btn-primary !px-4" onClick={collect}>
              <Gift size={17} /> {L('Collect', 'استلم')}
            </button>
          </div>
        )}

        <Section title={L("The cat's shelf", 'رفّ القطة')}>
          <div className="card grid grid-cols-4 gap-2 p-3">
            {GIFTS.map((g) => {
              const Icon = GIFT_ICONS[g.icon] || Gift;
              const n = cfg.gifts?.[g.id] || 0;
              return (
                <div key={g.id} className={`flex flex-col items-center gap-1 rounded-xl p-2 text-center ${n ? '' : 'opacity-35'}`}>
                  <Icon size={22} className={g.rarity === 'legendary' ? 'text-amber-500' : g.rarity === 'rare' ? 'text-violet-500' : 'text-slate-500'} />
                  <span className="text-[11px] font-medium leading-tight">{pick(g)}</span>
                  <span className="text-[11px] font-bold text-slate-400">×{n}</span>
                </div>
              );
            })}
          </div>
        </Section>

        <Section title={L('Your focus', 'تركيزك')}>
          <div className="card grid grid-cols-4 gap-2 p-4 text-center">
            <div>
              <p className="text-xl font-bold">{stats.todayMin}</p>
              <p className="text-[11px] text-slate-400">{L('min today', 'دقيقة اليوم')}</p>
            </div>
            <div>
              <p className="text-xl font-bold">{stats.todaySessions}</p>
              <p className="text-[11px] text-slate-400">{L('sessions today', 'جلسات اليوم')}</p>
            </div>
            <div>
              <p className="text-xl font-bold">{stats.weekMin}</p>
              <p className="text-[11px] text-slate-400">{L('min this week', 'دقيقة هذا الأسبوع')}</p>
            </div>
            <div>
              <p className="flex items-center justify-center gap-1 text-xl font-bold">
                <Flame size={17} className="text-orange-500" /> {stats.streak}
              </p>
              <p className="text-[11px] text-slate-400">{L('day streak', 'أيام متتالية')}</p>
            </div>
          </div>
        </Section>
      </div>
    </Page>
  );
}
