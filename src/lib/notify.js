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
    }));
  if (notifications.length) await LocalNotifications.schedule({ notifications });
  return notifications.length;
}

export async function clearReminders() {
  return setReminders([]);
}

/** Task reminders live in their own range, so they never replace prayer reminders. */
export const TASK_RANGE = { from: 3000, to: 3999 };
/** Logging reminders (prayer + food entry) live in their own range too. */
export const LOG_RANGE = { from: 4000, to: 4999 };
