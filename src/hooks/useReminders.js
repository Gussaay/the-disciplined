// Keeps the phone's reminders in step with the data: prayer times for today
// and tomorrow, and one evening nudge when someone is due a call. Runs when
// the app opens and whenever the settings or the contacts change.
import { useEffect } from 'react';
import { useStore } from './useStore';
import { useLang } from '../i18n';
import { PRAYERS, prayerTimes } from '../lib/prayer';
import { needsContact, sortByDue } from '../lib/social';
import { LOG_RANGE, PUSHUP_RANGE, remindersSupported, setRemindersDiag } from '../lib/notify';
import { buildPushupItems, PUSHUP_DEFAULTS } from '../lib/pushup';
import { buildLogReminders } from '../lib/reminderPlan';

const NONE = {};
const EMPTY = [];

export function buildReminders({ prayerSettings, contacts, settings, L, pick, now = new Date() }) {
  const items = [];
  const remind = settings.reminders || {};
  if (remind.prayer !== false) {
    // A full week ahead: the alarms must survive days when the app is
    // never opened, not just today and tomorrow.
    [0, 1, 2, 3, 4, 5, 6].forEach((offset) => {
      const date = new Date(now);
      date.setDate(date.getDate() + offset);
      const times = prayerTimes(prayerSettings, date);
      PRAYERS.forEach((p, i) => {
        items.push({
          id: offset * 10 + i,
          // The prayer alarm rides the alarm channel (rings even on
          // silent) unless the owner turned the alarm sound off.
          ...(remind.prayerAlarm !== false ? { channelId: 'alarm' } : {}),
          title: L(`Time for ${p.name.en}`, `حان وقت صلاة ${p.name.ar}`),
          body: L('Prayer is better than what you are busy with.', 'حيّ على الصلاة، حيّ على الفلاح.'),
          at: times[p.id],
        });
      });
    });
  }
  if (remind.social !== false) {
    const due = sortByDue(contacts, undefined).filter((x) => needsContact(x.info));
    if (due.length) {
      const at = new Date(now);
      at.setHours(18, 0, 0, 0);
      if (at <= now) at.setDate(at.getDate() + 1);
      const names = due.slice(0, 3).map((x) => x.contact.name).join(L(', ', '، '));
      items.push({
        id: 100,
        title: L('Someone is waiting to hear from you', 'هناك من ينتظر اتصالك'),
        body: due.length > 3 ? L(`${names} and ${due.length - 3} more`, `${names} و${due.length - 3} آخرون`) : names,
        at,
      });
    }
  }
  if (remind.english !== false) {
    const at = new Date(now);
    at.setHours(20, 0, 0, 0);
    if (at <= now) at.setDate(at.getDate() + 1);
    items.push({
      id: 110,
      title: L('English time', 'وقت الإنجليزية'),
      body: L('A few minutes today keep the streak alive.', 'دقائق قليلة اليوم تحافظ على استمرارك.'),
      at,
    });
  }
  return items;
}

export function useReminders() {
  const [settings] = useStore('settings', NONE);
  const [prayerSettings] = useStore('prayerSettings', NONE);
  const [contacts] = useStore('contacts', EMPTY);
  const [prayerLog] = useStore('prayerLog', NONE);
  const [pushupAlarm] = useStore('pushupAlarm', PUSHUP_DEFAULTS);
  const [foodLog] = useStore('foodLog', NONE);
  const { L, pick, lang } = useLang();
  useEffect(() => {
    if (!remindersSupported || settings.reminders?.enabled !== true) return;
    setRemindersDiag(buildReminders({ prayerSettings, contacts, settings, L, pick }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings.reminders, prayerSettings, contacts, lang]);

  // Logging reminders: nudge, then an alarm an hour later, for any prayer
  // or meal not yet entered. Rebuilt whenever a log changes, so entering
  // the data cancels what is still pending for it.
  useEffect(() => {
    if (!remindersSupported || settings.reminders?.enabled !== true || settings.reminders?.logging === false) return;
    setRemindersDiag(buildLogReminders({ prayerSettings, prayerLog, foodLog, L }), LOG_RANGE);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings.reminders, prayerSettings, prayerLog, foodLog, lang]);

  // The push-up alarm has its own switch on its own page (not the master
  // reminders toggle): a week of alarms plus nags, rebuilt whenever the
  // config or the history changes — finishing or skipping today is what
  // cancels today's remaining nags.
  useEffect(() => {
    if (!remindersSupported) return;
    setRemindersDiag(buildPushupItems({ config: pushupAlarm, L }), PUSHUP_RANGE);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pushupAlarm, lang]);
}
