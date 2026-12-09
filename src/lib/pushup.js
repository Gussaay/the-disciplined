// The push-up alarm (the Erly idea, applied to The Disciplined): an alarm
// on the alarm channel that does not stop because you tapped it — it stops
// when the camera has counted your push-ups. This module is the pure logic:
// the elbow-angle maths and rep counting over MoveNet keypoints, the
// notification plan (the alarm, then up to five nags three minutes apart
// until the day is done or skipped), and the due/streak helpers the page
// and the banner share. The camera work lives in pages/PushupAlarm.jsx.
import { dayKey, addDays } from './dates.js';

export const PUSHUP_DEFAULTS = {
  enabled: false,
  time: '05:30',
  reps: 10,
  days: [0, 1, 2, 3, 4, 5, 6], // Date.getDay(): 0 = Sunday
  history: {}, // dayKey -> { reps, done, skipped? }
};

const ALL_DAYS = [0, 1, 2, 3, 4, 5, 6];

/** The angle at `b` between points a-b-c, in degrees (180 = straight). */
export function jointAngle(a, b, c) {
  if (!a || !b || !c) return null;
  const v1x = a.x - b.x;
  const v1y = a.y - b.y;
  const v2x = c.x - b.x;
  const v2y = c.y - b.y;
  const m = Math.hypot(v1x, v1y) * Math.hypot(v2x, v2y);
  if (!m) return null;
  const cos = Math.min(1, Math.max(-1, (v1x * v2x + v1y * v2y) / m));
  return Math.round((Math.acos(cos) * 180) / Math.PI);
}

const KP_INDEX = { left_shoulder: 5, right_shoulder: 6, left_elbow: 7, right_elbow: 8, left_wrist: 9, right_wrist: 10 };

/**
 * The elbow angle of the better-seen arm in a MoveNet pose's keypoints,
 * or null when neither arm is visible well enough to trust.
 */
export function elbowAngle(keypoints) {
  if (!keypoints?.length) return null;
  const get = (name) => keypoints.find((k) => k.name === name) || keypoints[KP_INDEX[name]];
  const side = (p) => {
    const s = get(`${p}_shoulder`);
    const e = get(`${p}_elbow`);
    const w = get(`${p}_wrist`);
    if (!s || !e || !w) return null;
    const score = Math.min(s.score ?? 1, e.score ?? 1, w.score ?? 1);
    const angle = jointAngle(s, e, w);
    return angle == null ? null : { angle, score };
  };
  const best = [side('left'), side('right')]
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)[0];
  return best && best.score >= 0.25 ? best : null;
}

/**
 * Counts push-ups from a stream of elbow angles: a rep is down (elbow at
 * or below `downBelow`) then back up (at or above `upAbove`). Wide
 * thresholds on purpose — a phone propped on the floor is not a lab.
 */
export function createRepCounter({ downBelow = 95, upAbove = 155 } = {}) {
  let state = 'up';
  let count = 0;
  return {
    get count() { return count; },
    get state() { return state; },
    reset() { state = 'up'; count = 0; },
    /** Feed one angle (or null). Returns 'down' | 'rep' | null. */
    update(angle) {
      if (angle == null) return null;
      if (state === 'up' && angle <= downBelow) { state = 'down'; return 'down'; }
      if (state === 'down' && angle >= upAbove) { state = 'up'; count += 1; return 'rep'; }
      return null;
    },
  };
}

/**
 * The notifications for the next week: on each chosen day, the alarm at
 * the set time (alarm channel, extra.kind 'pushup' so a tap opens the
 * challenge) plus up to five nags, three minutes apart. A day already
 * done gets nothing; a day skipped keeps no nags.
 */
export function buildPushupItems({ config, L, now = new Date() }) {
  if (!config?.enabled || !config.time) return [];
  const [h, m] = String(config.time).split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return [];
  const days = config.days?.length ? config.days : ALL_DAYS;
  const history = config.history || {};
  const reps = config.reps || 10;
  const items = [];
  for (let offset = 0; offset < 7; offset += 1) {
    const date = new Date(now);
    date.setDate(date.getDate() + offset);
    if (!days.includes(date.getDay())) continue;
    const entry = history[dayKey(date)];
    if (entry?.done) continue;
    const at = new Date(date);
    at.setHours(h, m, 0, 0);
    const title = L('Push-up alarm', 'منبّه تمارين الضغط');
    items.push({
      id: offset * 20,
      title,
      body: L(
        `This alarm stops after ${reps} push-ups — the camera counts them.`,
        `هذا المنبّه يتوقف بعد ${reps} تمارين ضغط — الكاميرا تعدّها.`,
      ),
      at,
      channelId: 'alarm',
      extra: { kind: 'pushup' },
    });
    if (!entry?.skipped) {
      for (let nag = 1; nag <= 5; nag += 1) {
        items.push({
          id: offset * 20 + nag,
          title,
          body: L('Still ringing — finish your push-ups to stop me.', 'ما زلت أرنّ — أكمل تمارين الضغط لإيقافي.'),
          at: new Date(at.getTime() + nag * 3 * 60000),
          channelId: 'alarm',
          extra: { kind: 'pushup' },
        });
      }
    }
  }
  return items;
}

/** Is the alarm ringing now-ish? Time passed, day chosen, not done, and
 * no more than 90 minutes ago (after that the moment has passed). */
export function pushupDue(config, now = new Date()) {
  const key = dayKey(now);
  if (!config?.enabled || !config.time) return { due: false, key };
  const days = config.days?.length ? config.days : ALL_DAYS;
  if (!days.includes(now.getDay())) return { due: false, key };
  if (config.history?.[key]?.done) return { due: false, key };
  const [h, m] = String(config.time).split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return { due: false, key };
  const at = new Date(now);
  at.setHours(h, m, 0, 0);
  const diff = now.getTime() - at.getTime();
  return { due: diff >= 0 && diff <= 90 * 60000, key };
}

/** Consecutive done days, counting back from today (or yesterday when
 * today is not done yet — the streak is still alive until the day ends). */
export function pushupStreak(history = {}, now = new Date()) {
  let key = dayKey(now);
  if (!history[key]?.done) key = addDays(key, -1);
  let streak = 0;
  while (history[key]?.done) {
    streak += 1;
    key = addDays(key, -1);
  }
  return streak;
}

export function pushupTotals(history = {}) {
  const entries = Object.values(history);
  return {
    days: entries.filter((e) => e?.done).length,
    reps: entries.reduce((sum, e) => sum + (e?.reps || 0), 0),
  };
}
