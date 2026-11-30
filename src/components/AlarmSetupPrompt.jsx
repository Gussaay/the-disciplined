// A one-time question, asked when reminders are on but Android has not
// yet granted exact alarms: without that one system permission the
// phone may delay alarms past their moment, and nothing inside the app
// can fix it. The button opens the exact system page — no hunting
// through Settings. Shown once; "Later" or a grant silences it.
import { useEffect, useState } from 'react';
import { AlarmClock } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Sheet } from './ui';
import { exactAlarmStatus, openExactAlarmSettings, remindersSupported } from '../lib/notify';

const NONE = {};
const FLAG = 'td:alarmSetupV1';

export default function AlarmSetupPrompt() {
  const { L } = useLang();
  const [settings] = useStore('settings', NONE);
  const [open, setOpen] = useState(false);
  const enabled = settings.reminders?.enabled === true;

  useEffect(() => {
    if (!remindersSupported || !enabled) return undefined;
    let seen = null;
    try { seen = localStorage.getItem(FLAG); } catch { /* private mode */ }
    if (seen) return undefined;
    let dead = false;
    exactAlarmStatus()
      .then((s) => {
        if (dead) return;
        if (s === 'granted') {
          try { localStorage.setItem(FLAG, 'ok'); } catch { /* ignore */ }
        } else if (s === 'denied') {
          setOpen(true);
        }
      })
      .catch(() => {});
    return () => { dead = true; };
  }, [enabled]);

  if (!open) return null;

  const dismiss = () => {
    try { localStorage.setItem(FLAG, 'later'); } catch { /* ignore */ }
    setOpen(false);
  };
  const go = async () => {
    const s = await openExactAlarmSettings();
    try { localStorage.setItem(FLAG, s === 'granted' ? 'ok' : 'later'); } catch { /* ignore */ }
    setOpen(false);
  };

  return (
    <Sheet open onClose={dismiss} title={L('So your alarms ring on time', 'لكي ترنّ منبّهاتك في وقتها')}>
      <div className="space-y-3">
        <p className="flex items-start gap-2 text-sm">
          <AlarmClock size={20} className="mt-0.5 shrink-0" />
          <span>
            {L(
              'Your reminders are on, but Android has not allowed this app to set exact alarms yet — so the phone may delay a prayer alarm or a reminder past its moment. One tap fixes it: allow "Alarms & reminders" for The Disciplined on the page that opens.',
              'تذكيراتك مفعّلة، لكن أندرويد لم يسمح بعد لهذا التطبيق بضبط منبّهات دقيقة — فقد يؤخّر الهاتف منبّه صلاة أو تذكيراً عن وقته. نقرة واحدة تصلح ذلك: اسمح بـ«المنبّهات والتذكيرات» لتطبيق الملتزم في الصفحة التي ستُفتح.',
            )}
          </span>
        </p>
        <button className="btn-primary w-full" onClick={go}>
          {L('Open the setting now', 'افتح الإعداد الآن')}
        </button>
        <button className="btn-ghost w-full" onClick={dismiss}>
          {L('Later', 'لاحقاً')}
        </button>
        <p className="muted text-center text-xs">
          {L('You can also find it any time in Settings → Reminders.', 'تجده أيضاً في أي وقت من الإعدادات ← التذكيرات.')}
        </p>
      </div>
    </Sheet>
  );
}
