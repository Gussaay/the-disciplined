// The talking cartoon characters (lib/characters.js draws the data,
// this file draws the faces). Four original flat-style SVG people — no
// images, no video: the mouth opens and closes with a CSS oscillation
// while the character is speaking, the eyes blink on a timer, and the
// face carries simple states: idle, speaking, thinking (while the AI
// composes), happy and encouraging (after feedback).
//
// speakInCharacter is the voice half: it speaks through the device TTS
// like speakLine does, but shifted to the character's pitch and, when
// the device offers one, a voice whose name matches the character's
// gender — so Sara and Nour sound higher than Karim and Omar.
import { CHARACTERS, characterById, pitchFor } from '../lib/characters';
import { useLang } from '../i18n';

const STYLE = `
@keyframes td-talk { 0%,100% { transform: scaleY(.25); } 50% { transform: scaleY(1); } }
@keyframes td-blink { 0%, 91%, 100% { transform: scaleY(1); } 94.5% { transform: scaleY(.08); } }
@keyframes td-nod { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(2.4deg); } }
@keyframes td-dot { 0%, 60%, 100% { opacity: .25; } 30% { opacity: 1; } }
.td-mouth-talk { transform-box: fill-box; transform-origin: center; animation: td-talk .3s ease-in-out infinite; }
.td-eyes { transform-box: fill-box; transform-origin: center; animation: td-blink 4.4s ease-in-out infinite; }
.td-nod { transform-box: fill-box; transform-origin: 50% 92%; animation: td-nod 1.7s ease-in-out infinite; }
.td-dot { animation: td-dot 1.2s ease-in-out infinite; }
`;

let styleInjected = false;
function ensureStyle() {
  if (styleInjected || typeof document === 'undefined') return;
  styleInjected = true;
  const el = document.createElement('style');
  el.textContent = STYLE;
  document.head.appendChild(el);
}

function HairBack({ c }) {
  if (c.hairStyle === 'long') {
    return <path d="M25 104 L25 54 C25 27 41 14 60 14 C79 14 95 27 95 54 L95 104 C87 108 79 104 77 96 L77 58 L43 58 L43 96 C41 104 33 108 25 104 Z" fill={c.hair} />;
  }
  if (c.hairStyle === 'wavy') {
    return <path d="M28 88 L29 52 C30 28 43 16 60 16 C77 16 90 28 91 52 L92 88 C85 91 79 87 78 80 L77 58 L43 58 L43 80 C42 87 35 91 28 88 Z" fill={c.hair} />;
  }
  return null;
}

function HairTop({ c }) {
  if (c.hairStyle === 'short') {
    return <path d="M29 58 C26 33 42 21 60 21 C78 21 94 33 91 58 C86 41 75 33 60 33 C45 33 34 41 29 58 Z" fill={c.hair} />;
  }
  if (c.hairStyle === 'curly') {
    const bumps = [[33, 44], [38, 32], [49, 25], [60, 23], [71, 25], [82, 32], [87, 44]];
    return (
      <g fill={c.hair}>
        {bumps.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 2 ? 8.5 : 9.5} />)}
        <circle cx={31} cy={54} r={7} /><circle cx={89} cy={54} r={7} />
      </g>
    );
  }
  if (c.hairStyle === 'long' || c.hairStyle === 'wavy') {
    return (
      <>
        <path d="M29 56 C28 31 43 19 60 19 C77 19 92 31 91 56 C85 39 74 31 60 31 C46 31 35 39 29 56 Z" fill={c.hair} />
        {c.hairStyle === 'wavy' && <circle cx={82} cy={38} r={4} fill={c.accent} stroke="#fff" strokeWidth={1.4} />}
      </>
    );
  }
  return null;
}

function Mouth({ state }) {
  if (state === 'speaking') return <ellipse className="td-mouth-talk" cx={60} cy={78} rx={6.5} ry={5.5} fill="#8A4438" />;
  if (state === 'thinking') return <ellipse cx={64} cy={79} rx={3.2} ry={2.6} fill="#8A4438" />;
  if (state === 'happy') return <path d="M47 73 Q60 90 73 73 Q60 81 47 73 Z" fill="#8A4438" />;
  if (state === 'encouraging') return <path d="M49 74 Q60 85 71 74" fill="none" stroke="#8A4438" strokeWidth={2.8} strokeLinecap="round" />;
  return <path d="M50 75 Q60 82 70 75" fill="none" stroke="#8A4438" strokeWidth={2.5} strokeLinecap="round" />;
}

function Eyes({ state }) {
  const pupilShift = state === 'thinking' ? 'translate(2.4,-2.2)' : 'translate(0,0)';
  const browLift = state === 'happy' || state === 'encouraging' ? -2.4 : 0;
  const eye = (cx) => (
    <g key={cx}>
      <ellipse cx={cx} cy={58} rx={5.4} ry={6.2} fill="#fff" />
      <g transform={pupilShift}>
        <circle cx={cx} cy={58.6} r={3.1} fill="#3A2A20" />
        <circle cx={cx} cy={58.6} r={1.5} fill="#14100D" />
        <circle cx={cx + 1.1} cy={57.2} r={0.9} fill="#fff" />
      </g>
    </g>
  );
  return (
    <>
      <g transform={`translate(0,${browLift})`} stroke="#4A3423" strokeWidth={2.4} strokeLinecap="round" fill="none">
        <path d="M42 48 Q48 44.6 54 47.6" />
        <path d="M66 47.6 Q72 44.6 78 48" />
      </g>
      <g className="td-eyes">{eye(48)}{eye(72)}</g>
    </>
  );
}

/**
 * One character's face. `state`: idle | speaking | thinking | happy |
 * encouraging — or pass `speaking` to force the talking mouth.
 */
export default function TalkingCharacter({ character, state = 'idle', speaking = false, size = 96, className = '' }) {
  ensureStyle();
  const c = characterById(character?.id || character);
  const mood = speaking ? 'speaking' : state;
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full ${mood === 'encouraging' ? 'td-nod' : ''} ${className}`}
      style={{ width: size, height: size, background: `${c.shirt}26` }}
      role="img"
      aria-label={c.name.en}
    >
      <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden>
        <path d="M18 120 C18 97 38 88 60 88 C82 88 102 97 102 120 Z" fill={c.shirt} />
        <path d="M52 90 L60 99 L68 90 L64 88 L60 92 L56 88 Z" fill={c.accent} />
        <rect x={54} y={78} width={12} height={13} rx={5} fill={c.skin} />
        <HairBack c={c} />
        <circle cx={29.5} cy={60} r={5.4} fill={c.skin} />
        <circle cx={90.5} cy={60} r={5.4} fill={c.skin} />
        <circle cx={60} cy={58} r={31} fill={c.skin} />
        <HairTop c={c} />
        <Eyes state={mood} />
        <path d="M60 63 Q63.4 68 60.6 71.4" fill="none" stroke="#D89B6C" strokeWidth={2} strokeLinecap="round" />
        {(mood === 'happy' || mood === 'encouraging') && (
          <g fill="#F0A58E" opacity={mood === 'happy' ? 0.7 : 0.45}>
            <ellipse cx={41} cy={69} rx={5.4} ry={3.2} />
            <ellipse cx={79} cy={69} rx={5.4} ry={3.2} />
          </g>
        )}
        <Mouth state={mood} />
        {mood === 'thinking' && (
          <g>
            <circle cx={99} cy={24} r={11.5} fill="#fff" stroke="#C9D2E0" strokeWidth={1.6} />
            <circle className="td-dot" cx={93.5} cy={24} r={1.9} fill="#7A8699" />
            <circle className="td-dot" cx={99} cy={24} r={1.9} fill="#7A8699" style={{ animationDelay: '.2s' }} />
            <circle className="td-dot" cx={104.5} cy={24} r={1.9} fill="#7A8699" style={{ animationDelay: '.4s' }} />
          </g>
        )}
        {mood === 'happy' && (
          <g fill="#E9B949">
            <path d="M14 30 l1.8 3.8 4.2.5 -3.1 2.9.8 4.1 -3.7-2 -3.7 2 .8-4.1 -3.1-2.9 4.2-.5 Z" />
            <path d="M103 44 l1.3 2.8 3 .4 -2.2 2.1.6 3 -2.7-1.5 -2.7 1.5.6-3 -2.2-2.1 3-.4 Z" />
          </g>
        )}
      </svg>
    </span>
  );
}

/** The pick-once character chooser: four faces, the chosen one ringed. */
export function CharacterPicker({ value, onChange, size = 52 }) {
  const { L, pick } = useLang();
  return (
    <div className="flex items-end gap-2" role="radiogroup" aria-label={L('Your speaking partner', 'شريكك في المحادثة')}>
      {CHARACTERS.map((c) => {
        const on = characterById(value).id === c.id;
        return (
          <button
            key={c.id}
            role="radio"
            aria-checked={on}
            onClick={() => onChange(c.id)}
            className={`flex flex-col items-center gap-0.5 rounded-2xl p-1 transition ${on ? 'ring-2 ring-[#4B5FC4] ring-offset-1 dark:ring-offset-[#12201F]' : 'opacity-70'}`}
          >
            <TalkingCharacter character={c} size={size} state={on ? 'happy' : 'idle'} />
            <span className={`text-[11px] font-extrabold ${on ? '' : 'muted'}`}>{pick(c.name)}</span>
          </button>
        );
      })}
    </div>
  );
}

const FEMALE_HINTS = ['female', 'zira', 'samantha', 'kate', 'serena', 'moira', 'fiona', 'karen', 'tessa', 'veena'];
const MALE_HINTS = ['male', 'daniel', 'david', 'george', 'arthur', 'ryan', 'brian'];

/**
 * Speaks `text` as the character: pitch shifted by gender, and a
 * matching device voice when one exists (best effort — many devices
 * only carry one English voice, in which case the pitch still differs).
 * `onEnd` fires when the line finishes (or after a safety timeout on
 * web views that never fire the utterance events).
 */
export function speakInCharacter(text, { speed = 1, character, onEnd } = {}) {
  const finish = () => onEnd?.();
  try {
    const synth = window.speechSynthesis;
    if (!synth || !text) { finish(); return; }
    const c = characterById(character?.id || character);
    const u = new SpeechSynthesisUtterance(String(text));
    u.lang = 'en-GB';
    u.rate = speed === 1 ? 0.95 : speed;
    u.pitch = pitchFor(c);
    const voices = (synth.getVoices?.() || []).filter((v) => /^en/i.test(v.lang));
    const hints = c.gender === 'female' ? FEMALE_HINTS : MALE_HINTS;
    const others = c.gender === 'female' ? MALE_HINTS : FEMALE_HINTS;
    const named = (v) => v.name.toLowerCase();
    const gb = (v) => (/gb|british/i.test(v.lang) || /british/i.test(named(v)) ? 0 : 1);
    const match = voices.filter((v) => hints.some((h) => named(v).includes(h))).sort((a, b) => gb(a) - gb(b))[0]
      || voices.filter((v) => !others.some((h) => named(v).includes(h))).sort((a, b) => gb(a) - gb(b))[0];
    if (match) u.voice = match;
    let done = false;
    const once = () => { if (!done) { done = true; finish(); } };
    u.onend = once;
    u.onerror = once;
    synth.cancel();
    synth.speak(u);
    setTimeout(once, Math.min(30000, Math.max(2500, (String(text).length * 115) / (speed || 1))));
  } catch {
    finish();
  }
}

export function stopCharacterSpeech() {
  try { window.speechSynthesis?.cancel(); } catch { /* no speech here */ }
}
