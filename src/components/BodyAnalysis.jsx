import { useRef, useState } from 'react';
import { Camera, Sparkles, Trash2 } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Section, useToast } from './ui';
import { askAI } from '../lib/ai';
import { bodyType, planTargets, zoneColors, bodyAiPrompt, readBodyAi } from '../lib/bodyAnalysis';
import { uid } from '../lib/dates';

const EMPTY = [];
const TYPE_LABELS = {
  slimMuscular: ['Slim muscular', 'نحيف عضلي'],
  slim: ['Slim', 'نحيف'],
  athletic: ['Athletic', 'رياضي'],
  healthy: ['Healthy', 'صحي'],
  hiddenFat: ['Hidden fat', 'دهون خفية'],
  muscular: ['Muscular', 'عضلي'],
  overweight: ['Overweight', 'وزن زائد'],
  obese: ['Obese', 'سمنة'],
};

/** Full body coloured by status: green healthy, blue low, orange high, red attention. */
function BodyFigure({ colors }) {
  const z = colors;
  return (
    <svg viewBox="0 0 200 430" className="mx-auto h-72" role="img" aria-label="body">
      <circle cx="100" cy="34" r="26" fill={z.head} />
      <rect x="90" y="56" width="20" height="16" rx="6" fill={z.head} />
      {/* arms */}
      <path d="M62 82 Q40 92 36 130 L30 210 Q29 226 40 227 Q50 228 52 212 L60 150 Z" fill={z.arms} />
      <path d="M138 82 Q160 92 164 130 L170 210 Q171 226 160 227 Q150 228 148 212 L140 150 Z" fill={z.arms} />
      {/* chest */}
      <path d="M62 76 Q100 62 138 76 L142 138 Q100 150 58 138 Z" fill={z.chest} />
      {/* sides / water */}
      <path d="M58 138 L66 138 L68 196 L60 196 Z" fill={z.sides} />
      <path d="M142 138 L134 138 L132 196 L140 196 Z" fill={z.sides} />
      {/* abdomen */}
      <path d="M66 140 Q100 150 134 140 L132 200 Q100 212 68 200 Z" fill={z.abdomen} />
      {/* legs */}
      <path d="M68 204 L97 204 L94 330 L90 408 Q89 420 78 420 Q67 420 66 408 L62 300 Z" fill={z.legs} />
      <path d="M103 204 L132 204 L138 300 L134 408 Q133 420 122 420 Q111 420 110 408 L106 330 Z" fill={z.legs} />
    </svg>
  );
}

export default function BodyAnalysis({ latest, previous, sorted, profile }) {
  const { L, lang, num, date } = useLang();
  const toast = useToast();
  const [plan, setPlan] = useStore('bodyAiPlan', null);
  const [photos, setPhotos] = useStore('bodyPhotos', EMPTY);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);
  if (!latest) return null;

  const type = bodyType(latest, profile);
  const targets = planTargets(latest, profile);
  const colors = zoneColors(latest, profile);
  const fresh = plan && plan.forAt === latest.at ? plan.result : null;
  const monthAgo = [...sorted].reverse().find((e) => e.at <= latest.at - 25 * 86400000);

  const analyse = async () => {
    setBusy(true);
    try {
      const raw = await askAI(bodyAiPrompt({ latest, previous, monthAgo, profile, targets, lang }));
      setPlan({ forAt: latest.at, at: Date.now(), result: readBodyAi(raw) });
    } catch (e) {
      toast(e?.message || L('AI is not set up yet. Add a key in Settings.', 'الذكاء الاصطناعي غير مهيأ بعد. أضف مفتاحاً في الإعدادات.'));
    } finally {
      setBusy(false);
    }
  };

  const addPhoto = (file) => {
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 800 / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      setPhotos([...photos, { id: uid(), at: Date.now(), weight: latest.weight, src: canvas.toDataURL('image/jpeg', 0.8) }]);
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(file);
  };

  const legend = [
    ['#22C55E', L('Healthy', 'طبيعي')],
    ['#38BDF8', L('Low', 'منخفض')],
    ['#F59E0B', L('High', 'مرتفع')],
    ['#DC2626', L('Needs attention', 'يحتاج انتباه')],
  ];
  const comp = [
    [L('Water', 'الماء'), latest.water != null ? `${num(latest.water * latest.weight / 100, 1)} ${L('kg', 'كجم')}` : '–'],
    [L('Fat', 'الدهون'), latest.fatMass != null ? `${num(latest.fatMass, 1)} ${L('kg', 'كجم')}` : latest.fat != null ? `${num(latest.fat * latest.weight / 100, 1)} ${L('kg', 'كجم')}` : '–'],
    [L('Muscle', 'العضلات'), latest.muscle != null ? `${num(latest.muscle, 1)} ${L('kg', 'كجم')}` : '–'],
    [L('Bone mass', 'كتلة العظام'), latest.bone != null ? `${num(latest.bone, 1)} ${L('kg', 'كجم')}` : '–'],
  ];

  return (
    <Section title={L('Your body in colours', 'جسمك بالألوان')}>
      <div className="card space-y-3">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-bold text-emerald-700 dark:text-emerald-300">
            {type ? L(...TYPE_LABELS[type]) : ''}
          </span>
          {targets?.ideal && (
            <span className="muted text-sm">
              {L('Ideal weight', 'الوزن المثالي')} <b className="tabular">{num(targets.ideal, 1)} {L('kg', 'كجم')}</b>
            </span>
          )}
        </div>
        <BodyFigure colors={colors} />
        <div className="flex flex-wrap justify-center gap-3 text-xs font-bold">
          {legend.map(([c, label]) => (
            <span key={label} className="flex items-center gap-1">
              <span className="inline-block h-3 w-3 rounded-full" style={{ background: c }} /> {label}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {comp.map(([label, value]) => (
            <div key={label} className="rounded-xl bg-brand-900/5 px-3 py-2 dark:bg-white/5">
              <span className="muted">{label}</span>{' '}
              <b className="tabular float-end">{value}</b>
            </div>
          ))}
        </div>
        <p className="muted text-xs">{L('Scale composition is an estimate; the weekly trend is what matters.', 'تركيب الجسم من الميزان تقديري؛ المهم هو الاتجاه الأسبوعي.')}</p>
      </div>

      <div className="card mt-2 space-y-3">
        <p className="flex items-center gap-2 font-bold"><Sparkles size={18} /> {L('AI analysis and plan', 'تحليل الذكاء الاصطناعي والخطة')}</p>
        {targets && (
          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            <div className="rounded-xl bg-brand-900/5 px-2 py-2 dark:bg-white/5"><b className="tabular block">{num(targets.kcal, 0)}</b><span className="muted text-xs">{L('kcal/day', 'سعرة/يوم')}</span></div>
            <div className="rounded-xl bg-brand-900/5 px-2 py-2 dark:bg-white/5"><b className="tabular block">{num(targets.protein, 0)}g</b><span className="muted text-xs">{L('protein', 'بروتين')}</span></div>
            <div className="rounded-xl bg-brand-900/5 px-2 py-2 dark:bg-white/5"><b className="tabular block">{num(targets.waterL, 1)}L</b><span className="muted text-xs">{L('water', 'ماء')}</span></div>
          </div>
        )}
        {fresh ? (
          <div className="space-y-3 text-sm">
            {fresh.summary && <p>{fresh.summary}</p>}
            {fresh.recommendations.length > 0 && (
              <div><p className="font-bold">{L('Recommendations', 'التوصيات')}</p>
                <ul className="list-disc space-y-1 ps-5">{fresh.recommendations.map((x, i) => <li key={i}>{x}</li>)}</ul></div>
            )}
            {fresh.diet.length > 0 && (
              <div><p className="font-bold">{L('Diet system', 'النظام الغذائي')}</p>
                <ul className="list-disc space-y-1 ps-5">{fresh.diet.map((x, i) => <li key={i}>{x}</li>)}</ul></div>
            )}
            {fresh.training.length > 0 && (
              <div><p className="font-bold">{L('Training system', 'النظام الرياضي')}</p>
                <ul className="list-disc space-y-1 ps-5">{fresh.training.map((x, i) => <li key={i}>{x}</li>)}</ul></div>
            )}
            {fresh.watch && <p className="rounded-xl bg-amber-500/10 px-3 py-2">⚠️ {fresh.watch}</p>}
          </div>
        ) : (
          <p className="muted text-sm">{L('Analyse your measurements and build a diet and training week from them.', 'حلّل قياساتك وابنِ منها أسبوع غذاء وتمرين.')}</p>
        )}
        <button className="btn-primary w-full" disabled={busy} onClick={analyse}>
          <Sparkles size={18} /> {busy ? L('Analysing…', 'جارٍ التحليل…') : fresh ? L('Analyse again', 'حلّل من جديد') : L('Make my plan', 'اعمل خطتي')}
        </button>
      </div>

      <div className="card mt-2 space-y-3">
        <p className="flex items-center gap-2 font-bold"><Camera size={18} /> {L('Progress photos', 'صور المقارنة')}</p>
        {photos.length > 0 ? (
          <div className="grid grid-cols-2 gap-2">
            {[photos[0], photos.at(-1)].filter((p, i, a) => a.indexOf(p) === i).map((p) => (
              <figure key={p.id} className="relative">
                <img src={p.src} alt="" className="w-full rounded-xl object-cover" />
                <figcaption className="muted mt-1 text-xs">{date(new Date(p.at), { day: 'numeric', month: 'short' })} · {num(p.weight, 1)} {L('kg', 'كجم')}</figcaption>
                <button aria-label="delete" className="absolute end-1 top-1 rounded-full bg-black/50 p-1.5 text-white" onClick={() => setPhotos(photos.filter((x) => x.id !== p.id))}>
                  <Trash2 size={14} />
                </button>
              </figure>
            ))}
          </div>
        ) : (
          <p className="muted text-sm">{L('Add a photo now and compare it with later ones. Free, on your device.', 'أضف صورة الآن وقارنها بصور لاحقة. مجاناً، على جهازك.')}</p>
        )}
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { addPhoto(e.target.files?.[0]); e.target.value = ''; }} />
        <button className="btn-soft w-full" onClick={() => fileRef.current?.click()}>
          <Camera size={16} /> {L('Add photo', 'أضف صورة')}
        </button>
      </div>
    </Section>
  );
}
