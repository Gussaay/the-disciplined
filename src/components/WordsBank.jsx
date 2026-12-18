// My Words Bank: words saved from the videos, lessons and corrections.
// The meaning and an example are fetched from the AI once, when the word
// is saved, and cached on the entry — reviews then work offline on the
// ladder in lib/wordBank.js, the one store and schedule the whole English
// section uses (boxes 0–6, due again in 1 / 2 / 4 / 7 / 15 / 30 days).
import { useState } from 'react';
import { Bookmark, BookmarkCheck, Sparkles, Trash2, Volume2 } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Section, useToast } from './ui';
import { useAiError } from './Ai';
import { aiAvailable, askAI } from '../lib/ai';
import { readWordMeaning, wordMeaningPrompt } from '../lib/aiPrompts';
import { addWord, bankId, dueWords, removeWord, reviewWord, withMeaning } from '../lib/wordBank';
import { dayKey } from '../lib/dates';

const EMPTY_ARR = [];
const COLOR = '#4B5FC4';

let wordSpeakTimer = null;

/** Splits text into utterance-sized chunks (≤180 chars, preferring
 *  sentence/clause boundaries): long single utterances are silently
 *  dropped by some Android WebView TTS engines, short queued ones are
 *  not. A single word always comes back as exactly one chunk. */
function textChunks(text, limit = 180) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const parts = clean.match(/[^.!?;:,]+[.!?;:,]*/g) || [clean];
  const chunks = [];
  let cur = '';
  for (const raw of parts) {
    const part = raw.trim();
    if (!part) continue;
    if ((cur ? `${cur} ${part}` : part).length <= limit) {
      cur = cur ? `${cur} ${part}` : part;
      continue;
    }
    if (cur) chunks.push(cur);
    if (part.length <= limit) { cur = part; continue; }
    let rest = part;
    while (rest.length > limit) {
      let cut = rest.lastIndexOf(' ', limit);
      if (cut < 40) cut = limit;
      chunks.push(rest.slice(0, cut).trim());
      rest = rest.slice(cut).trim();
    }
    cur = rest;
  }
  if (cur) chunks.push(cur);
  return chunks;
}

/** Speaks one word (or a line) with the device voice; false when
 *  speech is unavailable. Mirrors speakLine's Android fixes: a busy
 *  synth gets a beat after cancel() so the utterance is not dropped,
 *  and an English voice is chosen explicitly when one exists. Long
 *  text is queued in chunks (see textChunks). */
export function speakWord(text, rate = 0.85) {
  try {
    const synth = window.speechSynthesis;
    if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return false;
    const chunks = textChunks(text);
    if (!chunks.length) return false;
    const vs = synth.getVoices() || [];
    const voice = vs.find((v) => /^en[-_]gb/i.test(v.lang || '')) || vs.find((v) => /^en/i.test(v.lang || ''));
    const speakAll = () => {
      for (const c of chunks) {
        const u = new SpeechSynthesisUtterance(c);
        u.lang = 'en-GB';
        u.rate = rate;
        if (voice) u.voice = voice;
        try { synth.speak(u); } catch { /* already reported as queued */ }
      }
    };
    if (wordSpeakTimer) { clearTimeout(wordSpeakTimer); wordSpeakTimer = null; }
    if (synth.speaking || synth.pending) {
      synth.cancel();
      wordSpeakTimer = setTimeout(() => {
        wordSpeakTimer = null;
        speakAll();
      }, 80);
    } else {
      speakAll();
    }
    return true;
  } catch { return false; }
}

const cleanWord = (raw) => String(raw || '').replace(/[^A-Za-z'-]/g, '').trim();

/** Fetches and caches the meaning of one bank entry, when AI is on. */
async function fetchMeaning(setBank, word) {
  try {
    const meaning = readWordMeaning(await askAI({ ...wordMeaningPrompt(word), json: true }));
    setBank((cur) => withMeaning(cur, bankId(word), meaning));
  } catch { /* the entry stays blank; it can be fetched again from the bank */ }
}

/** Returns save(word): adds the word to the bank and fetches its meaning. */
export function useSaveWord() {
  const { L } = useLang();
  const toast = useToast();
  const [, setBank] = useStore('wordBank', EMPTY_ARR);
  return (raw) => {
    const word = cleanWord(raw);
    if (!word) return;
    let added = false;
    setBank((cur) => {
      const next = addWord(cur, word);
      added = next !== cur;
      return next;
    });
    if (!added) {
      toast(L(`“${word}” is already in your word bank`, `«${word}» موجودة أصلاً في بنك كلماتك`));
      return;
    }
    toast(L(`Saved “${word}” to your word bank`, `حُفظت «${word}» في بنك كلماتك`));
    if (aiAvailable()) fetchMeaning(setBank, word);
  };
}

/** The little bookmark button that saves a word from wherever it appears. */
export function SaveWordButton({ word, className = '' }) {
  const { L } = useLang();
  const save = useSaveWord();
  const [bank] = useStore('wordBank', EMPTY_ARR);
  const saved = bank.some((e) => e.id === bankId(cleanWord(word)));
  return (
    <button
      type="button"
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-900/5 dark:bg-white/10 ${className}`}
      style={saved ? { color: COLOR } : undefined}
      aria-label={L(`Save the word ${word} to your word bank`, `احفظ كلمة ${word} في بنك الكلمات`)}
      onClick={(e) => { e.stopPropagation(); save(word); }}
    >
      {saved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
    </button>
  );
}

export default function WordsBankSection() {
  const { L } = useLang();
  const aiError = useAiError();
  const toast = useToast();
  const [bank, setBank] = useStore('wordBank', EMPTY_ARR);
  const [shown, setShown] = useState(false);
  const [fetching, setFetching] = useState(false);
  const today = dayKey();

  const due = dueWords(bank, today);
  const card = due[0];

  const answer = (known) => {
    setBank((cur) => cur.map((e) => (e.id === card.id ? reviewWord(e, known, today) : e)));
    setShown(false);
  };

  const fetchFor = async (entry) => {
    setFetching(true);
    try {
      const meaning = readWordMeaning(await askAI({ ...wordMeaningPrompt(entry.word), json: true }));
      setBank((cur) => withMeaning(cur, entry.id, meaning));
    } catch (error) {
      aiError(error);
    } finally {
      setFetching(false);
    }
  };

  return (
    <Section title={L('My words bank · saved from videos', 'بنك كلماتي · محفوظة من الفيديوهات')}>
      {!bank.length ? (
        <div className="card text-center">
          <p className="text-3xl" aria-hidden>🔖</p>
          <p className="font-bold">{L('No saved words yet', 'لا كلمات محفوظة بعد')}</p>
          <p className="muted text-sm">
            {L('Tap a word in a video line, or the bookmark next to a word you missed, and it lands here with its meaning — then it joins your daily reviews.', 'انقر أي كلمة في سطر من فيديو، أو علامة الحفظ بجانب كلمة أخطأت فيها، وستصل إلى هنا بمعناها — ثم تنضم إلى مراجعاتك اليومية.')}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-2 text-center">
            {[[due.length, L('due today', 'مستحقة اليوم')], [bank.length, L('words saved', 'كلمات محفوظة')]].map(([value, label]) => (
              <div key={label} className="card !p-3">
                <p className="tabular text-2xl font-extrabold" style={{ color: COLOR }}>{value}</p>
                <p className="muted text-xs">{label}</p>
              </div>
            ))}
          </div>

          {card ? (
            <div className="card space-y-4 text-center">
              <p className="muted text-sm">{L(`${due.length} to review`, `${due.length} للمراجعة`)}</p>
              <div className="flex items-center justify-center gap-2" dir="ltr">
                <p className="text-3xl font-extrabold" lang="en">{card.word}</p>
                <button className="muted flex h-11 w-11 items-center justify-center" aria-label={L('Listen', 'استمع')} onClick={() => speakWord(card.word)}>
                  <Volume2 size={20} />
                </button>
              </div>
              {shown ? (
                <>
                  {card.meaning
                    ? <p className="text-2xl font-bold" lang="ar" dir="rtl">{card.meaning}</p>
                    : (
                      <button className="btn-soft mx-auto" disabled={fetching || !aiAvailable()} onClick={() => fetchFor(card)}>
                        <Sparkles size={16} /> {fetching ? L('Fetching…', 'جارٍ الجلب…') : L('Fetch the meaning', 'اجلب المعنى')}
                      </button>
                    )}
                  {card.example && <p className="muted text-sm" dir="ltr" lang="en">{card.example}</p>}
                  <div className="grid grid-cols-2 gap-2">
                    <button className="btn-danger" onClick={() => answer(false)}>{L('Still learning', 'ما زلت أتعلمها')}</button>
                    <button className="btn text-white" style={{ background: COLOR }} onClick={() => answer(true)}>{L('I know it', 'أعرفها')}</button>
                  </div>
                </>
              ) : (
                <button className="btn-soft w-full" onClick={() => setShown(true)}>{L('Show the meaning', 'أظهر المعنى')}</button>
              )}
            </div>
          ) : (
            <div className="card text-center">
              <p className="text-3xl" aria-hidden>✅</p>
              <p className="font-bold">{L('No bank words due now', 'لا كلمات مستحقة الآن')}</p>
              <p className="muted text-sm">{L('Words come back on their schedule: 1, 2, 4, 7, then 15 days.', 'تعود الكلمات في مواعيدها: 1، 2، 4، 7، ثم 15 يوماً.')}</p>
            </div>
          )}

          <div className="card divide-y divide-brand-900/10 !py-0 dark:divide-white/10">
            {bank.map((e) => (
              <div key={e.id} className="flex items-center gap-2 py-2.5">
                <button className="muted flex h-10 w-10 shrink-0 items-center justify-center" aria-label={L('Listen', 'استمع')} onClick={() => speakWord(e.word)}>
                  <Volume2 size={18} />
                </button>
                <div className="min-w-0 flex-1">
                  <p>
                    <b lang="en" dir="ltr">{e.word}</b>
                    {e.meaning && <> <span className="muted">·</span> <span lang="ar">{e.meaning}</span></>}
                  </p>
                  <p className="muted text-xs">
                    <span aria-hidden>{'●'.repeat(Math.max(0, e.box))}{'○'.repeat(Math.max(0, 5 - e.box))}</span>{' '}
                    {e.dueAt <= today ? L('due now', 'مستحقة الآن') : L(`due ${e.dueAt}`, `تستحق ${e.dueAt}`)}
                  </p>
                </div>
                <button
                  className="muted flex h-10 w-10 shrink-0 items-center justify-center"
                  aria-label={L(`Remove ${e.word}`, `احذف ${e.word}`)}
                  onClick={() => { setBank(removeWord(bank, e.id)); toast(L('Removed from your bank', 'حُذفت من بنكك')); }}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </Section>
  );
}
