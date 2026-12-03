// A slim "get the app" bar for the website only. The installed app never
// sees it (isNative), and closing it is remembered in this browser. It
// floats just above the bottom nav (`lifted`); while it is shown the
// page gets extra bottom room so the bar never covers content.
import { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
import { useLang } from '../i18n';
import { isNative } from '../lib/native';
import { APK_LATEST_URL } from '../config';

const OFF_KEY = 'td:apkBannerOff';

export default function ApkBanner({ lifted = true }) {
  const { L } = useLang();
  const [off, setOff] = useState(() => {
    try {
      return localStorage.getItem(OFF_KEY) === '1';
    } catch {
      return false;
    }
  });
  const show = !isNative && !off;

  useEffect(() => {
    if (!show) return undefined;
    const prev = document.body.style.paddingBottom;
    document.body.style.paddingBottom = '64px';
    return () => {
      document.body.style.paddingBottom = prev;
    };
  }, [show]);

  if (!show) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(OFF_KEY, '1');
    } catch { /* storage blocked: it just comes back next visit */ }
    setOff(true);
  };

  return (
    <div
      className="fixed inset-x-0 z-30 border-t border-brand-900/10 bg-white/95 backdrop-blur dark:border-white/10 dark:bg-[#0F1B1A]/95"
      style={{ bottom: lifted ? 'calc(64px + env(safe-area-inset-bottom, 0px))' : 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-2.5">
        <span className="text-2xl" aria-hidden>📱</span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-extrabold leading-tight">{L('The Disciplined', 'الملتزم')}</p>
          <p className="muted truncate text-xs">{L('Get the Android app — reminders, the watch and offline use', 'احصل على تطبيق أندرويد — التذكيرات والساعة والاستخدام دون اتصال')}</p>
        </div>
        <a href={APK_LATEST_URL} target="_blank" rel="noreferrer" className="btn-primary !min-h-[40px] shrink-0 !px-4 text-sm">
          <Download size={16} /> {L('Download', 'تنزيل')}
        </a>
        <button onClick={dismiss} className="muted flex h-9 w-9 shrink-0 items-center justify-center" aria-label={L('Close', 'إغلاق')}>
          <X size={18} />
        </button>
      </div>
    </div>
  );
}
