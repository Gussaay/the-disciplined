// Live office status: GitHub repos + site health, read-only, no keys.
export const OFFICE_APPS = [
  { id: 'pedia', repo: 'Gussaay/eaay-pedia-app', site: 'https://easy-pedia.web.app' },
  { id: 'research', repo: 'Gussaay/easy-medical-research', site: 'https://easy-medical-research.web.app' },
  { id: 'record', repo: 'Gussaay/easy-medical-record', site: 'https://easy-medical-records.web.app' },
  { id: 'training', repo: 'Gussaay/the-disciplined', site: 'https://disciplined.web.app' },
  { id: 'english', repo: 'Gussaay/the-disciplined', site: 'https://disciplined-3e309.web.app' },
];
export function daysAgo(iso, now = Date.now()) {
  if (!iso) return null;
  return Math.max(0, Math.floor((now - new Date(iso).getTime()) / 86400000));
}
export async function fetchOfficeStatus(fetchFn = fetch) {
  const out = {};
  await Promise.all(OFFICE_APPS.map(async (app) => {
    const row = { siteUp: null, lastPush: null, openIssues: null, version: null, notes: null };
    try {
      const r = await fetchFn(`https://api.github.com/repos/${app.repo}`);
      if (r.ok) { const j = await r.json(); row.lastPush = j.pushed_at; row.openIssues = j.open_issues_count; }
    } catch { /* offline */ }
    try {
      const v = await fetchFn(`${app.site}/latest/update.json`);
      if (v.ok) { const j = await v.json(); row.version = j.version || null; row.notes = j.notes || null; }
    } catch { /* no manifest */ }
    try {
      await fetchFn(app.site, { mode: 'no-cors' });
      row.siteUp = true;
    } catch { row.siteUp = false; }
    out[app.id] = row;
  }));
  return out;
}
export function statusBlock(status) {
  if (!status) return '';
  const lines = OFFICE_APPS.map(app => {
    const s = status[app.id] || {};
    const d = daysAgo(s.lastPush);
    return `- ${app.id}: site ${s.siteUp === null ? 'unknown' : s.siteUp ? 'up' : 'DOWN'}, live version ${s.version || 'unknown'}${s.notes ? ` (${s.notes})` : ''}, last code push ${d === null ? 'unknown' : d === 0 ? 'today' : d + ' day(s) ago'}, open issues ${s.openIssues ?? 'unknown'}`;
  });
  return `\nLive status (real data, use it, do not invent beyond it):\n${lines.join('\n')}`;
}
