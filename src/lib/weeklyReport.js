// Weekly report + level readiness (EnglishCamp-inspired): last 7 days vs
// the 7 before, from the real study log; and whether the current level's
// shadowing lines are passed enough to sit a level final.
export function weeklyReport(log = {}, todayKey) {
  const day = (offset) => {
    const d = new Date(`${todayKey}T12:00:00`);
    d.setDate(d.getDate() - offset);
    return d.toISOString().slice(0, 10);
  };
  const sum = (from, to) => {
    let minutes = 0, activeDays = 0;
    for (let i = from; i <= to; i++) {
      const e = log[day(i)] || {};
      const m = Number(e.minutes) || 0;
      minutes += m;
      if (m > 0 || Object.values(e.done || {}).some(Boolean)) activeDays++;
    }
    return { minutes, activeDays };
  };
  const thisWeek = sum(0, 6);
  const lastWeek = sum(7, 13);
  const delta = lastWeek.minutes ? Math.round(((thisWeek.minutes - lastWeek.minutes) / lastWeek.minutes) * 100) : null;
  return { thisWeek, lastWeek, delta };
}

export function levelReadiness(rows = [], level) {
  const at = rows.filter((r) => r.level === level);
  const total = at.reduce((s, r) => s + r.perf.total, 0);
  const passed = at.reduce((s, r) => s + r.perf.passed, 0);
  const pct = total ? Math.round((passed / total) * 100) : 0;
  return { level, total, passed, pct, ready: total > 0 && pct >= 80, remaining: Math.max(0, Math.ceil(total * 0.8) - passed) };
}
