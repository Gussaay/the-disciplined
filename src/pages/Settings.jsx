import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check, Database, Download, ExternalLink, Eye, EyeOff, KeyRound, Lock, LogIn, LogOut, Pencil, RefreshCw, Trash2, Upload } from 'lucide-react';
import { biometricAvailable, forgetLogin, hasSavedLogin, verify } from '../lib/biometric';
import UpdateBanner, { ApkInstall, useUpdates } from '../components/UpdateBanner';
import { checkForUpdates } from '../lib/liveUpdate';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { useTheme } from '../hooks/useTheme';
import { authMessage, hasPassword, linkGoogle, linkPassword, logout, resendVerification, useAuth } from '../hooks/useAuth';
import { APK_LATEST_URL, APP_VERSION, BUILD_VERSION, GOALS } from '../config';
import { Field, NumberInput, Page, Section, Segmented, useToast } from '../components/ui';
import ProfileForm from '../components/ProfileForm';
import { dailyTargets } from '../lib/nutrition';
import { exportAll, importAll } from '../lib/store';
import { downloadText, isNative, openUrl } from '../lib/native';
import { askAI } from '../lib/ai';
import { clearReminders, exactAlarmStatus, lastReminderDiag, notificationPermission, openExactAlarmSettings, remindersSupported, sendTestAlarm } from '../lib/notify';
import { dayKey } from '../lib/dates';

const NONE = {};

function Toggle({ label, hint, checked, onChange }) {
  return (
    <label className="flex min-h-[44px] cursor-pointer items-center gap-3">
      <span className="min-w-0 flex-1">
        <span className="block font-medium">{label}</span>
        {hint && <span className="muted block text-xs">{hint}</span>}
      </span>
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="relative h-7 w-12 shrink-0 rounded-full bg-slate-300 transition peer-checked:bg-brand-600 peer-focus-visible:ring-2 peer-focus-visible:ring-gold-400 dark:bg-white/20 after:absolute after:start-1 after:top-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all peer-checked:after:start-6" />
    </label>
  );
}

function Account() {
  const { L } = useLang();
  const toast = useToast();
  const navigate = useNavigate();
  const { user, cloudEnabled } = useAuth();
  const [busy, setBusy] = useState(false);
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [pwError, setPwError] = useState('');
  const [pwBusy, setPwBusy] = useState(false);
  const [pwLinked, setPwLinked] = useState(false);
  const [googleLinked, setGoogleLinked] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [googleError, setGoogleError] = useState('');

  if (!cloudEnabled) {
    return (
      <p className="text-sm">
        {L(
          'Your data is kept on this device only. Use the backup file below to move it to another phone.',
          'بياناتك محفوظة على هذا الجهاز فقط. استخدم ملف النسخة الاحتياطية بالأسفل لنقلها إلى هاتف آخر.',
        )}
      </p>
    );
  }

  if (user) {
    const google = googleLinked || user.providerData?.some((p) => p.providerId === 'google.com');
    const password = pwLinked || hasPassword(user);

    const addGoogle = async () => {
      setGoogleError('');
      setGoogleBusy(true);
      try {
        await linkGoogle();
        setGoogleLinked(true);
        toast(L('Google linked — you can now sign in with Google too', 'رُبط حساب Google — يمكنك الآن تسجيل الدخول بـ Google أيضاً'));
      } catch (e) {
        setGoogleError(authMessage(e, L));
      } finally {
        setGoogleBusy(false);
      }
    };

    const addPassword = async () => {
      setPwError('');
      if (newPw.length < 6) {
        setPwError(L('Use at least 6 characters for the password', 'استخدم 6 أحرف على الأقل لكلمة المرور'));
        return;
      }
      if (newPw !== confirmPw) {
        setPwError(L('The two passwords are different', 'كلمتا المرور مختلفتان'));
        return;
      }
      setPwBusy(true);
      try {
        await linkPassword(newPw);
        setPwLinked(true);
        setNewPw('');
        setConfirmPw('');
        toast(L('Password added — you can now sign in with email and password too', 'أُضيفت كلمة المرور — يمكنك الآن تسجيل الدخول بالبريد وكلمة المرور أيضاً'));
      } catch (e) {
        setPwError(authMessage(e, L));
      } finally {
        setPwBusy(false);
      }
    };

    return (
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-700 text-lg font-extrabold text-white">
            {(user.displayName || user.email || '?').trim().charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0">
            {user.displayName && <p className="truncate font-bold">{user.displayName}</p>}
            <p className="muted truncate text-sm" dir="ltr" style={{ textAlign: 'start' }}>{user.email}</p>
          </div>
        </div>
        <p className="text-sm">{L('Everything you record is backed up and follows you to your other devices.', 'كل ما تسجله يُحفظ احتياطياً وينتقل معك إلى أجهزتك الأخرى.')}</p>
        <div className="space-y-2 rounded-2xl border border-brand-900/10 p-3 dark:border-white/10">
          <p className="text-sm font-bold">{L('Sign-in methods', 'طرق تسجيل الدخول')}</p>
          <div className="flex items-center justify-between text-sm">
            <span>Google</span>
            {google ? (
              <span className="flex items-center gap-1 font-bold text-emerald-600"><Check size={15} /> {L('On', 'مفعّلة')}</span>
            ) : (
              <span className="muted">{L('Off', 'غير مفعّلة')}</span>
            )}
          </div>
          {!google && (
            <>
              <button className="btn-soft w-full" disabled={googleBusy} onClick={addGoogle}>
                {googleBusy ? L('Please wait…', 'لحظة من فضلك…') : L('Link Google', 'اربط حساب Google')}
              </button>
              {googleError && <p className="text-sm text-red-600" role="alert">{googleError}</p>}
            </>
          )}
          <div className="flex items-center justify-between text-sm">
            <span>{L('Password', 'كلمة المرور')}</span>
            {password ? (
              <span className="flex items-center gap-1 font-bold text-emerald-600"><Check size={15} /> {L('On', 'مفعّلة')}</span>
            ) : (
              <span className="muted">{L('Off', 'غير مفعّلة')}</span>
            )}
          </div>
          {!password && (
            <div className="space-y-2 border-t border-brand-900/10 pt-3 dark:border-white/10">
              <p className="muted text-sm">
                {L('Add a password to this account and you can sign in with email and password as well as Google.', 'أضف كلمة مرور إلى هذا الحساب لتسجّل الدخول بالبريد وكلمة المرور إلى جانب Google.')}
              </p>
              <Field label={L('New password', 'كلمة مرور جديدة')} hint={L('At least 6 characters', '6 أحرف على الأقل')}>
                <input className="input" dir="ltr" type="password" autoComplete="new-password" value={newPw} onChange={(e) => setNewPw(e.target.value)} />
              </Field>
              <Field label={L('Password again', 'أعد كتابة كلمة المرور')}>
                <input className="input" dir="ltr" type="password" autoComplete="new-password" value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} />
              </Field>
              {pwError && <p className="text-sm text-red-600" role="alert">{pwError}</p>}
              <button className="btn-primary w-full" disabled={pwBusy} onClick={addPassword}>
                <KeyRound size={18} /> {pwBusy ? L('Please wait…', 'لحظة من فضلك…') : L('Add password', 'أضف كلمة المرور')}
              </button>
            </div>
          )}
        </div>
        {password && !user.emailVerified && (
          <button
            className="btn-ghost w-full text-sm"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              try {
                await resendVerification();
                toast(L('Verification email sent', 'أُرسلت رسالة التحقق'));
              } catch (e) {
                toast(authMessage(e, L), 'error');
              } finally {
                setBusy(false);
              }
            }}
          >
            {L('Email not verified yet. Send the link again', 'البريد غير مؤكد بعد. أرسل الرابط مجدداً')}
          </button>
        )}
        <button className="btn-soft w-full" onClick={() => navigate('/admin/content')}>
          <Database size={18} /> {L('Content admin', 'إدارة المحتوى')}
        </button>
        <button className="btn-soft w-full" onClick={() => logout().catch(() => {})}>
          <LogOut size={18} /> {L('Sign out', 'تسجيل الخروج')}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm">{L('Sign in or create an account to back up your data and use it on several devices.', 'سجّل الدخول أو أنشئ حساباً لحفظ بياناتك احتياطياً واستخدامها على عدة أجهزة.')}</p>
      <button className="btn-primary w-full" onClick={() => navigate('/signin')}>
        <LogIn size={18} /> {L('Sign in or create an account', 'سجّل الدخول أو أنشئ حساباً')}
      </button>
    </div>
  );
}

/** "AIza••••••••Xk3Q": enough to recognise a key without showing it. */
const maskKey = (key) => (key.length > 10 ? `${key.slice(0, 4)}${'•'.repeat(8)}${key.slice(-4)}` : '•'.repeat(8));

/**
 * An API key field. Once saved it is shown masked and cannot be changed by a
 * stray tap: "Edit" opens it again, and Save or Cancel closes it.
 */
function KeyField({ label, placeholder, value, onSave, getUrl, getLabel }) {
  const { L } = useLang();
  const toast = useToast();
  const [editing, setEditing] = useState(!value);
  const [draft, setDraft] = useState('');
  const [show, setShow] = useState(false);

  if (!editing && value) {
    return (
      <div className="rounded-2xl border border-brand-900/10 p-3 dark:border-white/10">
        <p className="text-sm font-medium">{label}</p>
        <div className="mt-1 flex items-center gap-2">
          <Lock size={16} className="shrink-0 text-brand-600" />
          <span className="tabular min-w-0 flex-1 truncate font-mono text-sm" dir="ltr" style={{ textAlign: 'start' }}>{maskKey(value)}</span>
          <button className="btn-soft !min-h-[36px] !px-3 text-sm" onClick={() => { setDraft(value); setEditing(true); }}>
            <Pencil size={14} /> {L('Edit', 'تعديل')}
          </button>
        </div>
        <p className="muted mt-1 text-xs">{L('Saved to your account — your signed-in devices share it. Press Edit to change or remove it.', 'محفوظ في حسابك — تشاركه الأجهزة التي تسجّل الدخول عليها. اضغط «تعديل» لتغييره أو حذفه.')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-2 rounded-2xl border border-brand-900/10 p-3 dark:border-white/10">
      <Field label={label}>
        <div className="relative">
          <input
            className="input !pe-12" dir="ltr" type={show ? 'text' : 'password'} autoComplete="off" placeholder={placeholder}
            value={draft} onChange={(e) => setDraft(e.target.value.trim())}
          />
          <button
            type="button" className="muted absolute end-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center"
            aria-label={show ? L('Hide key', 'إخفاء المفتاح') : L('Show key', 'إظهار المفتاح')} onClick={() => setShow(!show)}
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </Field>
      <div className="flex flex-wrap gap-2">
        <button
          className="btn-primary flex-1"
          disabled={!draft || draft === value}
          onClick={() => {
            onSave(draft);
            setEditing(false);
            setShow(false);
            toast(L('Key saved', 'حُفظ المفتاح'));
          }}
        >
          <Check size={18} /> {L('Save', 'حفظ')}
        </button>
        {value && (
          <>
            <button className="btn-soft" onClick={() => { setEditing(false); setDraft(''); setShow(false); }}>{L('Cancel', 'إلغاء')}</button>
            <button
              className="btn-ghost text-red-600"
              onClick={() => {
                onSave('');
                setDraft('');
                toast(L('Key removed', 'حُذف المفتاح'));
              }}
            >
              <Trash2 size={16} /> {L('Remove', 'حذف')}
            </button>
          </>
        )}
      </div>
      {getUrl && (
        <button className="btn-ghost w-full text-sm" onClick={() => openUrl(getUrl)}>
          <KeyRound size={16} /> {getLabel} <ExternalLink size={14} />
        </button>
      )}
    </div>
  );
}

/** Fingerprint: the app lock and fingerprint sign-in (Android app only). */
function Security() {
  const { L } = useLang();
  const toast = useToast();
  const [device, setDevice] = useStore('device', NONE);
  const [state, setState] = useState({ available: null, saved: false });
  useEffect(() => {
    Promise.all([biometricAvailable(), hasSavedLogin()]).then(([available, saved]) => setState({ available, saved }));
  }, []);
  if (state.available === null) return null;
  if (!state.available) {
    return (
      <p className="card muted text-sm">
        {L('Set up a fingerprint in the phone settings to lock the app and sign in with it.', 'سجّل بصمة في إعدادات الهاتف لتقفل بها التطبيق وتسجّل الدخول.')}
      </p>
    );
  }
  return (
    <div className="card divide-y divide-brand-900/10 !py-1 dark:divide-white/10">
      <Toggle
        label={L('Lock the app with my fingerprint', 'اقفل التطبيق ببصمتي')}
        hint={L('Asked when the app opens and after a minute away', 'تُطلب عند فتح التطبيق وبعد الابتعاد دقيقة')}
        checked={device.biometricLock === true}
        onChange={async (on) => {
          try {
            await verify(L('Confirm it is you', 'تأكيد أنك أنت'), L('Fingerprint', 'البصمة'));
            setDevice({ ...device, biometricLock: on });
          } catch {
            toast(L('Fingerprint not confirmed', 'لم تُؤكَّد البصمة'), 'error');
          }
        }}
      />
      <div className="flex min-h-[44px] items-center gap-3 py-2">
        <span className="min-w-0 flex-1">
          <span className="block font-medium">{L('Sign in with fingerprint', 'الدخول بالبصمة')}</span>
          <span className="muted block text-xs">
            {state.saved
              ? L('On. Your email sign-in is kept in the phone’s secure storage.', 'مفعّل. بيانات دخولك محفوظة في التخزين الآمن للهاتف.')
              : L('Turns on when you sign in with email and tick “Sign in with my fingerprint next time”.', 'يُفعَّل عند الدخول بالبريد مع اختيار «الدخول ببصمتي في المرة القادمة».')}
          </span>
        </span>
        {state.saved && (
          <button
            className="btn-soft !min-h-[36px] !px-3 text-sm"
            onClick={async () => {
              await forgetLogin();
              setState({ ...state, saved: false });
              toast(L('Fingerprint sign-in turned off', 'أُوقف الدخول بالبصمة'));
            }}
          >
            {L('Turn off', 'إيقاف')}
          </button>
        )}
      </div>
    </div>
  );
}

function AppUpdates() {
  const { L } = useLang();
  const u = useUpdates();
  if (!isNative) {
    return (
      <div className="card text-sm">
        {L(
          'The website updates itself: a new version is fetched in the background and used the next time you open it. For the phone app, install the APK; it then updates itself too.',
          'الموقع يحدّث نفسه: يُجلب الإصدار الجديد في الخلفية ويُستخدم عند فتحه مرة أخرى. لتطبيق الهاتف ثبّت ملف APK، وبعدها يحدّث نفسه أيضاً.',
        )}
        <button className="btn-soft mt-3 w-full" onClick={() => openUrl(APK_LATEST_URL)}>
          <Download size={18} /> {L('Download the Android app', 'نزّل تطبيق أندرويد')}
        </button>
      </div>
    );
  }
  return (
    <div className="card space-y-3">
      <UpdateBanner />
      <p className="text-sm">
        {L(
          'Most updates arrive over the air: the app downloads them in the background and uses them the next time it opens. When the phone part of the app changes, you are asked to install a new APK.',
          'تصل معظم التحديثات عبر الإنترنت: ينزّلها التطبيق في الخلفية ويستخدمها عند فتحه مرة أخرى. وعندما يتغير الجزء الخاص بالهاتف يُطلب منك تثبيت ملف APK جديد.',
        )}
      </p>
      <p className="muted tabular text-xs" dir="ltr" style={{ textAlign: 'start' }}>
        app {u.native?.version || '…'} (build {u.native?.build || '…'}) · web {u.bundle || '…'}
      </p>
      <button className="btn-primary w-full" disabled={u.checking} onClick={checkForUpdates}>
        <RefreshCw size={18} className={u.checking ? 'animate-spin' : ''} />
        {u.checking ? L('Checking…', 'جارٍ التحقق…') : u.downloading ? L('Downloading…', 'جارٍ التنزيل…') : L('Check for updates', 'تحقق من التحديثات')}
      </button>
      {!u.checking && u.upToDate && <p className="text-center text-sm">{L('You have the latest version.', 'لديك أحدث إصدار.')}</p>}
      {!u.checking && u.error && (
        <p className="muted text-center text-sm">
          {u.error === 'offline' ? L('No connection. Try again when online.', 'لا يوجد اتصال. حاول مجدداً عند الاتصال.') : L(`Could not check right now (${u.error}). Try again later.`, `تعذّر التحقق الآن (${u.error}). حاول لاحقاً.`)}
        </p>
      )}
      {!u.checking && u.needsApk && (
        <p className="rounded-xl bg-gold-100 p-3 text-sm dark:bg-gold-500/10">
          {L(
            'New features changed the phone part of the app, so updates over the air wait until you install the new APK once (Download and install above). After that they arrive by themselves again.',
            'غيّرت الميزات الجديدة الجزء الخاص بالهاتف، لذلك تنتظر التحديثات عبر الإنترنت حتى تثبّت ملف APK الجديد مرة واحدة (تنزيل وتثبيت بالأعلى). بعدها تصل تلقائياً من جديد.',
          )}
        </p>
      )}
      <button className="btn-soft w-full" onClick={() => openUrl(u.latestApk?.apkUrl || APK_LATEST_URL)}>
        <Download size={18} /> {L('Download the newest APK manually', 'نزّل أحدث APK يدوياً')}
      </button>
      {!u.apk && (
        <details className="text-sm">
          <summary className="muted cursor-pointer">{L('Reinstall the newest APK', 'أعد تثبيت أحدث APK')}</summary>
          <div className="mt-2">
            <ApkInstall apk={u.latestApk} label={L(`Download ${u.latestApk?.version || 'the newest'} APK`, `نزّل APK ${u.latestApk?.version || 'الأحدث'}`)} />
          </div>
        </details>
      )}
    </div>
  );
}

export default function Settings() {
  const { L, pick, lang, setLang, num } = useLang();
  const toast = useToast();
  const location = useLocation();
  const [theme, setTheme] = useTheme();
  const [settings, setSettings] = useStore('settings', NONE);
  const [profile, setProfile] = useStore('profile', NONE);
  const [device, setDevice] = useStore('device', NONE);
  const [aiKeys, setAiKeys] = useStore('aiKeys', NONE);
  const [testing, setTesting] = useState(false);
  const file = useRef();
  const targets = dailyTargets(profile);
  const reminders = settings.reminders || NONE;

  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [location.hash]);

  // AI keys used to live on this device only. The first time Settings
  // opens with a key here and none in the synced store, copy it over so
  // it starts following the account to the other signed-in devices.
  useEffect(() => {
    if ((device.geminiKey || device.groqKey) && !aiKeys.geminiKey && !aiKeys.groqKey) {
      setAiKeys({ geminiKey: device.geminiKey || '', groqKey: device.groqKey || '' });
    }
  }, [device, aiKeys, setAiKeys]);

  // A saved key goes to both stores: `device` for immediate local use and
  // the synced `aiKeys`, which carries it to the other devices.
  const saveAiKey = (name) => (value) => {
    setDevice({ ...device, [name]: value });
    setAiKeys({ ...aiKeys, [name]: value });
  };

  const setReminder = (patch) => {
    const next = { ...reminders, ...patch };
    setSettings({ ...settings, reminders: next });
    if (next.enabled === false) clearReminders().catch(() => {});
  };

  const [permState, setPermState] = useState('');
  const [exactState, setExactState] = useState('');
  useEffect(() => {
    if (reminders.enabled === true) {
      notificationPermission().then(setPermState).catch(() => {});
      exactAlarmStatus().then(setExactState).catch(() => {});
    }
  }, [reminders.enabled]);
  const diag = reminders.enabled === true ? lastReminderDiag() : null;

  const openExact = async () => {
    const s = await openExactAlarmSettings();
    setExactState(s);
    toast(
      s === 'granted'
        ? L('Exact alarms are allowed now. Reopen the app once so every reminder is re-set exactly, then try the test alarm.', 'أصبحت المنبّهات الدقيقة مسموحاً بها الآن. أعد فتح التطبيق مرة ليعاد ضبط كل التذكيرات بدقة، ثم جرّب المنبّه التجريبي.')
        : L('Exact alarms are still off — Android may delay your alarms.', 'المنبّهات الدقيقة ما زالت مغلقة — قد يؤخّر أندرويد منبّهاتك.'),
      s === 'granted' ? undefined : 'error',
    );
  };

  const testAlarm = async () => {
    try {
      const ok = await sendTestAlarm(L);
      setPermState(ok ? 'granted' : 'denied');
      toast(
        ok
          ? L('A test alarm will ring in a few seconds — lock the phone and listen.', 'سيرن منبّه تجريبي بعد ثوانٍ — اقفل الهاتف واستمع.')
          : L('Notifications are blocked for the app. Allow them in system Settings → Apps → The Disciplined → Notifications.', 'الإشعارات محظورة للتطبيق. اسمح بها من إعدادات النظام ← التطبيقات ← الملتزم ← الإشعارات.'),
        ok ? undefined : 'error',
      );
    } catch {
      toast(L('The test alarm could not be set.', 'تعذّر ضبط المنبّه التجريبي.'), 'error');
    }
  };

  const testAi = async () => {
    setTesting(true);
    try {
      const reply = await askAI({ system: 'Reply with the single word: ready', prompt: 'Are you there?' });
      toast(reply ? L('AI is working', 'الذكاء الاصطناعي يعمل') : L('No answer', 'لا توجد إجابة'));
    } catch (error) {
      toast(error?.code === 'ai-setup' ? L('Paste a key first', 'الصق المفتاح أولاً') : error?.message || L('The key did not work', 'المفتاح لم يعمل'), 'error');
    } finally {
      setTesting(false);
    }
  };

  return (
    <Page title={L('Settings', 'الإعدادات')} back="/">
      <Section title={L('Language and appearance', 'اللغة والمظهر')}>
        <div className="card space-y-3">
          <Segmented value={lang} onChange={setLang} options={[{ value: 'ar', label: 'العربية' }, { value: 'en', label: 'English' }]} />
          <Segmented
            value={theme}
            onChange={setTheme}
            options={[
              { value: 'system', label: L('Same as phone', 'مثل الهاتف') },
              { value: 'light', label: L('Light', 'فاتح') },
              { value: 'dark', label: L('Dark', 'داكن') },
            ]}
          />
        </div>
      </Section>

      <Section title={L('About you', 'بياناتك')}>
        <div className="card space-y-4">
          <ProfileForm value={profile} onChange={(next) => setProfile({ ...next, setup: true })} />
          <div className="rounded-xl bg-brand-50 p-3 text-sm dark:bg-white/5">
            <p className="font-bold">{L('Your daily targets', 'أهدافك اليومية')}</p>
            <p className="tabular mt-1">
              {L(
                `${num(targets.kcal)} kcal · protein ${targets.protein} g · carbs ${targets.carbs} g · fat ${targets.fat} g · sugar under ${targets.sugar} g · water ${num(targets.water)} ml`,
                `${num(targets.kcal)} سعرة · بروتين ${targets.protein} جم · كربوهيدرات ${targets.carbs} جم · دهون ${targets.fat} جم · سكر أقل من ${targets.sugar} جم · ماء ${num(targets.water)} مل`,
              )}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Field label={L('My own calories', 'سعراتي الخاصة')} hint={L('Leave empty to use the calculated value', 'اتركه فارغاً لاستخدام القيمة المحسوبة')}>
              <NumberInput
                value={profile.targets?.kcal ?? ''}
                onChange={(v) => {
                  const t = { ...(profile.targets || {}) };
                  if (v) t.kcal = v; else delete t.kcal;
                  setProfile({ ...profile, targets: t });
                }}
              />
            </Field>
            <Field label={L('My own protein, g', 'البروتين الخاص بي، جم')}>
              <NumberInput
                value={profile.targets?.protein ?? ''}
                onChange={(v) => {
                  const t = { ...(profile.targets || {}) };
                  if (v) t.protein = v; else delete t.protein;
                  setProfile({ ...profile, targets: t });
                }}
              />
            </Field>
          </div>
          <Field label={L('Foods you like or have at home', 'أطعمة تحبها أو متوفرة لديك')} hint={L('Used by the AI meal ideas.', 'تستخدمها اقتراحات الوجبات بالذكاء الاصطناعي.')}>
            <input className="input" value={profile.foodLikes || ''} onChange={(e) => setProfile({ ...profile, foodLikes: e.target.value })} />
          </Field>
        </div>
      </Section>

      <Section title={L('Goals counted in your day', 'الأهداف المحسوبة في يومك')}>
        <div className="card divide-y divide-brand-900/10 !py-1 dark:divide-white/10">
          {GOALS.map((g) => (
            <Toggle
              key={g.id}
              label={`${g.icon} ${pick(g.name)}`}
              checked={settings.modules?.[g.id] !== false}
              onChange={(on) => setSettings({ ...settings, modules: { ...(settings.modules || {}), [g.id]: on } })}
            />
          ))}
        </div>
      </Section>

      <div id="ai" className="scroll-mt-20">
        <Section title={L('AI', 'الذكاء الاصطناعي')}>
          <div className="card space-y-3">
            <p className="text-sm">
              {L(
                'AI recognises gym machines and food from photos, suggests meals, writes a training programme and tutors your English. It needs a Gemini key (free from Google) or a Groq key (free from Groq), or both: Groq then takes over when Gemini is busy or out of its daily allowance. Your keys are saved to your Firebase account, so every device you sign in on uses them too.',
                'يتعرف الذكاء الاصطناعي على أجهزة النادي والطعام من الصور، ويقترح الوجبات، ويكتب برنامج التمرين، ويعلّمك الإنجليزية. يحتاج إلى مفتاح Gemini (مجاني من Google) أو مفتاح Groq (مجاني من Groq) أو كليهما، فيتولى Groq الطلبات حين يكون Gemini مشغولاً أو نفدت حصته اليومية. تُحفظ مفاتيحك في حسابك على Firebase، فتستخدمها كل الأجهزة التي تسجّل الدخول عليها.',
              )}
            </p>
            <KeyField
              label={L('Gemini API key', 'مفتاح Gemini API')}
              placeholder="AIza…"
              value={device.geminiKey || aiKeys.geminiKey || ''}
              getUrl="https://aistudio.google.com/apikey"
              getLabel={L('Get a free key from Google AI Studio', 'احصل على مفتاح مجاني من Google AI Studio')}
              onSave={saveAiKey('geminiKey')}
            />
            <KeyField
              label={L('Groq API key (backup)', 'مفتاح Groq API (احتياطي)')}
              placeholder="gsk_…"
              value={device.groqKey || aiKeys.groqKey || ''}
              getUrl="https://console.groq.com/keys"
              getLabel={L('Get a free key from Groq', 'احصل على مفتاح مجاني من Groq')}
              onSave={saveAiKey('groqKey')}
            />
            <button className="btn-primary w-full" onClick={testAi} disabled={testing}>
              {testing ? L('Testing…', 'جارٍ الاختبار…') : L('Test the AI', 'اختبر الذكاء الاصطناعي')}
            </button>
          </div>
        </Section>
      </div>

      {remindersSupported && (
        <Section title={L('Reminders', 'التذكيرات')}>
          <div className="card divide-y divide-brand-900/10 !py-1 dark:divide-white/10">
            <Toggle label={L('Reminders on this phone', 'التذكيرات على هذا الهاتف')} checked={reminders.enabled === true} onChange={(enabled) => setReminder({ enabled })} />
            {reminders.enabled === true && (
              <>
                <Toggle label={L('Prayer times', 'مواقيت الصلاة')} checked={reminders.prayer !== false} onChange={(prayer) => setReminder({ prayer })} />
                <Toggle label={L('Prayer alarm — rings even on silent', 'منبّه الصلاة — يرن حتى في الوضع الصامت')} hint={L('Uses the alarm channel. If the phone still silences it, open system Settings → Apps → The Disciplined → Notifications and allow the Alarms channel to override Do Not Disturb.', 'يستخدم قناة المنبّه. إن ظلّ الهاتف صامتاً، افتح إعدادات النظام ← التطبيقات ← الملتزم ← الإشعارات واسمح لقناة المنبّه بتجاوز «عدم الإزعاج».')} checked={reminders.prayerAlarm !== false} onChange={(prayerAlarm) => setReminder({ prayerAlarm })} />
                <Toggle label={L('Reminders to enter food & prayer', 'تذكيرات إدخال الطعام والصلاة')} hint={L('A reminder first, shown over other apps; if nothing is entered after an hour, an alarm rings.', 'تذكير أولاً يظهر فوق التطبيقات الأخرى؛ وإن لم يُدخل شيء بعد ساعة يرن منبّه.')} checked={reminders.logging !== false} onChange={(logging) => setReminder({ logging })} />
                <Toggle label={L('Missed task alarm', 'منبّه المهام الفائتة')} hint={L('At 9 pm, for anything due and not done', 'الساعة 9 مساءً، لأي مهمة مستحقة ولم تُنجز')} checked={reminders.missedTasks !== false} onChange={(missedTasks) => setReminder({ missedTasks })} />
                <Toggle label={L('People who are due a call', 'من حان موعد التواصل معهم')} hint={L('Once a day at 6 pm', 'مرة يومياً الساعة 6 مساءً')} checked={reminders.social !== false} onChange={(social) => setReminder({ social })} />
                <Toggle label={L('English study', 'دراسة الإنجليزية')} hint={L('Once a day at 8 pm', 'مرة يومياً الساعة 8 مساءً')} checked={reminders.english !== false} onChange={(english) => setReminder({ english })} />
              </>
            )}
          </div>
          {reminders.enabled === true && (
            <div className="card mt-2 space-y-2">
              <p className="text-sm font-bold">
                {permState === 'denied'
                  ? L('⚠ Notifications are blocked for this app — nothing can ring until you allow them.', '⚠ الإشعارات محظورة لهذا التطبيق — لن يرن شيء حتى تسمح بها.')
                  : diag?.count > 0
                    ? L(`✓ ${diag.count} reminders are set on this phone.`, `✓ ${diag.count} تذكيراً مضبوطاً على هذا الهاتف.`)
                    : diag?.count === -1
                      ? L('⚠ The last attempt was refused — notifications are blocked for the app.', '⚠ رُفضت آخر محاولة — الإشعارات محظورة للتطبيق.')
                      : L('Reminders get set when the app opens.', 'تُضبط التذكيرات عند فتح التطبيق.')}
              </p>
              {exactState === 'denied' && (
                <>
                  <p className="text-sm font-bold">
                    {L('⚠ Exact alarms are not allowed yet — this is the usual reason alarms arrive late or not at all. Android keeps this switch outside the app:', '⚠ المنبّهات الدقيقة غير مسموح بها بعد — وهذا هو السبب المعتاد لتأخّر المنبّهات أو عدم وصولها. أندرويد يضع هذا المفتاح خارج التطبيق:')}
                  </p>
                  <button className="btn-primary w-full" onClick={openExact}>
                    {L('Allow exact alarms — open the setting', 'اسمح بالمنبّهات الدقيقة — افتح الإعداد')}
                  </button>
                </>
              )}
              {exactState === 'granted' && (
                <p className="text-sm font-bold">{L('✓ Exact alarms are allowed — alarms can ring at their exact moment.', '✓ المنبّهات الدقيقة مسموح بها — يمكن للمنبّهات أن ترن في لحظتها تماماً.')}</p>
              )}
              <button className="btn-soft w-full" onClick={testAlarm}>
                {L('Send a test alarm', 'أرسل منبّهاً تجريبياً')}
              </button>
              <p className="muted text-sm">
                {L(
                  'On Xiaomi / Redmi phones, also turn on Autostart for the app (system Settings → Apps → The Disciplined → Autostart) and set its battery use to “No restrictions” — otherwise the system silences alarms.',
                  'في هواتف شاومي / ريدمي، فعّل أيضاً «التشغيل التلقائي» للتطبيق (إعدادات النظام ← التطبيقات ← الملتزم ← التشغيل التلقائي) واضبط بطاريته على «بدون قيود» — وإلا أسكت النظام المنبّهات.',
                )}
              </p>
            </div>
          )}
        </Section>
      )}

      {isNative && (
        <Section title={L('Security', 'الأمان')}>
          <Security />
        </Section>
      )}

      <Section title={L('Account and backup', 'الحساب والنسخ الاحتياطي')}>
        <div className="card space-y-4">
          <Account />
          <div className="grid grid-cols-2 gap-2 border-t border-brand-900/10 pt-4 dark:border-white/10">
            <button className="btn-soft" onClick={() => downloadText(`the-disciplined-${dayKey()}.json`, JSON.stringify(exportAll()))}>
              <Download size={18} /> {L('Save a backup', 'حفظ نسخة')}
            </button>
            <button className="btn-soft" onClick={() => file.current?.click()}>
              <Upload size={18} /> {L('Restore', 'استعادة')}
            </button>
            <input
              ref={file} type="file" accept="application/json,.json" className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                e.target.value = '';
                if (!f) return;
                try {
                  importAll(JSON.parse(await f.text()));
                  toast(L('Backup restored', 'تمت استعادة النسخة'));
                } catch {
                  toast(L('This is not a backup file of this app', 'هذا ليس ملف نسخة احتياطية لهذا التطبيق'), 'error');
                }
              }}
            />
          </div>
        </div>
      </Section>

      <Section title={L('App updates', 'تحديثات التطبيق')}>
        <AppUpdates />
      </Section>

      <p className="muted pb-4 text-center text-xs">
        {L('The Disciplined', 'الملتزم')} · {L(`version ${APP_VERSION}`, `الإصدار ${APP_VERSION}`)} ({BUILD_VERSION})
        <br />
        {L(
          'Nutrition values and calorie targets are estimates, not medical advice.',
          'القيم الغذائية وأهداف السعرات تقديرية وليست نصيحة طبية.',
        )}
      </p>
    </Page>
  );
}
