// Day-closing food combos: whole little meals that land close to the
// calories and protein still left for the day, built the way a coach
// would — a lean protein anchor when protein is short, then carb-dense
// staples to fill the rest. Pure and tested; the Food page renders them
// above the single-food suggestions.
import { portion } from './nutrition.js';

const n = (v) => Number(v) || 0;
const round5 = (v) => Math.max(5, Math.round(v / 5) * 5);
const round10 = (v) => Math.max(10, Math.round(v / 10) * 10);

// "High" per 100 g: sugary by nature (honey, banana, sweets) or fatty by
// nature (peanut butter, cheese, nuts). Trace amounts in plain foods
// (milk, yoghurt) do not count.
const highSugar = (f) => n(f.sugar) >= 10;
const highFat = (f) => n(f.fat) >= 15;
const NO_FILLER = new Set(['sweets', 'drinks']);

/**
 * Up to `maxCombos` combos that close the day.
 * @param foods  FOODS-shaped list (values per 100 g)
 * @param left   remaining() for the day: { kcal, protein, carbs, fat, sugar }
 * @returns [{ items: [{ food, grams, kcal, protein, carbs, fat, sugar, fiber }], totals }]
 */
export function suggestCombos(foods, left, { maxCombos = 3 } = {}) {
  const budget = n(left?.kcal);
  if (budget < 150) return [];
  const proteinGap = Math.max(0, n(left.protein));
  // Sugary foods are out once sugar is spent — and already when little
  // room is left, since a combo-sized portion of them would blow it.
  const sugarTight = n(left.sugar) < 25;
  const fatTight = n(left.fat) < 10;

  // One pool for the whole day state: when sugar is spent, sugary foods
  // are out; when fat room is small, fatty foods are out.
  const pool = (foods || []).filter(
    (f) => n(f.kcal) > 0 && !(sugarTight && highSugar(f)) && !(fatTight && highFat(f)),
  );
  // Carb-dense, lean staples fill the calories after the anchor.
  const fillers = pool
    .filter((f) => n(f.carbs) >= 20 && n(f.fat) <= 6 && !NO_FILLER.has(f.category))
    .sort((a, b) => n(b.carbs) / n(b.kcal) - n(a.carbs) / n(a.kcal));
  // Lean protein anchors, best protein-per-calorie first.
  const anchors =
    proteinGap >= 10
      ? pool
          .filter((f) => n(f.protein) >= 10 && n(f.fat) <= 8 && !NO_FILLER.has(f.category))
          .sort((a, b) => n(b.protein) / n(b.kcal) - n(a.protein) / n(a.kcal))
      : [];
  if (!fillers.length && !anchors.length) return [];

  const build = (anchor, fillerOffset) => {
    const items = [];
    let kcalLeft = budget;
    if (anchor) {
      // Enough of the anchor to cover ~90% of the protein gap, capped at
      // a sensible plate (300 g) and at 70% of the calories left.
      let grams = round5((proteinGap * 0.9) / (n(anchor.protein) / 100));
      grams = Math.min(grams, 300, round5((budget * 0.7) / (n(anchor.kcal) / 100)));
      const p = portion(anchor, Math.max(grams, 30));
      items.push({ food: anchor, ...p });
      kcalLeft -= p.kcal;
    }
    let fi = fillerOffset;
    let guard = 0;
    while (kcalLeft > Math.max(50, budget * 0.1) && items.length < 4 && guard++ < 16) {
      const f = fillers.length ? fillers[fi % fillers.length] : null;
      fi += 1;
      if (!f || items.some((it) => it.food.id === f.id)) continue;
      // The first filler takes about two thirds, so a second staple can
      // join; the last one takes whatever is left.
      const first = items.length === (anchor ? 1 : 0);
      const target = first && fillers.length > 1 ? kcalLeft * 0.65 : kcalLeft;
      const grams = Math.min(round10(target / (n(f.kcal) / 100)), 400);
      if (grams < 40) break;
      const p = portion(f, grams);
      items.push({ food: f, ...p });
      kcalLeft -= p.kcal;
    }
    // Still short? Grow the last filler towards the budget (cap 500 g).
    let sum = items.reduce((s, it) => s + it.kcal, 0);
    const lastItem = items[items.length - 1];
    if (lastItem && sum < budget * 0.85 && items.length > (anchor ? 1 : 0)) {
      const extra = Math.min(round10((budget - sum) / (n(lastItem.food.kcal) / 100)), 500 - lastItem.grams);
      if (extra >= 10) {
        const p = portion(lastItem.food, lastItem.grams + extra);
        items[items.length - 1] = { food: lastItem.food, ...p };
        sum = items.reduce((s, it) => s + it.kcal, 0);
      }
    }
    if (!items.length || sum < budget * 0.75 || sum > budget * 1.08) return null;
    const totals = { kcal: 0, protein: 0, carbs: 0, fat: 0, sugar: 0, fiber: 0 };
    for (const it of items) for (const k of Object.keys(totals)) totals[k] += n(it[k]);
    for (const k of Object.keys(totals)) totals[k] = k === 'kcal' ? Math.round(totals[k]) : Math.round(totals[k] * 10) / 10;
    return { items, totals };
  };

  const combos = [];
  const seen = new Set();
  for (let i = 0; i < maxCombos * 2 && combos.length < maxCombos; i++) {
    const combo = build(anchors.length ? anchors[i % anchors.length] : null, i);
    if (!combo) continue;
    const key = combo.items.map((it) => it.food.id).join('+');
    if (seen.has(key)) continue;
    seen.add(key);
    combos.push(combo);
  }
  return combos;
}
