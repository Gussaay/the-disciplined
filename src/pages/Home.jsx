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
  MoonStar, Scale, Settings as SettingsIcon, Sparkles, Users, Watch as WatchIcon,
} from 'lucide-react';
import UpdateBanner from '../components/UpdateBanner';
import QuickAddButton from '../components/QuickAdd';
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
      className="group relative rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-sm transition hover:shadow-lg active:scale-[0.98] dark:border-white/10 dark:bg-white/5"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: `${color}1F`, color }}>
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
      className="flex w-full items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-sm transition hover:shadow-md active:scale-[0.99] dark:border-white/10 dark:bg-white/5"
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

  const vitals = [
    { to: '/watch', Icon: Footprints, value: watchLog[today]?.steps != null ? num(watchLog[today].steps) : '—', label: L('Steps', 'خطوات') },
    { to: '/food', Icon: Flame, value: num(Math.round(eaten.kcal)), label: L(`of ${num(targets.kcal)} kcal`, `من ${num(targets.kcal)} سعرة`) },
    { to: '/food', Icon: Droplets, value: (water[today] || 0) >= 1000 ? `${num((water[today] || 0) / 1000, 1)} ${L('L', 'لتر')}` : `${num(water[today] || 0)} ${L('ml', 'مل')}`, label: L('Water', 'الماء') },
    { to: '/weight', Icon: Scale, value: lastWeight ? num(lastWeight.weight, 1) : '—', label: L('kg · weight', 'كجم · الوزن') },
  ];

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
              <p className="truncate text-base font-extrabold leading-tight">
                {name ? L(`Peace be upon you, ${name}`, `السلام عليكم، ${name}`) : L('Peace be upon you', 'السلام عليكم')}
              </p>
              <p className="text-sm leading-snug text-white/80">
                {date(now)} · <span className="text-gold-300">{hijri(now)}</span>
              </p>
              <p className="tabular-nums mt-0.5 text-xs text-white/90">
                <b>{days}</b> {L('day streak', 'يوم متتالٍ')}
                {nextPrayer && (
                  <>
                    {' · '}{L('next', 'التالي')} <b>{pick(nextPrayer.name)}</b> {time(state.next.at)} ({L('in', 'بعد')} {countdown(state.msLeft)})
                  </>
                )}
              </p>
            </div>
            <Link to="/dashboard" aria-label={L("Today's commitment", 'التزام اليوم')} className="relative shrink-0">
              <HeroRing value={score.overall} />
            </Link>
          </div>
        </section>
      </div>

      <div className="space-y-3 pt-3">
        <UpdateBanner />
        <QuickAddButton variant="card" />

        <div className="grid grid-cols-4 gap-2">
          {vitals.map(({ to, Icon, value, label }) => (
            <Link key={label} to={to} className="flex flex-col items-center gap-0.5 rounded-2xl border border-slate-100 bg-white px-1 py-2.5 text-center shadow-sm dark:border-white/10 dark:bg-white/5">
              <Icon size={17} className="text-brand-600" />
              <span className="tabular max-w-full truncate text-sm font-extrabold">{value}</span>
              <span className="max-w-full truncate text-[11px] text-slate-500">{label}</span>
            </Link>
          ))}
        </div>

        <div>
          <h2 className="mb-2 text-lg font-extrabold text-slate-800 dark:text-white">{L('What would you like to do?', 'ماذا تريد أن تفعل؟')}</h2>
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
        </div>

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
