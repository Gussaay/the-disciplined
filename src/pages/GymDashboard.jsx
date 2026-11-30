// The training dashboard: detailed tracking over time — total volume
// per week, every muscle group (sets, volume, weekly rhythm, trend),
// and every device (sessions, sets, volume, last used, weekly rhythm).
import { useState } from 'react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { goalById } from '../config';
import { Bars, Empty, Page, Section, Segmented } from '../components/ui';
import GymTabs from '../components/GymTabs';
import { EQUIPMENT, EXERCISES, MUSCLES } from '../data/equipment';
import { muscleStats, toolProgress, weeklyVolume } from '../lib/gymStats';
import { dayKey, fromKey } from '../lib/dates';

const EMPTY_ARR = [];
const COLOR = goalById('gym').color;
const TOOLS = EQUIPMENT.map((t) => ({ id: t.id, exerciseIds: t.exercises.map((e) => e[0]) }));
const TOOL_BY_ID = Object.fromEntries(EQUIPMENT.map((t) => [t.id, t]));

/** Tiny weekly bars (oldest → newest) drawn from plain divs. */
function MiniBars({ values, color = COLOR }) {
  const max = Math.max(...values, 1);
  return (
    <div className="flex h-8 items-end gap-[3px]" dir="ltr" aria-hidden>
      {values.map((v, i) => (
        <div key={i} className="w-2 rounded-sm" style={{ height: `${Math.max(8, (v / max) * 100)}%`, background: v ? color : 'rgba(120,120,120,0.25)' }} />
      ))}
    </div>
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
            <Bars
              color={COLOR}
              data={volume.map((w) => ({ label: date(fromKey(w.start), { day: 'numeric', month: 'short' }), value: w.volume }))}
              format={(v) => num(v)}
            />
          </div>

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
                    <MiniBars values={m.weeklySets} />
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
                      <MiniBars values={t.weeklyVolume} />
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
