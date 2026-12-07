// Drill modes for one shadowing line — classic pronunciation drills
// layered over the normal listen → record → score loop:
//
//   buildup   the line is revealed word by word from the start
//   backchain the line is revealed word by word from the end, so the
//             learner masters the ending first and chains backwards
//   vanish    more and more words disappear across repeats (stage 0..3)
//   slow      playback steps 0.5x → 0.75x → 1x across repeats
//
// Everything here is pure: the studio feeds (text, mode, step) and gets
// back which words are visible, or the speed for this repeat.

export const DRILL_MODES = ['normal', 'buildup', 'backchain', 'vanish', 'slow'];

export const drillWords = (text) => String(text || '').split(/\s+/).filter(Boolean);

/**
 * The line as a drill shows it: [{ word, shown }].
 * `step` is the reveal count for buildup/backchain (at least one word is
 * always shown) and the stage (0..3) for vanish. Normal and slow show
 * every word.
 */
export function drillTokens(text, mode, step = 0) {
  const words = drillWords(text);
  const n = words.length;
  const reveal = Math.min(n, Math.max(1, step || 1));
  const stage = Math.min(3, Math.max(0, step || 0));
  // Vanishing keeps the first word as an anchor and hides a growing
  // share of the rest: stage 1 hides a third, stage 3 all but the anchor.
  const hidden = mode === 'vanish' ? Math.floor(((n - 1) * stage) / 3) : 0;
  return words.map((word, i) => {
    let shown = true;
    if (mode === 'buildup') shown = i < reveal;
    else if (mode === 'backchain') shown = i >= n - reveal;
    else if (mode === 'vanish') shown = i === 0 || i > hidden;
    return { word, shown };
  });
}

/** How far a reveal drill can go for this line (its word count). */
export const drillMaxStep = (text) => Math.max(1, drillWords(text).length);

export const SLOW_STEPS = [0.5, 0.75, 1];

/** The playback speed for repeat number `step` of the slow drill. */
export const slowSpeed = (step) => SLOW_STEPS[Math.min(SLOW_STEPS.length - 1, Math.max(0, step || 0))];

/**
 * Which face the practice box shows. A selected drill ALWAYS wins over
 * a stored verdict: the learner picked the drill to practise with, and
 * a result from an earlier attempt must not freeze the display (that
 * precedence bug made every drill chip, the font size and blind mode
 * look dead on any line that had ever been scored). The verdict pill
 * and the fix-it chips come back when the drill returns to Normal.
 */
export function practiceView(hasResult, drill) {
  if (drill && drill !== 'normal') return 'drill';
  return hasResult ? 'result' : 'line';
}
