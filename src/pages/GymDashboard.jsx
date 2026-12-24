// The training dashboard: detailed tracking over time — total volume
// per week, every muscle group (sets, volume, weekly rhythm, trend),
// and every device (sessions, sets, volume, last used, weekly rhythm).
import { useState } from 'react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { goalById } from '../config';
import { Empty, LineChart, Page, Section, Segmented } from '../components/ui';
import GymTabs from '../components/GymTabs';
import MuscleMap from '../components/MuscleMap';
import { EQUIPMENT, EXERCISES, MUSCLES } from '../data/equipment';
import { targetsOf } from '../data/exerciseGuide';
import { muscleStats, toolProgress, weeklyVolume } from '../lib/gymStats';
import { muscleRecovery, regionRecovery } from '../lib/gymProgress';
import { dayKey, fromKey } from '../lib/dates';

const EMPTY_ARR = [];
const COLOR = goalById('gym').color;
const TOOLS = EQUIPMENT.map((t) => ({ id: t.id, exerciseIds: t.exercises.map((e) => e.id) }));
const RECOVERY_STYLE = {
  recovering: { color: '#DC2626', opacity: 0.95, label: ['Recovering', 'في الاستشفاء'] },
  almost: { color: '#D97706', opacity: 0.8, label: ['Almost ready', 'شبه جاهزة'] },
  ready: { color: '#2F7D4F', opacity: 0.7, label: ['Ready', 'جاهزة'] },
};
const TOOL_BY_ID = Object.fromEntries(EQUIPMENT.map((t) => [t.id, t]));

/** Tiny weekly line (oldest → newest). */
function MiniLine({ values, color = COLOR }) {
  const w = 72, h = 32, pad = 3;
  const max = Math.max(...values, 1);
  const step = values.length > 1 ? (w - pad * 2) / (values.length - 1) : 0;
  const pts = values.map((v, i) => [pad + i * step, h - pad - (v / max) * (h - pad * 2)]);
  return (
    <svg width={w} height={h} dir="ltr" aria-hidden className="shrink-0">
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={values[i] ? 2.2 : 1.4} fill={values[i] ? color : 'rgba(120,120,120,0.4)'} />
      ))}
    </svg>
  );
}

export default function GymDashboard() {
  const { L, pick, date, num } = useLang();
  const [sessions] = useStore('gymSessions', EMPTY_ARR);
  const [weeks, setWeeks] = useState(8);
  const today = dayKey();

  const volume = weeklyVolume(sessions, { weeks, today });
  const muscles = muscleStats(sessions, EXERCISES, { weeks, today });
  const tools = toolProgress(sessions, TOOLS, { weeks, today });
  const recovery = muscleRecovery(sessions, EXERCISES, today);
  const recoveryList = Object.values(recovery).sort((a, b) => a.daysSince - b.daysSince);
  const recoveryFills = {};
  for (const [region, r] of Object.entries(regionRecovery(sessions, targetsOf, today))) {
    const style = RECOVERY_STYLE[r.status];
    if (style) recoveryFills[region] = { color: style.color, opacity: style.opacity };
  }
  const totalVolume = volume.reduce((s, w) => s + w.volume, 0);
  const totalSessions = volume.reduce((s, w) => s + w.sessions, 0);

  return (
    <Page goal="gym" title={L('Training dashboard', 'لوحة متابعة التمرين')} back="/gym">
      <GymTabs />
      {!sessions.length ? (
        <Empty icon="📊" title={L('Nothing to track yet', 'لا شيء لمتابعته بعد')}>
          {L('Finish a workout and this page will follow every muscle and every device over time.', 'أنهِ تمريناً وستتابع هذه الصفحة كل عضلة وكل جهاز عبر الزمن.')}
        </Empty>
      ) : (
        <>
          <Segmented
            value={weeks}
            onChange={setWeeks}
            options={[4, 8, 12].map((w) => ({ value: w, label: L(`${w} weeks`, `${w} أسابيع`) }))}
          />
          <div className="card">
            <div className="mb-3 flex items-baseline justify-between">
              <p className="font-bold">{L('Volume per week (kg)', 'الحجم أسبوعياً (كجم)')}</p>
              <p className="muted tabular text-sm">
                {L(`${num(totalVolume)} kg · ${totalSessions} sessions`, `${num(totalVolume)} كجم · ${totalSessions} حصة`)}
              </p>
            </div>
            <LineChart
              color={COLOR}
              data={volume.map((w) => ({ label: date(fromKey(w.start), { day: 'numeric', month: 'short' }), value: w.volume }))}
              format={(v) => num(v)}
            />
          </div>

          {recoveryList.length > 0 && (
            <Section title={L('Muscle recovery', 'استشفاء العضلات')}>
              <div className="card space-y-2">
                <MuscleMap fills={recoveryFills} className="mx-auto h-44" />
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs">
                  {Object.entries(RECOVERY_STYLE).map(([key, s]) => (
                    <span key={key} className="flex items-center gap-1.5">
                      <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                      {L(s.label[0], s.label[1])}
                      <span className="muted">{key === 'recovering' ? L('(today–1d)', '(اليوم–١)') : key === 'almost' ? L('(2–3d)', '(٢–٣ أيام)') : L('(4d+)', '(٤+ أيام)')}</span>
                    </span>
                  ))}
                </div>
                <div className="divide-y divide-brand-900/5 dark:divide-white/5">
                  {recoveryList.map((r) => (
                    <div key={r.muscle} className="flex items-center justify-between gap-3 py-1.5 text-sm">
                      <span className="min-w-0 truncate font-medium">{MUSCLES[r.muscle] ? pick(MUSCLES[r.muscle]) : r.muscle}</span>
                      <span className="tabular flex shrink-0 items-center gap-2">
                        <span className="muted">
                          {r.daysSince === 0
                            ? L('trained today', 'تدرّبت اليوم')
                            : r.daysSince === 1
                              ? L('yesterday', 'أمس')
                              : L(`${r.daysSince} days ago`, `قبل ${r.daysSince} أيام`)}
                        </span>
                        <span className="font-bold" style={{ color: RECOVERY_STYLE[r.status]?.color }}>
                          {RECOVERY_STYLE[r.status] ? L(RECOVERY_STYLE[r.status].label[0], RECOVERY_STYLE[r.status].label[1]) : ''}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Section>
          )}

          <Section title={L('Muscles', 'العضلات')}>
            <div className="space-y-2">
              {muscles.map((m) => (
                <div key={m.muscle} className="card !p-3">
                  <div className="flex items-center gap-3">
                    <p className="min-w-0 flex-1 truncate font-extrabold">{MUSCLES[m.muscle] ? pick(MUSCLES[m.muscle]) : m.muscle}</p>
                    <span className={`flex items-center gap-1 text-sm font-bold ${m.trend > 0 ? 'text-green-700 dark:text-green-400' : m.trend < 0 ? 'text-red-600 dark:text-red-400' : 'muted'}`}>
                      {m.trend > 0 ? <TrendingUp size={15} /> : m.trend < 0 ? <TrendingDown size={15} /> : null}
                      {m.trend !== 0 && L(`${m.trend > 0 ? '+' : ''}${m.trend} sets`, `${m.trend > 0 ? '+' : ''}${m.trend} مجموعة`)}
                    </span>
                    <MiniLine values={m.weeklySets} />
                  </div>
                  <p className="muted tabular mt-1 text-sm">
                    {L(`${m.sets} sets · ${num(m.volume)} kg · ${m.sessions} sessions`, `${m.sets} مجموعة · ${num(m.volume)} كجم · ${m.sessions} حصة`)}
                  </p>
                </div>
              ))}
              {!muscles.length && <p className="muted px-1 text-sm">{L('No finished sets in this period.', 'لا مجموعات منتهية في هذه الفترة.')}</p>}
            </div>
          </Section>

          <Section title={L('Devices', 'الأجهزة')}>
            <div className="space-y-2">
              {tools.map((t) => {
                const tool = TOOL_BY_ID[t.toolId];
                const cardio = t.volume === 0 && (t.minutes > 0 || t.km > 0);
                return (
                  <div key={t.toolId} className="card !p-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl" aria-hidden>{tool?.icon || '🏋️'}</span>
                      <p className="min-w-0 flex-1 truncate font-extrabold">{tool ? pick(tool.name) : t.toolId}</p>
                      <MiniLine values={t.weeklyVolume} />
                    </div>
                    <p className="muted tabular mt-1 text-sm">
                      {cardio
                        ? L(`${t.sessions} sessions · ${t.minutes} min${t.km ? ` · ${t.km} km` : ''} · last ${t.lastDate}`, `${t.sessions} حصة · ${t.minutes} دقيقة${t.km ? ` · ${t.km} كم` : ''} · آخر مرة ${t.lastDate}`)
                        : L(`${t.sessions} sessions · ${t.sets} sets · ${num(t.volume)} kg · last ${t.lastDate}`, `${t.sessions} حصة · ${t.sets} مجموعة · ${num(t.volume)} كجم · آخر مرة ${t.lastDate}`)}
                    </p>
                  </div>
                );
              })}
              {!tools.length && <p className="muted px-1 text-sm">{L('No device used in this period.', 'لم يُستخدم أي جهاز في هذه الفترة.')}</p>}
            </div>
          </Section>
        </>
      )}
    </Page>
  );
}
