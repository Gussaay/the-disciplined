// Grammarly-style writing check: parse AI issues, score, apply fixes.
export function parseIssues(raw) {
  try {
    const m = String(raw).match(/\[[\s\S]*\]/);
    const arr = JSON.parse(m ? m[0] : raw);
    return arr.filter(i => i && i.original && i.correction)
      .map(i => ({ original: String(i.original), correction: String(i.correction),
        type: ['grammar','clarity','tone'].includes(i.type) ? i.type : 'grammar',
        reason: String(i.reason || '') }));
  } catch { return []; }
}
export function writingScore(text, issues) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (!words) return 0;
  const penalty = issues.reduce((s, i) => s + (i.type === 'grammar' ? 6 : 3), 0);
  return Math.max(0, Math.min(100, Math.round(100 - penalty * 100 / Math.max(words, 50))));
}
export function applyFix(text, issue) {
  const i = text.indexOf(issue.original);
  return i < 0 ? text : text.slice(0, i) + issue.correction + text.slice(i + issue.original.length);
}
export function segments(text, issues) {
  const out = []; let rest = text;
  const sorted = [...issues].sort((a, b) => text.indexOf(a.original) - text.indexOf(b.original));
  for (const issue of sorted) {
    const i = rest.indexOf(issue.original);
    if (i < 0) continue;
    if (i > 0) out.push({ text: rest.slice(0, i) });
    out.push({ text: issue.original, issue });
    rest = rest.slice(i + issue.original.length);
  }
  if (rest) out.push({ text: rest });
  return out;
}
