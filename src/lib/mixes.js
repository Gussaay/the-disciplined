// Premixed foods: a dish or a drink built from ingredients — a mulah, or a
// juice of yogurt, banana and dates — kept as ONE personal food whose numbers
// are the sum of its parts, so it is logged like any other food and its full
// calculation is always visible. Also the keeping rule for AI-estimated
// foods: anything added from a description, a photo or a quick-add note is
// saved to "My foods", so next time it is reused, not estimated again.
import { normalize } from './foodDb.js';
import { uid } from './dates.js';

export const MIX_NUTRIENTS = ['kcal', 'protein', 'carbs', 'fat', 'sugar', 'fiber'];
const n = (v) => Number(v) || 0;
const r1 = (v) => Math.round(v * 10) / 10;

// The database's own key for each main nutrient.
const DB_KEYS = {
  kcal: 'energy_kcal', protein: 'protein_g', carbs: 'carbohydrate_g',
  fat: 'fat_g', sugar: 'sugars_g', fiber: 'fiber_g',
};

/**
 * Per-100 g main numbers from either food shape the app uses: quick-list and
 * personal foods carry them directly; database foods carry a `per100` map
 * keyed by the database's names.
 */
export function per100Of(food) {
  const out = {};
  if (food?.per100) for (const k of MIX_NUTRIENTS) out[k] = n(food.per100[DB_KEYS[k]]);
  else for (const k of MIX_NUTRIENTS) out[k] = n(food?.[k]);
  return out;
}

/** Whole-batch totals of a mix. Ingredients: [{ grams, per100 }]. */
export function mixTotals(ingredients) {
  const out = { grams: 0, kcal: 0, protein: 0, carbs: 0, fat: 0, sugar: 0, fiber: 0 };
  for (const ing of ingredients || []) {
    const g = n(ing?.grams);
    if (g <= 0) continue;
    out.grams += g;
    for (const k of MIX_NUTRIENTS) out[k] += (n(ing.per100?.[k]) * g) / 100;
  }
  out.grams = Math.round(out.grams);
  out.kcal = Math.round(out.kcal);
  for (const k of MIX_NUTRIENTS.slice(1)) out[k] = r1(out[k]);
  return out;
}

/**
 * A personal food for a mix: per-100 g values worked out from the batch, one
 * serving = the batch divided by `servings`, and the recipe kept on the food
 * so it can be reopened and changed.
 */
export function buildMixFood({ id, name, ingredients, servings } = {}) {
  const list = (ingredients || []).filter((i) => n(i?.grams) > 0);
  const totals = mixTotals(list);
  const serves = Math.max(1, Number(servings) || 1);
  const food = {
    id: id || `my:${uid()}`,
    name,
    serving: totals.grams ? Math.max(1, Math.round(totals.grams / serves)) : 100,
    servingLabel: { en: '1 serving', ar: 'حصة واحدة' },
    mix: {
      servings: serves,
      ingredients: list.map((i) => ({
        name: i.name,
        grams: Math.round(n(i.grams)),
        per100: Object.fromEntries(MIX_NUTRIENTS.map((k) => [k, n(i.per100?.[k])])),
      })),
    },
  };
  for (const k of MIX_NUTRIENTS) {
    const v = totals.grams ? (totals[k] * 100) / totals.grams : 0;
    food[k] = k === 'kcal' ? Math.round(v) : r1(v);
  }
  return food;
}

/** A personal food from an AI-estimated item whose numbers are for `grams`. */
export function aiFoodFromItem(item) {
  const grams = n(item?.grams) || 100;
  const food = {
    id: `my:${uid()}`,
    name: item?.name,
    serving: Math.round(grams),
    servingLabel: { en: 'the amount you had', ar: 'الكمية التي أكلتها' },
    ai: true,
  };
  for (const k of MIX_NUTRIENTS) {
    const v = (n(item?.[k]) * 100) / grams;
    food[k] = k === 'kcal' ? Math.round(v) : r1(v);
  }
  return food;
}

/** The folded forms of a food name: a string, or each side of { en, ar }. */
export function foodNameKey(name) {
  const parts = typeof name === 'string' ? [name] : [name?.en, name?.ar];
  return parts.map((p) => normalize(p)).filter(Boolean).join(' ');
}

/** Two names are the same food when any of their folded forms agree. */
export function sameFoodName(a, b) {
  const pa = (typeof a === 'string' ? [a] : [a?.en, a?.ar]).map((p) => normalize(p)).filter(Boolean);
  const pb = new Set((typeof b === 'string' ? [b] : [b?.en, b?.ar]).map((p) => normalize(p)).filter(Boolean));
  return pa.some((p) => pb.has(p));
}

/**
 * Insert a personal food, or replace the one with the same name (or id).
 * A mix is never replaced by a plain food of the same name — a recipe the
 * person built by hand outranks an AI estimate that happens to share it.
 */
export function upsertCustom(custom, food) {
  const list = Array.isArray(custom) ? [...custom] : [];
  if (!food || !foodNameKey(food.name)) return list;
  const at = list.findIndex((f) => f.id === food.id || sameFoodName(f.name, food.name));
  if (at < 0) return [food, ...list];
  if (list[at].mix && !food.mix) return list;
  list[at] = { ...food, id: list[at].id };
  return list;
}
