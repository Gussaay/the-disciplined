// The main page, in the same pattern as Easy Pedia's and the child
// health monitor's: a gradient hero card with the greeting, today's
// headline numbers and the commitment ring; a "What would you like to
// do?" grid of section tiles (icon tile, title, live status line);
// then plain link rows for the rest. One tap from here into any
// section — the sections themselves hold the detail.
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3, BookOpen, ChevronRight, Droplets, Dumbbell, Flame, Footprints, Languages, ListChecks,
  Activity, MoonStar, Scale, Settings as SettingsIcon, Sparkles, Users, Watch as WatchIcon,
} from 'lucide-react';
import UpdateBanner from '../components/UpdateBanner';
import QuickAddButton from '../components/QuickAdd';
import Companion from '../components/Companion';
import AgendaToday from '../components/AgendaToday';

import { useAuth } from '../hooks/useAuth';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { goalById } from '../config';
import { Sheet } from '../components/ui';
import ProfileForm from '../components/ProfileForm';
import { commitment } from '../lib/score';
import { dayKey, streak } from '../lib/dates';
import { sessionsThisWeek, trainedOn } from '../lib/gym';
import { dailyTargets, totals } from '../lib/nutrition';
import { PRAYERS, countdown, daySummary, prayerNow, prayerTimes } from '../lib/prayer';
import { needsContact, sortByDue } from '../lib/social';
import { dayProgress, studyStreak } from '../lib/english';

const NONE = {};
const EMPTY = [];

/** The small white-on-gradient ring from the hero (overall %). */
function HeroRing({ value }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value || 0));
  return (
    <span className="relative block h-14 w-14 shrink-0">
      <svg viewBox="0 0 64 64" className="h-14 w-14 -rotate-90" aria-hidden="true">
        <circle cx="32" cy="32" r={r} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="7" />
        <circle cx="32" cy="32" r={r} fill="none" stroke="white" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${c * v} ${c}`} />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-sm font-bold">{Math.round(v * 100)}%</span>
    </span>
  );
}

/** One section tile: coloured icon tile, title, live status, mini bar. */
function SectionTile({ to, color, Icon, title, tagline, bars }) {
  return (
    <Link
      to={to}
      className="group relative rounded-[1.4rem] border border-slate-100 bg-white p-5 text-left shadow-[0_1px_2px_rgba(15,61,62,0.05),0_14px_34px_-18px_rgba(15,61,62,0.30)] transition hover:shadow-lg active:scale-[0.98] dark:border-white/10 dark:bg-white/5"
    >
      <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[1.1rem]" style={{ background: `${color}1F`, color }}>
        <Icon size={24} />
      </div>
      <p className="mt-3 text-base font-extrabold leading-snug">{title}</p>
      <p className="mt-0.5 min-h-[2rem] text-xs leading-snug text-slate-500">{tagline}</p>
      {bars?.map((b) => (
        <div key={b.label} className="mt-2">
          <div className="flex items-baseline justify-between text-[11px] font-semibold text-slate-400">
            <span>{b.label}</span>
            <span className="tabular" style={{ color: b.color }}>{Math.round((b.value || 0) * 100)}%</span>
          </div>
          <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-brand-900/10 dark:bg-white/10">
            <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(b.value || 0) * 100}%`, background: b.color }} />
          </div>
        </div>
      ))}
    </Link>
  );
}

/** A plain white row: icon tile, title, one line, chevron. */
function LinkCard({ to, color, Icon, title, text }) {
  return (
    <Link
      to={to}
      className="flex w-full items-center gap-3 rounded-[1.4rem] border border-slate-100 bg-white p-3.5 shadow-[0_1px_2px_rgba(15,61,62,0.05),0_14px_34px_-18px_rgba(15,61,62,0.30)] transition hover:shadow-md active:scale-[0.99] dark:border-white/10 dark:bg-white/5"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: `${color}1F`, color }}>
        <Icon size={22} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-semibold">{title}</p>
        <p className="truncate text-xs text-slate-500">{text}</p>
      </div>
      <ChevronRight size={20} className="flip-rtl shrink-0 text-slate-300" />
    </Link>
  );
}

export default function Home() {
  const { L, pick, date, hijri, time, num } = useLang();
  const [profile, setProfile] = useStore('profile', NONE);
  const [settings] = useStore('settings', NONE);
  const [gymSessions] = useStore('gymSessions', EMPTY);
  const [foodLog] = useStore('foodLog', NONE);
  const [water] = useStore('water', NONE);
  const [prayerLog] = useStore('prayerLog', NONE);
  const [weightLog] = useStore('weightLog', EMPTY);
  const [tasks] = useStore('tasks', EMPTY);
  const [watch] = useStore('watch', null);
  const [watchLog] = useStore('watchLog', NONE);
  const [prayerSettings] = useStore('prayerSettings', NONE);
  const [contacts] = useStore('contacts', EMPTY);
  const [english] = useStore('english', NONE);
  const [draft, setDraft] = useState(null);
  const { user } = useAuth();
  const name = profile.name || user?.displayName || '';
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  const today = dayKey(now);
  const data = { profile, settings, gymSessions, foodLog, prayerLog, contacts, english };
  const score = commitment(data, today);

  // Days in a row with at least 60% commitment.
  const days = useMemo(
    () => streak((key) => commitment(data, key).overall >= 0.6, today, 400),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [today, gymSessions, foodLog, prayerLog, contacts, english, profile],
  );

  const times = prayerTimes(prayerSettings, now);
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const state = prayerNow(times, now, prayerTimes(prayerSettings, tomorrow).fajr);
  const nextPrayer = state.next && PRAYERS.find((p) => p.id === state.next.id);

  const targets = dailyTargets(profile);
  const eaten = totals(foodLog[today] || EMPTY);
  const prayed = daySummary(prayerLog[today]);
  const due = sortByDue(contacts, today).filter((x) => needsContact(x.info));
  const study = dayProgress(english, english.log, new Date(now.getFullYear(), now.getMonth(), now.getDate()));

  const status = {
    gym: trainedOn(gymSessions, today)
      ? L('Trained today', 'تمرّنت اليوم')
      : L(`${sessionsThisWeek(gymSessions, today)} of ${Number(profile.gymDays) || 3} sessions this week`, `${sessionsThisWeek(gymSessions, today)} من ${Number(profile.gymDays) || 3} حصص هذا الأسبوع`),
    food: eaten.kcal
      ? L(`${num(eaten.kcal)} of ${num(targets.kcal)} kcal · protein ${Math.round(eaten.protein)} g`, `${num(eaten.kcal)} من ${num(targets.kcal)} سعرة · بروتين ${Math.round(eaten.protein)} جم`)
      : L('Nothing logged yet today', 'لم تسجل شيئاً اليوم'),
    prayer: L(`${prayed.prayed} of 5 prayed · ${prayed.mosque} in the mosque`, `${prayed.prayed} من 5 صلوات · ${prayed.mosque} في المسجد`),
    social: !contacts.length
      ? L('Add the people you want to stay close to', 'أضف من تحب أن تبقى على صلة بهم')
      : due.length
        ? L(`${due.length} waiting to hear from you`, `${due.length} بانتظار تواصلك`)
        : L('Everyone is up to date', 'تواصلت مع الجميع'),
    english: L(`${study.done} of ${study.total} tasks · ${studyStreak(english.log, today)} day streak`, `${study.done} من ${study.total} مهام · ${studyStreak(english.log, today)} أيام متتالية`),
    tasks: (() => {
      const open = tasks.filter((t) => !t.done && t.due && t.due <= today).length;
      return open ? L(`${open} of your tasks for today`, `${open} من مهامك لليوم`) : L('Your goals and your own tasks in one list', 'أهدافك ومهامك في قائمة واحدة');
    })(),
  };

  const lastWeight = weightLog.reduce((a, b) => (!a || b.at > a.at ? b : a), null);
  const firstRun = !profile.setup;

  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 pb-28">
      <div className="pt-safe">
        <section className="relative mt-3 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 via-brand-600 to-teal-500 p-4 text-white shadow-lg shadow-brand-700/20">
          <span className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-white/10" />
          <span className="absolute -bottom-12 left-10 h-28 w-28 rounded-full bg-white/10" />
          <div className="relative flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 shadow-md">
              <Flame size={24} className="text-gold-300" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[21px] font-extrabold leading-tight">
                {name ? L(`Peace be upon you, ${name}`, `السلام عليكم، ${name}`) : L('Peace be upon you', 'السلام عليكم')}
              </p>
              <p className="mt-0.5 text-sm leading-snug text-white/80">
                {date(now)} · <span className="text-gold-300">{hijri(now)}</span>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-bold ring-1 ring-white/20">
                  <Flame size={13} className="text-gold-300" /> {days} {L('day streak', 'يوم متتالٍ')}
                </span>
                {nextPrayer && (
                  <Link to="/prayer" className="tabular inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-bold ring-1 ring-white/20">
                    <MoonStar size={13} className="text-gold-300" /> {pick(nextPrayer.name)} {time(state.next.at)} · {L('in', 'بعد')} {countdown(state.msLeft)}
                  </Link>
                )}
              </div>
            </div>
            <Link to="/dashboard" aria-label={L("Today's commitment", 'التزام اليوم')} className="relative shrink-0 text-center">
              <HeroRing value={score.overall} />
              <span className="mt-0.5 block text-[10px] font-bold text-white/75">{L('commitment', 'الالتزام')}</span>
            </Link>
          </div>
        </section>
      </div>

      <div className="space-y-4 pt-4">
        <UpdateBanner />
        <section className="card p-5">
          <div className="flex items-baseline justify-between">
            <p className="eyebrow">{L('Today', 'اليوم')}</p>
            <Link to="/food" className="flex items-center gap-0.5 text-sm font-bold text-brand-700">
              {L('Food', 'الغذاء')} <ChevronRight size={15} className="flip-rtl" />
            </Link>
          </div>
          <div className="mt-2 flex items-start gap-5">
            <div className="shrink-0">
              <p className="tabular text-[42px] font-extrabold leading-none">
                {num(Math.max(0, targets.kcal - eaten.kcal))}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-500">
                {eaten.kcal > targets.kcal
                  ? L(`kcal over · eaten ${num(eaten.kcal)}`, `سعرة زائدة · أكلت ${num(eaten.kcal)}`)
                  : L('kcal left', 'سعرة متبقية')}
              </p>
              <p className="tabular mt-0.5 text-xs text-slate-400">
                {L('Eaten', 'المأكول')} {num(eaten.kcal)} · {L('Goal', 'الهدف')} {num(targets.kcal)}
              </p>
            </div>
            <div className="min-w-0 flex-1 space-y-3 pt-1">
              {[
                { label: L('Protein', 'البروتين'), note: L('for muscle', 'للعَضَل'), value: eaten.protein, target: targets.protein, color: '#5E8C2A' },
                { label: L('Carbs', 'الكربوهيدرات'), note: L('your energy', 'طاقتك'), value: eaten.carbs, target: targets.carbs, color: '#D9A441' },
                { label: L('Fat', 'الدهون'), note: L('balance', 'التوازن'), value: eaten.fat, target: targets.fat, color: '#C96F2E' },
              ].map((m) => (
                <div key={m.label}>
                  <div className="flex items-baseline justify-between gap-2 text-[13px]">
                    <span className="font-bold">
                      <span className="me-1.5 inline-block h-2 w-2 rounded-full align-middle" style={{ background: m.color }} />
                      {m.label} <span className="font-medium text-slate-400">{m.note}</span>
                    </span>
                    <span className="tabular shrink-0 font-semibold text-slate-500">{Math.round(m.value)} / {m.target} {L('g', 'جم')}</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.min(100, m.target ? (m.value / m.target) * 100 : 0)}%`, background: m.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-center dark:border-white/10">
            <Link to="/prayer" className="rounded-xl py-1">
              <p className="tabular text-lg font-extrabold leading-none">{prayed.prayed}<span className="text-slate-400">/5</span></p>
              <p className="mt-1 text-[11px] font-semibold text-slate-500">{L('Prayers', 'الصلوات')}</p>
            </Link>
            <Link to="/watch" className="rounded-xl py-1">
              <p className="tabular text-lg font-extrabold leading-none">{watchLog[today]?.steps != null ? num(watchLog[today].steps) : '—'}</p>
              <p className="mt-1 text-[11px] font-semibold text-slate-500">{L('Steps', 'الخطوات')}</p>
            </Link>
            <Link to="/food" className="rounded-xl py-1">
              <p className="tabular text-lg font-extrabold leading-none">{(water[today] || 0) >= 1000 ? `${num((water[today] || 0) / 1000, 1)} ${L('L', 'لتر')}` : `${num(water[today] || 0)} ${L('ml', 'مل')}`}</p>
              <p className="mt-1 text-[11px] font-semibold text-slate-500">{L('Water', 'الماء')}</p>
            </Link>
          </div>
        </section>
        <AgendaToday now={now} beforeAgenda={<QuickAddButton variant="card" />} />
        <div>
          <h2 className="mb-3 text-xl font-extrabold text-slate-800 dark:text-white">{L('My sections', 'أقسامي')}</h2>
          <div className="grid grid-cols-2 gap-3">
            <SectionTile
              to="/english"
              color={goalById('english').color}
              Icon={Languages}
              title={L('English', 'الإنجليزية')}
              tagline={status.english}
              bars={[{ label: L('Today', 'اليوم'), value: score.english, color: goalById('english').color }]}
            />
            <SectionTile
              to="/tasks"
              color={goalById('tasks').color}
              Icon={ListChecks}
              title={L('Tasks', 'المهام')}
              tagline={status.tasks}
            />
            <SectionTile
              to="/prayer"
              color={goalById('prayer').color}
              Icon={MoonStar}
              title={L('Prayer', 'الصلاة')}
              tagline={status.prayer}
              bars={[{ label: L('Today', 'اليوم'), value: score.prayer, color: goalById('prayer').color }]}
            />
            <SectionTile
              to="/training"
              color={goalById('gym').color}
              Icon={Dumbbell}
              title={L('Food & Training', 'الغذاء والتمرين')}
              tagline={status.gym}
              bars={[
                { label: L('Training', 'التمرين'), value: score.gym, color: goalById('gym').color },
                { label: L('Food', 'الغذاء'), value: score.food, color: goalById('food').color },
              ]}
            />
            <SectionTile
              to="/prayer/quran"
              color={goalById('prayer').color}
              Icon={BookOpen}
              title={L('Quran', 'القرآن')}
              tagline={L('Your khatma, your wird, your place', 'ختمتك ووردك وموضعك')}
            />
            <SectionTile
              to="/social"
              color={goalById('social').color}
              Icon={Users}
              title={L('People', 'الصلة')}
              tagline={status.social}
              bars={[{ label: L('Today', 'اليوم'), value: score.social, color: goalById('social').color }]}
            />
          </div>

        <h2 className="pt-2 text-xl font-extrabold text-slate-800 dark:text-white">{L('More', 'المزيد')}</h2>
        {/* The live work board is the first thing on the page: one full-width entry, not
            one more tile among the goals, so it reads as where the work is seen. */}
        <Link to="/live-work" className="card flex items-center gap-3 p-4" data-testid="live-work-entry">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[0.9rem]" style={{ background: '#0F3D3E1F', color: '#0F3D3E' }}>
            <Activity size={22} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-base font-extrabold leading-snug">{L('The Platform', 'المنصة')}</span>
            <span className="mt-0.5 block text-xs leading-snug text-slate-500">{L('What is running right now, read from the board', 'ما يعمل الآن، مقروءًا من اللوحة')}</span>
          </span>
          <ChevronRight size={18} className="shrink-0 text-slate-400" aria-hidden="true" />
        </Link>
        <Link to="/office" className="card flex items-center justify-between p-5">
          <span className="font-extrabold">🏢 {L('Office — Easy Medical Services', 'مكتب Easy Medical Services')}</span>
          <span className="muted text-sm">{L('Board · Managers · Decisions', 'المجلس · المديرون · القرارات')} ←</span>
        </Link>
        <Companion />
        <div className="space-y-2">
          <LinkCard
            to="/prayer/azkar"
            color={goalById('prayer').color}
            Icon={Sparkles}
            title={L('Azkar & tasbih', 'الأذكار والتسبيح')}
            text={L('Morning, evening, after prayer', 'الصباح والمساء وبعد الصلاة')}
          />
          <LinkCard
            to="/watch"
            color={goalById('watch').color}
            Icon={WatchIcon}
            title={L('My watch', 'ساعتي')}
            text={watch ? (watchLog[today]?.steps != null ? L(`${num(watchLog[today].steps)} steps today`, `${num(watchLog[today].steps)} خطوة اليوم`) : L(`${watch.name || 'Watch'} linked`, `${watch.name || 'الساعة'} مرتبطة`)) : L('Link your watch without its app', 'اربط ساعتك بدون تطبيقها')}
          />
          <LinkCard
            to="/weight"
            color={goalById('weight').color}
            Icon={Scale}
            title={L('Weight & body', 'الوزن والجسم')}
            text={lastWeight ? L(`${num(lastWeight.weight, 1)} kg`, `${num(lastWeight.weight, 1)} كجم`) : L('Read your Bluetooth scale', 'اقرأ ميزانك بالبلوتوث')}
          />
          <LinkCard
            to="/dashboard"
            color="#0F3D3E"
            Icon={BarChart3}
            title={L('Dashboard', 'لوحة المتابعة')}
            text={L('Every goal over the week, month or three months', 'كل الأهداف خلال أسبوع أو شهر أو ثلاثة أشهر')}
          />
          <LinkCard
            to="/settings"
            color="#0F3D3E"
            Icon={SettingsIcon}
            title={L('Settings', 'الإعدادات')}
            text={L('Profile, targets, reminders, account', 'الملف والأهداف والتنبيهات والحساب')}
          />
        </div>


        </div>

      </div>

      <Sheet
        open={firstRun}
        onClose={() => setProfile({ ...profile, ...(draft || {}), setup: true })}
        title={L('Welcome to The Disciplined', 'مرحباً بك في الملتزم')}
        footer={
          <button className="btn-primary w-full" onClick={() => setProfile({ ...profile, ...(draft || {}), setup: true })}>
            {L('Start', 'ابدأ')}
          </button>
        }
      >
        <p className="muted text-sm">
          {L(
            'Five goals, one place: training, food, prayer, the people you love, and English. A few details set your daily targets; you can change them later in Settings.',
            'خمسة أهداف في مكان واحد: التمرين، الغذاء، الصلاة، صلة من تحب، والإنجليزية. بعض البيانات تحدد أهدافك اليومية، ويمكنك تغييرها لاحقاً من الإعدادات.',
          )}
        </p>
        <ProfileForm value={draft || profile} onChange={setDraft} />
      </Sheet>
    </div>
  );
}
