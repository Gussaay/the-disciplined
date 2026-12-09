// Reminders and alarms on the phone (Android app): prayer times, logging
// nudges and task alarms, scheduled on the device so they arrive with no
// connection and even while the app is closed. The web app has no
// background reminders.
//
// Two channels carry everything:
//  - 'alarm': maximum importance, sound + vibration, and it asks Android
//    to bypass Do Not Disturb — this is what makes a prayer alarm ring
//    even when the phone is on silent (the owner can still veto it in the
//    system notification settings, where the channel also lives).
//  - 'alert': high importance, so the banner shows over other apps, but
//    it respects silent mode — used for gentle first reminders.
// An item opts into a channel with `channelId`; no channelId keeps the
// app's original default channel.
import { isNative } from './native';

export const remindersSupported = isNative;
const RANGE = { from: 1000, to: 1999 };

let channelsReady = false;
async function ensureChannels(LocalNotifications) {
  if (channelsReady) return;
  channelsReady = true;
  try {
    await LocalNotifications.createChannel({
      id: 'alarm',
      name: 'Alarms',
      description: 'Prayer alarms and missed-data alarms — ring even on silent',
      importance: 5,
      visibility: 1,
      vibration: true,
      bypassDnd: true,
    });
    await LocalNotifications.createChannel({
      id: 'alert',
      name: 'Reminders over apps',
      description: 'Reminders shown over other apps',
      importance: 4,
      visibility: 1,
      vibration: true,
    });
  } catch { /* older Android / web: channels are a no-op */ }
}

/**
 * Replaces every reminder in `range` with `items` =
 * [{ id, title, body, at: Date, channelId? }]. Past times are skipped.
 * Returns how many were set, or -1 when refused.
 */
export async function setReminders(items, range = RANGE) {
  if (!isNative) return 0;
  const { LocalNotifications } = await import('@capacitor/local-notifications');
  await ensureChannels(LocalNotifications);
  let permission = await LocalNotifications.checkPermissions();
  if (permission.display !== 'granted') permission = await LocalNotifications.requestPermissions();
  if (permission.display !== 'granted') return -1;
  const pending = await LocalNotifications.getPending();
  const mine = pending.notifications.filter((n) => n.id >= range.from && n.id <= range.to);
  if (mine.length) await LocalNotifications.cancel({ notifications: mine.map((n) => ({ id: n.id })) });
  const now = Date.now();
  const notifications = items
    .filter((n) => n.at.getTime() > now + 5000)
    .slice(0, 60)
    .map((n) => ({
      id: range.from + (n.id % (range.to - range.from + 1)),
      title: n.title,
      body: n.body,
      schedule: { at: n.at, allowWhileIdle: true },
      ...(n.channelId ? { channelId: n.channelId } : {}),
      ...(n.extra ? { extra: n.extra } : {}),
    }));
  if (notifications.length) await LocalNotifications.schedule({ notifications });
  return notifications.length;
}

const DIAG_KEY = 'td:notifyDiag';
const recordDiag = (count) => {
  try { localStorage.setItem(DIAG_KEY, JSON.stringify({ at: Date.now(), count })); } catch { /* private mode */ }
};

/** setReminders + a memory of how the last attempt went, for Settings. */
export async function setRemindersDiag(items, range) {
  try {
    const n = await setReminders(items, range);
    recordDiag(n);
    return n;
  } catch {
    recordDiag(-2);
    return -2;
  }
}

/** The last scheduling outcome: { at, count } — count -1 = permission denied. */
export function lastReminderDiag() {
  try { return JSON.parse(localStorage.getItem(DIAG_KEY) || 'null'); } catch { return null; }
}

/** Is the phone allowing this app to post notifications at all? */
export async function notificationPermission() {
  if (!isNative) return 'web';
  try {
    const { LocalNotifications } = await import('@capacitor/local-notifications');
    const p = await LocalNotifications.checkPermissions();
    return p.display || 'unknown';
  } catch { return 'unknown'; }
}

/**
 * One test alarm on the alarm channel, ~8 seconds from now, so the owner
 * can hear with their own ears whether alarms reach them. Returns false
 * when the notification permission is denied.
 */
export async function sendTestAlarm(L) {
  if (!isNative) return false;
  const { LocalNotifications } = await import('@capacitor/local-notifications');
  await ensureChannels(LocalNotifications);
  let permission = await LocalNotifications.checkPermissions();
  if (permission.display !== 'granted') permission = await LocalNotifications.requestPermissions();
  if (permission.display !== 'granted') return false;
  await LocalNotifications.schedule({
    notifications: [{
      id: 9001,
      title: L('Test alarm', 'منبّه تجريبي'),
      body: L('If you can hear this, your alarms work.', 'إن سمعت هذا، فالمنبّهات تعمل عندك.'),
      channelId: 'alarm',
      schedule: { at: new Date(Date.now() + 8000), allowWhileIdle: true },
    }],
  });
  return true;
}

export async function clearReminders() {
  return setReminders([]);
}

/**
 * Android's exact-alarms permission ('granted' | 'denied' | 'web' |
 * 'unknown'). Without it the system may delay an alarm well past its
 * moment — on Android 12+ it is NOT granted to a new app by default,
 * and no amount of scheduling inside the app can change that; the
 * owner grants it on the system's "Alarms & reminders" page.
 */
export async function exactAlarmStatus() {
  if (!isNative) return 'web';
  try {
    const { LocalNotifications } = await import('@capacitor/local-notifications');
    if (!LocalNotifications.checkExactNotificationSetting) return 'unknown';
    const s = await LocalNotifications.checkExactNotificationSetting();
    return s?.exact_alarm || 'unknown';
  } catch { return 'unknown'; }
}

/** Opens the system's "Alarms & reminders" page for this app, directly. */
export async function openExactAlarmSettings() {
  if (!isNative) return 'web';
  try {
    const { LocalNotifications } = await import('@capacitor/local-notifications');
    if (!LocalNotifications.changeExactNotificationSetting) return 'unknown';
    const s = await LocalNotifications.changeExactNotificationSetting();
    return s?.exact_alarm || 'unknown';
  } catch { return 'unknown'; }
}

/** Task reminders live in their own range, so they never replace prayer reminders. */
export const TASK_RANGE = { from: 3000, to: 3999 };
/** Logging reminders (prayer + food entry) live in their own range too. */
export const LOG_RANGE = { from: 4000, to: 4999 };
/** The push-up alarm and its nags live in their own range too. */
export const PUSHUP_RANGE = { from: 5000, to: 5999 };
/** The focus timer's end-of-session notification, in its own range. */
export const FOCUS_RANGE = { from: 6000, to: 6999 };
