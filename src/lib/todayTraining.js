// "Suggest today's training": builds an evidence-based summary of the
// lifter's recent history and performance, asks the AI to design
// today's session from it, and validates the answer against the real
// exercise catalogue before it can be started.
//
// Scientific anchors given to the model (and used in the summary):
//  - a muscle needs ~48-72h before hard training again
//  - hypertrophy volume landmark ~10-20 hard sets/muscle/week
//  - progressive overload: small weight/rep increases when the top of
//    the rep range is reached on all sets (double progression)
//  - most sets at 1-3 reps in reserve; deload after 4-6 hard weeks
//    or when performance drops across two sessions
import { dayKey, daysBetween } from './dates.js';
import { doneSets } from './gym.js';
import { muscleRecovery, nextSuggestion, suggestionStep } from './gymProgress.js';
import { isPairDumbbell, totalWeight } from './dumbbellWeights.js';

const n = (v) => Number(v) || 0;

export function trainingSummary(sessions, exercises, today = dayKey()) {
  const finished = (sessions || []).filter((s) => s.endedAt).sort((a, b) => a.date.localeCompare(b.date));
  const last14 = finished.filter((s) => daysBetween(s.date, today) <= 14);
  const recovery = muscleRecovery(finished, exercises, today);

  // Weekly hard sets per muscle (last 7 days) vs the 10-20 landmark.
  const weeklySets = {};
  for (const s of finished.filter((x) => daysBetween(x.date, today) <= 7)) {
    for (const e of s.exercises || []) {
      const muscle = exercises?.[e.exerciseId]?.muscle || e.muscle;
      if (muscle) weeklySets[muscle] = (weeklySets[muscle] || 0) + doneSets(e).length;
    }
  }

  // Last performance + progression suggestion per exercise (recent 20).
  const lastByExercise = {};
  for (const s of finished) {
    for (const e of s.exercises || []) {
      const sets = doneSets(e);
      if (sets.length) lastByExercise[e.exerciseId] = { date: s.date, sets };
    }
  }
  const performance = Object.entries(lastByExercise)
    .sort((a, b) => b[1].date.localeCompare(a[1].date))
    .slice(0, 20)
    .map(([id, last]) => {
      const ex = exercises?.[id];
      const sug = nextSuggestion(last, { step: suggestionStep(ex) });
      return {
        exerciseId: id,
        name: ex?.name?.en || id,
        muscle: ex?.muscle || '',
        lastDate: last.date,
        lastSets: last.sets.map((s) => isPairDumbbell(id)
          ? `${n(s.weight)}kg per dumbbell (total ${totalWeight(id, s)}kg)×${n(s.reps)}`
          : `${n(s.weight)}kg×${n(s.reps)}`).join(', '),
        suggestion: sug ? `${sug.weight}kg${isPairDumbbell(id) ? ' per dumbbell' : ''} × ${sug.reps} (${sug.kind})` : '',
      };
    });

  return {
    today,
    sessionsLast14Days: last14.length,
    lastSessionDate: finished.at(-1)?.date || null,
    recovery: Object.values(recovery).sort((a, b) => (b.daysSince ?? 99) - (a.daysSince ?? 99)),
    weeklySets,
    performance,
  };
}

export function todayTrainingPrompt(summary, exercises, { goal = 'gain muscle', lang = 'en' } = {}) {
  const catalogue = Object.values(exercises || {})
    .map((e) => `${e.id} (${e.name?.en || e.id}, ${e.muscle}${isPairDumbbell(e) ? ', paired dumbbells: weightKg is per dumbbell' : ''})`)
    .join('; ');
  return {
    system: `You are an evidence-based strength coach. Design ONE training session for today from the lifter's real history. Rules: do not hard-train a muscle trained in the last 48 hours; aim for 10-20 hard sets per muscle per week (prioritise muscles below 10 this week); use double progression from the last performance and the given suggestion; most sets 1-3 reps in reserve, rest 2-3 min compounds, 60-90s isolation; 5-7 exercises, compounds first; if performance has dropped or training has been very frequent, make it a lighter technique/deload session and say so. For paired-dumbbell exercises, weightKg is the weight of ONE dumbbell, never the combined total. Use ONLY exerciseIds from the catalogue. Reply with JSON only: {"title": string, "rationale": string (2-3 sentences citing the history numbers), "exercises": [{"exerciseId": string, "sets": number, "reps": string, "weightKg": number|null, "restSec": number, "why": string}]}. Write title, rationale and why in ${lang === 'ar' ? 'Arabic' : 'English'}.`,
    messages: [{
      role: 'user',
      text: `Goal: ${goal}. History summary: ${JSON.stringify(summary)}\nCatalogue: ${catalogue}`,
    }],
  };
}

export function readTodayTraining(raw, exercises) {
  let data = raw;
  if (typeof raw === 'string') {
    const match = raw.match(/\{[\s\S]*\}/);
    if (!match) return null;
    try { data = JSON.parse(match[0]); } catch { return null; }
  }
  if (!data || !Array.isArray(data.exercises)) return null;
  const valid = data.exercises
    .filter((e) => exercises?.[e.exerciseId])
    .slice(0, 8)
    .map((e) => ({
      exerciseId: e.exerciseId,
      sets: Math.min(6, Math.max(1, n(e.sets) || 3)),
      reps: String(e.reps || '8-12'),
      weightKg: e.weightKg == null ? null : n(e.weightKg),
      restSec: Math.min(300, Math.max(30, n(e.restSec) || 90)),
      why: String(e.why || ''),
    }));
  if (!valid.length) return null;
  return { title: String(data.title || "Today's training"), rationale: String(data.rationale || ''), exercises: valid };
}
