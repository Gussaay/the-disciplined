// Pure planning for the logging reminders and the missed-task alarm:
// given the day's logs and the clock, which notifications should exist?
// Kept free of React and the notification plugin so it can be tested.
//
// The pattern Easy asked for: a gentle reminder first (channel 'alert',
// shows over other apps), and if the data is still not entered an hour
// later, an alarm (channel 'alarm', rings even on silent). The hook
// rebuilds the whole set whenever a log changes, so the moment something
// is entered, its pending reminder and alarm disappear.
import { PRAYERS, prayerTimes } from './prayer.js';
import { dayKey } from './dates.js';

/** Meal check-in times: if the meal is not in the food log by then, remind. */
export const MEAL_CHECKS = [
  { meal: 'breakfast', label: { en: 'breakfast', ar: 'الفطور' }, hour: 10, minute: 30 },
  { meal: 'lunch', label: { en: 'lunch', ar: 'الغداء' }, hour: 15, minute: 30 },
  { meal: 'dinner', label: { en: 'dinner', ar: 'العشاء' }, hour: 21, minute: 30 },
];

const at = (date, hour, minute) => {
  const d = new Date(date);
  d.setHours(hour, minute, 0, 0);
  return d;
};
const plusMin = (d, min) => new Date(d.getTime() + min * 60000);

/**
 * Logging reminders for today and tomorrow.
 * Prayer: reminder 30 min after the prayer time if it is not logged,
 * alarm 1 hour after the reminder (90 min after the time).
 * Food: reminder at each meal check-in if that meal has no entries,
 * alarm 1 hour later.
 */
export function buildLogReminders({ prayerSettings = {}, prayerLog = {}, foodLog = {}, L, now = new Date() }) {
  const items = [];
  [0, 1].forEach((offset) => {
    const date = new Date(now);
    date.setDate(date.getDate() + offset);
    const key = dayKey(date);
    const times = prayerTimes(prayerSettings, date);
    PRAYERS.forEach((p, i) => {
      if (prayerLog?.[key]?.[p.id]?.s) return; // already entered
      const remindAt = plusMin(times[p.id], 30);
      items.push({
        id: offset * 100 + i * 2,
        channelId: 'alert',
        title: L(`Did you pray ${p.name.en}?`, `هل صلّيت ${p.name.ar}؟`),
        body: L('Tap to enter it in your prayer log.', 'اضغط لإدخالها في سجل الصلاة.'),
        at: remindAt,
      });
      items.push({
        id: offset * 100 + i * 2 + 1,
        channelId: 'alarm',
        title: L(`${p.name.en} is still not entered`, `صلاة ${p.name.ar} لم تُدخل بعد`),
        body: L('An hour has passed — enter it now so the day stays complete.', 'مرّت ساعة — أدخلها الآن ليبقى يومك مكتملاً.'),
        at: plusMin(remindAt, 60),
      });
    });
    const entries = Array.isArray(foodLog?.[key]) ? foodLog[key] : [];
    MEAL_CHECKS.forEach((check, i) => {
      if (entries.some((e) => e.meal === check.meal)) return; // already entered
      const remindAt = at(date, check.hour, check.minute);
      const name = L(check.label.en, check.label.ar);
      items.push({
        id: offset * 100 + 50 + i * 2,
        channelId: 'alert',
        title: L(`What did you have for ${name}?`, `ماذا أكلت في ${name}؟`),
        body: L('Tap to enter it in your food log.', 'اضغط لإدخاله في سجل الطعام.'),
        at: remindAt,
      });
      items.push({
        id: offset * 100 + 50 + i * 2 + 1,
        channelId: 'alarm',
        title: L(`${name} is still not entered`, `${name} لم يُدخل بعد`),
        body: L('An hour has passed — enter it now so the day stays complete.', 'مرّت ساعة — أدخله الآن ليبقى يومك مكتملاً.'),
        at: plusMin(remindAt, 60),
      });
    });
  });
  return items.filter((n) => n.at.getTime() > now.getTime() + 5000);
}

/**
 * The missed-task set for the tasks range: for every timed task with a
 * reminder, an escalation alarm 1 hour after its time if it is still not
 * done; plus one combined alarm at 21:00 for everything due today or
 * earlier and not done (tomorrow 21:00 once today's has passed).
 */
export function buildMissedTaskItems({ tasks = [], L, now = new Date(), today = dayKey(now) }) {
  const items = [];
  tasks
    .filter((t) => !t.done && t.remind && t.due && t.time)
    .forEach((t, i) => {
      items.push({
        id: 100 + i,
        channelId: 'alarm',
        title: L('Still not done?', 'لم تُنجز بعد؟'),
        body: t.title,
        at: plusMin(new Date(`${t.due}T${t.time}:00`), 60),
      });
    });
  const missed = tasks.filter((t) => !t.done && t.due && t.due <= today);
  if (missed.length) {
    let at21 = at(now, 21, 0);
    if (at21.getTime() <= now.getTime() + 5000) at21 = at(new Date(now.getTime() + 86400000), 21, 0);
    const names = missed.slice(0, 3).map((t) => t.title).join(L(', ', '، '));
    items.push({
      id: 900,
      channelId: 'alarm',
      title: L(`${missed.length} missed task${missed.length > 1 ? 's' : ''}`, `${missed.length} مهام فائتة`),
      body: missed.length > 3 ? L(`${names} and ${missed.length - 3} more`, `${names} و${missed.length - 3} أخرى`) : names,
      at: at21,
    });
  }
  return items.filter((n) => n.at.getTime() > now.getTime() + 5000);
}
