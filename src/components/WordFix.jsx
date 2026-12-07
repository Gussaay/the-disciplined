// The word-fix card: tap any wrong word in a shadow verdict — the
// "Fix these:" chip or the word itself in the coloured line — and this
// sheet explains it. The top half is instant and local (what you said,
// a rule-based reason, listen buttons, save to the word bank); below
// it, an AI explanation on request, and a say-the-word drill that
// checks just this word without touching the line's stored score.
import { useEffect, useRef, useState } from 'react';
import { Bookmark, Check, Mic, Sparkles, Square, Volume2, X } from 'lucide-react';
import { useLang } from '../i18n';
import { aiAvailable, askAI, transcribe } from '../lib/ai';
import { readWordFix, wordFixPrompt } from '../lib/aiPrompts';
import { checkWordAttempt, wordFixReason } from '../lib/wordFix';
import { recordingSupported, startRecording } from '../lib/voice';
import { Sheet } from './ui';
import { AiSetupNote, useAiError } from './Ai';
import { speakWord, useSaveWord } from './WordsBank';

const TYPE_LABELS = {
  spelling: ['Spelling', 'إملاء'],
  pronunciation: ['Pronunciation', 'نطق'],
  grammar: ['Grammar', 'قواعد'],
  'wrong-word': ['Wrong word', 'كلمة خاطئة'],
  missing: ['Missing word', 'كلمة ناقصة'],
};

export default function WordFixSheet({ fix, onClose }) {
  const { L } = useLang();
  const aiError = useAiError();
  const saveWord = useSaveWord();
  const [ai, setAi] = useState(null); // { state: 'loading'|'done'|'error', data? }
  const [drill, setDrill] = useState(null); // { phase: 'recording'|'checking' } | { ok, heard }
  const [hearErr, setHearErr] = useState(false); // a listen tap produced no speech
  const recRef = useRef(null);

  const word = fix?.word || '';
  // `heard` undefined = a result saved before the scorer kept it.
  const heardKnown = fix ? fix.heard !== undefined : false;
  const heard = fix?.heard ?? null;
  const reason = fix && heardKnown ? wordFixReason(word, heard) : null;

  // A new word (or closing the sheet) resets the AI answer and drill.
  useEffect(() => {
    setAi(null);
    setDrill(null);
    setHearErr(false);
    recRef.current?.cancel?.();
    recRef.current = null;
  }, [fix?.word, fix?.sentence]);

  useEffect(() => () => { recRef.current?.cancel?.(); }, []);

  if (!fix) return null;

  const explain = async () => {
    setAi({ state: 'loading' });
    try {
      const data = readWordFix(await askAI({
        ...wordFixPrompt({ targetWord: word, heardWord: heardKnown ? heard : undefined, sentence: fix.sentence, lang }),
        json: true,
      }));
      setAi({ state: 'done', data });
    } catch (error) {
      setAi({ state: 'error' });
      aiError(error);
    }
  };

  const drillRecord = async () => {
    try {
      recRef.current = await startRecording();
      setDrill({ phase: 'recording' });
    } catch {
      aiError(new Error(L('Microphone is not available on this device.', 'الميكروفون غير متاح على هذا الجهاز.')));
    }
  };

  const drillStop = async () => {
    const rec = recRef.current;
    recRef.current = null;
    if (!rec) { setDrill(null); return; }
    setDrill({ phase: 'checking' });
    try {
      const audio = await rec.stop();
      const heardText = await transcribe(audio, 'en');
      setDrill(checkWordAttempt(word, heardText));
    } catch (error) {
      setDrill(null);
      aiError(error);
    }
  };

  const canDrill = aiAvailable() && recordingSupported();

  // Listening goes through the HOST's audio when the card was opened
  // from one (the video cue in the player, or the page's speakLine) —
  // the card's own voice is only the fallback. A host/fallback return
  // of false means no speech on this phone: show the note below rather
  // than leaving a silently dead tap.
  const hearWord = () => setHearErr(speakWord(word, 0.55) === false);
  const hearSentence = () => {
    const played = fix.onHearSentence ? fix.onHearSentence() : speakWord(fix.sentence, 0.85);
    setHearErr(played === false);
  };

  return (
    <Sheet open onClose={onClose} title={L('Fix this word', 'صحّح هذه الكلمة')}>
      <div dir="ltr" className="flex items-end justify-center gap-3 pt-1">
        <p className="text-4xl font-extrabold" lang="en">{word}</p>
        <button
          onClick={hearWord}
          className="mb-1 flex h-11 w-11 items-center justify-center rounded-full bg-brand-900 text-white dark:bg-white dark:text-brand-900"
          aria-label={L(`Hear the word ${word}`, `اسمع كلمة ${word}`)}
        >
          <Volume2 size={19} />
        </button>
      </div>
      <button
        onClick={hearSentence}
        className="mx-auto flex items-center gap-1.5 rounded-full bg-brand-900/5 px-3.5 py-2 text-sm font-bold dark:bg-white/10"
      >
        <Volume2 size={15} /> {L('Hear it in the sentence', 'اسمعها في الجملة')}
      </button>
      {hearErr && (
        <p className="mt-2 text-center text-sm font-bold text-red-600">
          {L('The device voice is not available on this phone — check the text-to-speech settings.', 'صوت الجهاز غير متاح على هذا الهاتف — تحقق من إعدادات تحويل النص إلى كلام.')}
        </p>
      )}

      <div className="rounded-2xl bg-brand-900/5 p-3 text-center dark:bg-white/5">
        {!heardKnown ? (
          <p className="muted text-sm">{L('This attempt was saved before the app kept what you said — record the line again to see it here.', 'حُفظت هذه المحاولة قبل أن يحتفظ التطبيق بما قلته — سجّل الجملة مجدداً لتراه هنا.')}</p>
        ) : heard ? (
          <p className="text-sm">
            {L('You said:', 'أنت قلت:')} <b dir="ltr" lang="en" className="text-base text-red-700 dark:text-red-300">{heard}</b>
          </p>
        ) : (
          <p className="text-sm font-bold text-red-700 dark:text-red-300">{L('Not said — the word was skipped', 'لم تُنطق — تم تخطي الكلمة')}</p>
        )}
        {reason && (
          <p className="muted mt-1.5 text-sm leading-relaxed">
            {{
              missing: L('The word never came out. Slow the line down and watch for it.', 'الكلمة لم تخرج أبداً. أبطئ الجملة وانتبه لها.'),
              number: L(`You said “${reason.heard}” — the same number in its other form. Digits and number words count as the same word here.`, `قلت «${reason.heard}» — وهو الرقم نفسه بصيغته الأخرى. الأرقام والكلمات العددية تُحسب كلمة واحدة هنا.`),
              form: L(`You said “${reason.heard}” — a different form of the same word. This sentence needs “${reason.target}”.`, `قلت «${reason.heard}» — وهي صيغة أخرى من الكلمة نفسها. هذه الجملة تحتاج «${reason.target}».`),
              close: L(`So close — you said “${reason.heard}”. Listen to the small difference.`, `قريب جداً — قلت «${reason.heard}». استمع إلى الفرق الصغير.`),
              wrong: L(`You said “${reason.heard}” — a different word entirely.`, `قلت «${reason.heard}» — وهي كلمة مختلفة تماماً.`),
            }[reason.kind]}
          </p>
        )}
      </div>

      <button
        onClick={() => saveWord(word)}
        className="flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-extrabold text-white"
        style={{ background: '#4B5FC4' }}
      >
        <Bookmark size={15} /> {L('Save to word bank', 'احفظها في بنك الكلمات')}
      </button>

      <div className="rounded-2xl border border-brand-900/10 p-3 dark:border-white/10">
        <p className="flex items-center gap-1.5 font-extrabold">
          <Sparkles size={16} style={{ color: '#4B5FC4' }} /> {L('Explain with AI', 'اشرح بالذكاء الاصطناعي')}
        </p>
        {!aiAvailable() ? (
          <div className="mt-2"><AiSetupNote /></div>
        ) : ai?.state === 'done' ? (
          <div className="mt-2 space-y-2">
            <span className="inline-block rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-extrabold text-indigo-900 dark:bg-indigo-500/20 dark:text-indigo-100">
              {L(TYPE_LABELS[ai.data.type][0], TYPE_LABELS[ai.data.type][1])}
            </span>
            {ai.data.explanation && <p className="leading-relaxed">{ai.data.explanation}</p>}
            {ai.data.correction && (
              <p className="text-sm">{L('Correct:', 'الصحيح:')} <b dir="ltr" lang="en">{ai.data.correction}</b></p>
            )}
            {ai.data.example && (
              <p className="muted flex items-start gap-1.5 text-sm">
                <span className="flex-1" dir="ltr" lang="en">{ai.data.example}</span>
                <button onClick={() => setHearErr(speakWord(ai.data.example, 0.85) === false)} className="shrink-0" aria-label={L('Hear the example', 'اسمع المثال')}>
                  <Volume2 size={15} />
                </button>
              </p>
            )}
            {ai.data.tip && <p className="text-sm">💡 {ai.data.tip}</p>}
          </div>
        ) : (
          <button
            onClick={explain}
            disabled={ai?.state === 'loading'}
            className="btn-soft mt-2 w-full disabled:opacity-50"
          >
            {ai?.state === 'loading' ? L('Asking the AI…', 'جارٍ سؤال الذكاء الاصطناعي…') : ai?.state === 'error' ? L('Try again', 'حاول مجدداً') : L('Explain my mistake', 'اشرح خطئي')}
          </button>
        )}
      </div>

      <div className="rounded-2xl border border-brand-900/10 p-3 dark:border-white/10">
        <p className="font-extrabold">🎙️ {L('Say the word', 'قُل الكلمة')}</p>
        {!canDrill ? (
          <p className="muted mt-1 text-sm">{L('The drill needs the microphone and your AI key (for transcription).', 'يحتاج التمرين الميكروفون ومفتاح الذكاء الاصطناعي (للتحويل إلى نص).')}</p>
        ) : drill?.phase === 'recording' ? (
          <button onClick={drillStop} className="mt-2 flex w-full animate-pulse items-center justify-center gap-2 rounded-full bg-red-600 px-4 py-2.5 text-sm font-extrabold text-white">
            <Square size={15} /> {L(`Recording… say “${word}”`, `جارٍ التسجيل… قُل «${word}»`)}
          </button>
        ) : drill?.phase === 'checking' ? (
          <p className="muted mt-2 text-center text-sm font-bold">{L('Checking…', 'جارٍ التحقق…')}</p>
        ) : (
          <>
            <button
              onClick={drillRecord}
              className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-extrabold text-white"
              style={{ background: '#D9622B' }}
            >
              <Mic size={15} /> {L('Record yourself saying it', 'سجّل نفسك وأنت تقولها')}
            </button>
            {drill && (
              drill.ok ? (
                <p className="mt-2 flex items-center justify-center gap-1.5 text-center font-extrabold" style={{ color: '#2F7D4F' }}>
                  <Check size={16} /> {L('You said it right!', 'نطقتها صح!')}
                </p>
              ) : (
                <p className="mt-2 flex items-center justify-center gap-1.5 text-center text-sm font-bold text-red-600">
                  <X size={15} />
                  {drill.heard
                    ? L(`Heard: “${drill.heard}” — try again`, `سمعت: «${drill.heard}» — حاول مجدداً`)
                    : L('Nothing was heard — try again', 'لم يُسمع شيء — حاول مجدداً')}
                </p>
              )
            )}
          </>
        )}
      </div>
    </Sheet>
  );
}
