// In-session helpers: a plank timer for time-based exercises and an
// optional push-up camera counter (same on-device MoveNet counting as
// the push-up alarm, but no alarm — just counting, only if you tap it).
import { useEffect, useRef, useState } from 'react';
import { Camera, Pause, Play, RotateCcw, Square } from 'lucide-react';
import { useLang } from '../i18n';
import { createRepCounter, elbowAngle } from '../lib/pushup';

const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

export function PlankTimer({ onDone }) {
  const { L } = useLang();
  const [open, setOpen] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [target, setTarget] = useState(60);
  const startRef = useRef(0);
  const baseRef = useRef(0);

  useEffect(() => {
    if (!running) return undefined;
    startRef.current = Date.now();
    const id = setInterval(() => {
      const s = baseRef.current + Math.floor((Date.now() - startRef.current) / 1000);
      setSeconds(s);
      if (target && s >= target) {
        setRunning(false);
        try { navigator.vibrate?.([200, 100, 200]); } catch { /* no vibrate */ }
      }
    }, 250);
    return () => clearInterval(id);
  }, [running, target]);

  const toggle = () => {
    if (running) baseRef.current = seconds;
    setRunning(!running);
  };
  const reset = () => { setRunning(false); baseRef.current = 0; setSeconds(0); };

  if (!open) {
    return (
      <button className="btn-ghost mt-1 w-full !min-h-[40px]" onClick={() => setOpen(true)}>
        ⏱️ {L('Plank timer', 'مؤقّت البلانك')}
      </button>
    );
  }
  return (
    <div className="mt-2 rounded-2xl bg-slate-900 p-4 text-center text-white">
      <p className="tabular text-5xl font-extrabold">{fmt(seconds)}</p>
      <div className="mt-2 flex justify-center gap-1.5">
        {[30, 45, 60, 90, 120].map((t) => (
          <button key={t} onClick={() => setTarget(t)} aria-pressed={target === t}
            className={`rounded-full px-2.5 py-1 text-xs font-bold ${target === t ? 'bg-teal-500' : 'bg-white/15'}`}>
            {t}s
          </button>
        ))}
        <button onClick={() => setTarget(0)} aria-pressed={target === 0}
          className={`rounded-full px-2.5 py-1 text-xs font-bold ${target === 0 ? 'bg-teal-500' : 'bg-white/15'}`}>
          {L('Free', 'حر')}
        </button>
      </div>
      <div className="mt-3 flex justify-center gap-2">
        <button onClick={toggle} className="flex items-center gap-1 rounded-full bg-teal-600 px-4 py-2 font-bold">
          {running ? <Pause size={16} /> : <Play size={16} />}
          {running ? L('Pause', 'إيقاف مؤقت') : L('Start', 'ابدأ')}
        </button>
        <button onClick={reset} aria-label="Reset" className="rounded-full bg-white/15 p-2.5"><RotateCcw size={16} /></button>
        <button
          onClick={() => { onDone(seconds); reset(); setOpen(false); }}
          disabled={!seconds}
          className="rounded-full bg-white px-4 py-2 font-bold text-slate-900 disabled:opacity-40">
          {L(`Save ${seconds}s`, `احفظ ${seconds} ث`)}
        </button>
      </div>
    </div>
  );
}

export function PushupCamera({ onDone }) {
  const { L } = useLang();
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState('idle'); // idle|loading|counting|error
  const [count, setCount] = useState(0);
  const videoRef = useRef(null);
  const counterRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    let stop = false;
    let stream = null;
    let detector = null;
    let raf = 0;
    counterRef.current = createRepCounter();
    setCount(0);
    setPhase('loading');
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
        const tf = await import('@tensorflow/tfjs');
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
        setPhase('counting');
        const loop = async () => {
          if (stop) return;
          try {
            const poses = await detector.estimatePoses(video, { flipHorizontal: false });
            const el = elbowAngle(poses?.[0]?.keypoints);
            if (el && counterRef.current.update(el.angle) === 'rep') {
              setCount(counterRef.current.count);
              try { navigator.vibrate?.(60); } catch { /* no vibrate */ }
            }
          } catch { /* dropped frame */ }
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
  }, [open]);

  if (!open) {
    return (
      <button className="btn-ghost mt-1 w-full !min-h-[40px]" onClick={() => setOpen(true)}>
        <Camera size={16} /> {L('Count with camera (optional)', 'العد بالكاميرا (اختياري)')}
      </button>
    );
  }
  return (
    <div className="mt-2 overflow-hidden rounded-2xl bg-slate-900 text-white">
      <div className="relative">
        <video ref={videoRef} playsInline muted className="aspect-[4/3] w-full -scale-x-100 object-cover" />
        <p className="tabular absolute inset-x-0 top-2 text-center text-5xl font-extrabold drop-shadow">{count}</p>
        {phase === 'loading' && <p className="absolute inset-x-0 bottom-2 text-center text-sm">{L('Starting camera…', 'جارٍ تشغيل الكاميرا…')}</p>}
        {phase === 'error' && <p className="absolute inset-x-0 bottom-2 text-center text-sm text-amber-300">{L('Camera unavailable — count manually.', 'الكاميرا غير متاحة — عدّ يدوياً.')}</p>}
      </div>
      <div className="flex gap-2 p-3">
        <button onClick={() => { onDone(count); setOpen(false); }} disabled={!count}
          className="flex-1 rounded-full bg-teal-600 px-4 py-2 font-bold disabled:opacity-40">
          {L(`Save ${count} reps`, `احفظ ${count} تكرار`)}
        </button>
        <button onClick={() => setOpen(false)} aria-label="Close camera" className="rounded-full bg-white/15 p-2.5">
          <Square size={16} />
        </button>
      </div>
      <p className="px-3 pb-3 text-center text-xs text-slate-400">
        {L('Counting happens on your phone. No video leaves it.', 'العد يتم على هاتفك. لا يغادره أي فيديو.')}
      </p>
    </div>
  );
}
