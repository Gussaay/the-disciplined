// The push-up alarm: set a time, and when it rings the only way to stop
// it is to prop the phone on the floor and do your push-ups in front of
// the camera — MoveNet (running on the phone, model bundled with the app)
// watches the elbow angle and counts. Finishing (or holding the emergency
// stop) is what cancels the day's remaining nags; see lib/pushup.js for
// the counting and the notification plan, hooks/useReminders.js for the
// scheduling.
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AlarmClock, Camera, CheckCircle2, Flame, Hand, TriangleAlert } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Page, Section, Segmented, Spinner } from '../components/ui';
import { isNative } from '../lib/native';
import { PUSHUP_DEFAULTS, createRepCounter, elbowAngle, pushupDue, pushupStreak, pushupTotals } from '../lib/pushup';
import { dayKey } from '../lib/dates';

const NONE = {};
const DAY_NAMES = [
  { en: 'Sun', ar: 'الأحد' }, { en: 'Mon', ar: 'الإثنين' }, { en: 'Tue', ar: 'الثلاثاء' },
  { en: 'Wed', ar: 'الأربعاء' }, { en: 'Thu', ar: 'الخميس' }, { en: 'Fri', ar: 'الجمعة' }, { en: 'Sat', ar: 'السبت' },
];

function beep(freq = 880, ms = 90) {
  try {
    const ctx = beep.ctx || (beep.ctx = new (window.AudioContext || window.webkitAudioContext)());
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = freq;
    o.connect(g);
    g.connect(ctx.destination);
    g.gain.setValueAtTime(0.15, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + ms / 1000);
    o.start();
    o.stop(ctx.currentTime + ms / 1000);
  } catch { /* no audio: the counter on screen is the feedback */ }
}

function Challenge({ cfg, onComplete, onSkip, onClose }) {
  const { L } = useLang();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const counterRef = useRef(null);
  const doneRef = useRef(false);
  const [phase, setPhase] = useState('loading'); // loading | position | counting | down | error | done
  const [count, setCount] = useState(0);
  const [manual, setManual] = useState(false);
  const [holding, setHolding] = useState(false);
  const holdTimer = useRef(null);
  const target = cfg.reps || 10;

  useEffect(() => {
    if (manual) return undefined;
    let stop = false;
    let stream = null;
    let detector = null;
    let raf = 0;
    counterRef.current = createRepCounter();
    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
          audio: false,
        });
        const video = videoRef.current;
        if (!video || stop) return;
        video.srcObject = stream;
        await video.play();
        const tf = await import('@tensorflow/tfjs'); // registers the webgl/cpu backends
        const posedetection = await import('@tensorflow-models/pose-detection');
        const { default: modelJson } = await import('../data/movenet-model.json');
        const { MOVENET_WEIGHTS_B64 } = await import('../lib/movenetWeights.js');
        const bin = atob(MOVENET_WEIGHTS_B64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
        const handler = tf.io.fromMemory({
          modelTopology: modelJson.modelTopology,
          weightSpecs: modelJson.weightsManifest.flatMap((w) => w.weights),
          weightData: bytes.buffer,
        });
        detector = await posedetection.createDetector(posedetection.SupportedModels.MoveNet, {
          modelType: posedetection.movenet.modelType.SINGLEPOSE_LIGHTNING,
          modelUrl: handler,
          enableSmoothing: true,
        });
        if (stop) return;
        setPhase('position');
        const draw = (keypoints) => {
          const canvas = canvasRef.current;
          const vid = videoRef.current;
          if (!canvas || !vid || !vid.videoWidth) return;
          const w = vid.clientWidth;
          const h = vid.clientHeight;
          if (canvas.width !== w) { canvas.width = w; canvas.height = h; }
          const ctx = canvas.getContext('2d');
          ctx.clearRect(0, 0, w, h);
          ctx.save();
          ctx.translate(w, 0);
          ctx.scale(-1, 1); // match the mirrored preview
          const sx = w / vid.videoWidth;
          const sy = h / vid.videoHeight;
          ctx.fillStyle = '#FFD166';
          (keypoints || []).forEach((k) => {
            if ((k.score ?? 0) > 0.3) {
              ctx.beginPath();
              ctx.arc(k.x * sx, k.y * sy, 4, 0, Math.PI * 2);
              ctx.fill();
            }
          });
          ctx.restore();
        };
        const loop = async () => {
          if (stop || doneRef.current) return;
          try {
            const poses = await detector.estimatePoses(video, { flipHorizontal: false });
            const kp = poses?.[0]?.keypoints;
            draw(kp);
            const el = elbowAngle(kp);
            if (el) {
              const ev = counterRef.current.update(el.angle);
              if (ev === 'rep') {
                const n = counterRef.current.count;
                setCount(n);
                if (n >= target) {
                  doneRef.current = true;
                  beep(660, 120);
                  setTimeout(() => beep(990, 180), 130);
                  setPhase('done');
                  setTimeout(() => onComplete(n), 1400);
                  return;
                }
                beep();
              }
              setPhase(counterRef.current.state === 'down' ? 'down' : 'counting');
            } else {
              setPhase((p) => (p === 'counting' || p === 'down' ? p : 'position'));
            }
          } catch { /* a dropped frame is not an error */ }
          raf = requestAnimationFrame(loop);
        };
        loop();
      } catch {
        if (!stop) setPhase('error');
      }
    })();
    return () => {
      stop = true;
      cancelAnimationFrame(raf);
      stream?.getTracks().forEach((t) => t.stop());
      try { detector?.dispose?.(); } catch { /* already gone */ }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [manual]);

  const startHold = () => {
    setHolding(true);
    holdTimer.current = setTimeout(() => onSkip(counterRef.current?.count || count), 3000);
  };
  const endHold = () => {
    setHolding(false);
    clearTimeout(holdTimer.current);
  };

  const manualRep = () => {
    const n = count + 1;
    setCount(n);
    beep();
    if (n >= target) {
      setPhase('done');
      setTimeout(() => onComplete(n), 900);
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-2xl bg-black" style={{ aspectRatio: '4 / 3' }}>
        {!manual && (
          <>
            <video ref={videoRef} playsInline muted className="h-full w-full object-cover" style={{ transform: 'scaleX(-1)' }} />
            <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
          </>
        )}
        {manual && (
          <button type="button" onClick={manualRep} className="flex h-full w-full flex-col items-center justify-center gap-2 text-white">
            <Hand size={40} />
            <span className="text-lg font-bold">{L('Tap after each push-up', 'اضغط بعد كل عدّة')}</span>
          </button>
        )}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <span className="rounded-full bg-black/60 px-3 py-1 text-sm font-bold text-white">
            {count} / {target}
          </span>
          {phase === 'down' && (
            <span className="rounded-full bg-emerald-500/90 px-3 py-1 text-sm font-bold text-white">
              {L('Now push up!', 'ادفع لأعلى!')}
            </span>
          )}
        </div>
      </div>

      {phase === 'loading' && <Spinner label={L('Starting the camera…', 'جارٍ تشغيل الكاميرا…')} />}
      {phase === 'position' && (
        <p className="text-center text-sm text-slate-600">
          {L('Prop the phone on the floor, front camera facing you, and step back until your arms show — then start.', 'ضع الهاتف على الأرض والكاميرا الأمامية نحوك، وابتعد حتى تظهر ذراعاك — ثم ابدأ.')}
        </p>
      )}
      {phase === 'error' && (
        <div className="card space-y-3 p-4 text-center">
          <TriangleAlert className="mx-auto text-amber-500" />
          <p className="text-sm text-slate-600">
            {L('The camera could not start. Check the camera permission, or count manually this once.', 'تعذّر تشغيل الكاميرا. تحقق من إذن الكاميرا، أو عدّ يدوياً هذه المرة.')}
          </p>
          {!manual && (
            <button type="button" className="btn-primary w-full" onClick={() => setManual(true)}>
              {L('Count manually', 'العدّ اليدوي')}
            </button>
          )}
        </div>
      )}
      {phase === 'done' && (
        <p className="flex items-center justify-center gap-2 text-center font-bold text-emerald-600">
          <CheckCircle2 /> {L('Done — alarm stopped. Have a strong morning.', 'تم — توقف المنبّه. صباحك قوة ونشاط.')}
        </p>
      )}

      <div className="flex gap-2">
        {!manual && phase !== 'error' && (
          <button type="button" className="btn-soft flex-1" onClick={() => setManual(true)}>
            <Hand size={16} /> {L('Manual count', 'عدّ يدوي')}
          </button>
        )}
        <button
          type="button"
          className="btn-soft relative flex-1 overflow-hidden"
          onPointerDown={startHold}
          onPointerUp={endHold}
          onPointerLeave={endHold}
        >
          {holding && <span className="absolute inset-y-0 left-0 bg-red-200/70 transition-all duration-[3000ms] ease-linear" style={{ width: '100%' }} />}
          <span className="relative">{L('Hold 3s: emergency stop', 'اضغط ٣ ثوانٍ: إيقاف طارئ')}</span>
        </button>
        <button type="button" className="btn-soft flex-1" onClick={onClose}>
          {L('Later', 'لاحقاً')}
        </button>
      </div>
      <p className="text-center text-xs text-slate-400">
        {L('An emergency stop silences today’s nags but does not count the day.', 'الإيقاف الطارئ يُسكت تنبيهات اليوم لكنه لا يحتسب اليوم منجزاً.')}
      </p>
    </div>
  );
}

export default function PushupAlarm() {
  const { L, pick } = useLang();
  const [cfg, setCfg] = useStore('pushupAlarm', PUSHUP_DEFAULTS);
  const [settings] = useStore('settings', NONE);
  const location = useLocation();
  const [inChallenge, setInChallenge] = useState(false);
  const key = dayKey();
  const today = cfg.history?.[key];
  const streak = pushupStreak(cfg.history || {});
  const totals = pushupTotals(cfg.history || {});
  const set = (patch) => setCfg({ ...cfg, ...patch });

  useEffect(() => {
    if (location.state?.ring || pushupDue(cfg).due) setInChallenge(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const complete = (reps) => {
    setCfg({ ...cfg, history: { ...(cfg.history || {}), [key]: { reps, done: true } } });
    setInChallenge(false);
  };
  const skip = (reps) => {
    setCfg({ ...cfg, history: { ...(cfg.history || {}), [key]: { reps, done: false, skipped: true } } });
    setInChallenge(false);
  };
  const toggleDay = (d) => {
    const days = cfg.days?.length ? cfg.days : [0, 1, 2, 3, 4, 5, 6];
    set({ days: days.includes(d) ? days.filter((x) => x !== d) : [...days, d].sort() });
  };

  return (
    <Page
      title={L('Push-up alarm', 'منبّه تمارين الضغط')}
      subtitle={L('It only stops when the camera counts your push-ups', 'لا يتوقف حتى تعدّ الكاميرا تمارين ضغطك')}
      back="/gym"
      goal="gym"
    >
      {inChallenge ? (
        <Challenge cfg={cfg} onComplete={complete} onSkip={skip} onClose={() => setInChallenge(false)} />
      ) : (
        <div className="space-y-4">
          <div className="card flex items-center gap-4 p-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-500">
              <AlarmClock size={24} />
            </span>
            <div className="flex-1">
              <p className="font-bold">
                {today?.done
                  ? L(`Done today — ${today.reps} push-ups`, `أنجزت اليوم — ${today.reps} تمرين ضغط`)
                  : cfg.enabled
                    ? L(`Armed for ${cfg.time} · ${cfg.reps} push-ups`, `مضبوط على ${cfg.time} · ${cfg.reps} تمرين ضغط`)
                    : L('Off', 'متوقف')}
              </p>
              <p className="flex items-center gap-2 text-sm text-slate-500">
                <span className="flex items-center gap-1"><Flame size={14} className="text-orange-500" /> {streak} {L('day streak', 'يوم متتالٍ')}</span>
                <span>· {totals.reps} {L('push-ups in total', 'تمرين ضغط إجمالاً')}</span>
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={cfg.enabled}
              onClick={() => set({ enabled: !cfg.enabled })}
              className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${cfg.enabled ? 'bg-emerald-500' : 'bg-slate-300'}`}
            >
              <span className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${cfg.enabled ? 'left-[22px]' : 'left-0.5'}`} />
            </button>
          </div>

          <Section title={L('The alarm', 'المنبّه')}>
            <div className="card space-y-4 p-4">
              <label className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium">{L('Time', 'الوقت')}</span>
                <input type="time" className="input !w-32" value={cfg.time} onChange={(e) => set({ time: e.target.value || '05:30' })} />
              </label>
              <div>
                <p className="mb-2 text-sm font-medium">{L('Push-ups to stop it', 'تمارين الضغط لإيقافه')}</p>
                <Segmented
                  value={String(cfg.reps)}
                  onChange={(v) => set({ reps: Number(v) })}
                  options={[5, 10, 15, 20, 30].map((n) => ({ value: String(n), label: String(n) }))}
                />
              </div>
              <div>
                <p className="mb-2 text-sm font-medium">{L('Days', 'الأيام')}</p>
                <div className="flex flex-wrap gap-1.5">
                  {DAY_NAMES.map((d, i) => {
                    const on = (cfg.days?.length ? cfg.days : [0, 1, 2, 3, 4, 5, 6]).includes(i);
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => toggleDay(i)}
                        className={`chip ${on ? 'chip-on' : ''}`}
                      >
                        {pick(d)}
                      </button>
                    );
                  })}
                </div>
              </div>
              {!isNative && (
                <p className="text-sm text-amber-600">
                  {L('Alarms ring in the Android app; on the web you can still practise with the camera below.', 'المنبّهات ترنّ في تطبيق أندرويد؛ وعلى الويب يمكنك التدرّب بالكاميرا بالأسفل.')}
                </p>
              )}
              {isNative && settings.reminders?.enabled !== true && (
                <p className="text-sm text-slate-500">
                  {L('This alarm has its own switch — it does not need the Settings reminders toggle.', 'لهذا المنبّه مفتاحه الخاص — لا يحتاج مفتاح التذكيرات في الإعدادات.')}
                </p>
              )}
            </div>
          </Section>

          <button type="button" className="btn-primary w-full" onClick={() => setInChallenge(true)}>
            <Camera size={18} /> {today?.done ? L('Do them again', 'أعدها مرة أخرى') : L('Start now — test the camera', 'ابدأ الآن — جرّب الكاميرا')}
          </button>
          <p className="text-center text-xs leading-relaxed text-slate-400">
            {L(
              'When it rings, tap the notification: the camera opens here and counts your push-ups by your elbow angle. Nothing is recorded or uploaded — the counting happens on your phone.',
              'عندما يرنّ، اضغط الإشعار: تُفتح الكاميرا هنا وتعدّ تمارينك من زاوية مرفقك. لا يُسجَّل شيء ولا يُرفع — العدّ يحدث على هاتفك.',
            )}
          </p>
        </div>
      )}
    </Page>
  );
}
