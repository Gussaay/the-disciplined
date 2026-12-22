// Body-type, colour zones, targets and the AI prompt for the Weight page.
// Pure functions so the colours and numbers can be tested without the UI.
import { band } from './bodyComp.js';

export const ZONE_COLORS = ['#38BDF8', '#22C55E', '#F59E0B', '#DC2626']; // low, healthy, high, attention
const r1 = (v) => Math.round(v * 10) / 10;

/** Slim-muscular / slim / healthy / muscular / overweight … from BMI + fat. */
export function bodyType(latest, profile = {}) {
  if (!latest?.weight) return null;
  const bmi = latest.bmi;
  const fatBand = band('fat', latest.fat, profile);
  if (bmi == null) return 'healthy';
  if (bmi < 19.5 && fatBand === 0) return 'slimMuscular';
  if (bmi < 18.5) return 'slim';
  if (bmi < 25) return fatBand === 0 ? 'athletic' : fatBand >= 2 ? 'hiddenFat' : 'healthy';
  if (bmi < 30) return fatBand != null && fatBand <= 1 ? 'muscular' : 'overweight';
  return 'obese';
}

/** A healthy reference weight at BMI 21.5 for the person's height. */
export function idealWeight(heightCm) {
  const h = Number(heightCm) / 100;
  return h > 0 ? r1(21.5 * h * h) : null;
}

/**
 * Colour for each body zone, from the metric that zone represents:
 * head = overall BMI, chest/arms/legs = muscle share, abdomen = the worse
 * of body fat and visceral fat, torso sides = water.
 */
export function zoneColors(latest, profile = {}) {
  const grey = '#CBD5E1';
  if (!latest) return { head: grey, chest: grey, abdomen: grey, arms: grey, legs: grey, sides: grey };
  const pick = (b) => (b == null ? grey : ZONE_COLORS[b]);
  const musclePct = latest.muscle && latest.weight ? (latest.muscle / latest.weight) * 100 : null;
  const muscleBand = musclePct == null ? null : musclePct < 70 ? 0 : musclePct <= 90 ? 1 : 2;
  const fatBand = band('fat', latest.fat, profile);
  const visceralBand = band('visceral', latest.visceral, profile);
  const abdomenBand = visceralBand != null && visceralBand >= 2 ? visceralBand : fatBand;
  return {
    head: pick(band('bmi', latest.bmi, profile)),
    chest: pick(muscleBand),
    arms: pick(muscleBand),
    legs: pick(muscleBand),
    abdomen: pick(abdomenBand),
    sides: pick(band('water', latest.water, profile)),
  };
}

/** Daily calorie/protein targets from BMR, activity and the direction needed. */
export function planTargets(latest, profile = {}) {
  if (!latest?.weight) return null;
  const activity = { sedentary: 1.3, light: 1.45, moderate: 1.6, active: 1.75, athlete: 1.9 }[profile.activity] || 1.55;
  const bmr = latest.bmr || Math.round(10 * latest.weight + 6.25 * (Number(profile.height) || 170) - 5 * (Number(profile.age) || 30) + (profile.sex === 'female' ? -161 : 5));
  const maintenance = Math.round(bmr * activity);
  const ideal = idealWeight(profile.height);
  const target = Number(profile.targetWeight) || ideal;
  const direction = target && latest.weight < target - 1 ? 'gain' : target && latest.weight > target + 1 ? 'lose' : 'maintain';
  const kcal = Number(profile.targets?.kcal) || maintenance + (direction === 'gain' ? 300 : direction === 'lose' ? -400 : 0);
  const protein = Math.round(1.8 * (target || latest.weight));
  return { bmr, maintenance, kcal, protein, waterL: r1(latest.weight * 0.04), direction, ideal, target };
}

export function bodyAiPrompt({ latest, previous, monthAgo, profile = {}, targets, lang = 'ar' }) {
  const line = (e) => (e ? `weight ${e.weight}kg, BMI ${e.bmi ?? '-'}, fat ${e.fat ?? '-'}%, muscle ${e.muscle ?? '-'}kg, water ${e.water ?? '-'}%, visceral ${e.visceral ?? '-'}, bone ${e.bone ?? '-'}kg, protein ${e.protein ?? '-'}%, BMR ${e.bmr ?? '-'}` : 'none');
  return {
    system: `You are a careful sports-nutrition coach inside a personal health app. Answer in ${lang === 'ar' ? 'Arabic' : 'English'}. Body-fat scale numbers are estimates: judge the trend, never diagnose, and never advise gaining mostly fat. Prefer a small calorie surplus and progressive resistance training for lean gain.`,
    prompt: `Person: age ${profile.age ?? '-'}, height ${profile.height ?? '-'}cm, sex ${profile.sex ?? '-'}, activity ${profile.activity ?? '-'}.
Latest measurement: ${line(latest)}
Previous: ${line(previous)}
About a month ago: ${line(monthAgo)}
Computed targets: ${targets ? `${targets.kcal} kcal/day, protein ${targets.protein}g, water ${targets.waterL}L, direction ${targets.direction}, ideal weight ${targets.ideal ?? '-'}kg` : 'unknown'}
Return JSON only: {"summary":"2-3 sentences on body type and what changed","recommendations":["3-5 short practical points"],"diet":["a one-week home diet pattern: 4 meals, foods and rough portions, hitting the calorie/protein targets"],"training":["a one-week resistance plan by day with progression rule"],"watch":"one warning sign to watch next week"}`,
    json: true,
  };
}

export function readBodyAi(raw) {
  const arr = (v) => (Array.isArray(v) ? v.map(String).filter(Boolean).slice(0, 7) : v ? [String(v)] : []);
  return {
    summary: String(raw?.summary || ''),
    recommendations: arr(raw?.recommendations),
    diet: arr(raw?.diet),
    training: arr(raw?.training),
    watch: String(raw?.watch || ''),
  };
}
