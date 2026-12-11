// Speaking practice, two ways:
//   Coach — a daily topic with three questions; answer by voice or
//     typing, and the AI returns grammar fixes, better word choices and
//     a model answer you can shadow line by line.
//   Conversation — pick an everyday situation and role-play it with an
//     AI partner; at the end the AI reviews your turns and lists the
//     mistakes that matter.
// Both run on the section's usual plumbing: record → transcribe, askAI
// with strict-JSON prompts (lib/aiPrompts.js), speakLine to listen, and
// ShadowPractice for shadowing. Attempts are kept in the synced
// `speakingLog` store and shown on the Progress tab. Without an AI key
// the sections explain themselves and stay harmless.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Flag, Mic, RotateCcw, Send, Sparkles, Square, Volume2 } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Section, Segmented } from './ui';
import { AiSetupNote, useAiError } from './Ai';
import { aiAvailable, askAI, transcribe } from '../lib/ai';
import { recordingSupported, startRecording } from '../lib/voice';
import {
  chatReviewPrompt, coachFeedbackPrompt, conversationSystem, readChatReview, readCoachFeedback,
} from '../lib/aiPrompts';
import { splitSentences, topicForDate } from '../lib/coach';
import { characterById, DEFAULT_CHARACTER_ID, reactionForFeedback } from '../lib/characters';
import { dayKey } from '../lib/dates';
import { TOPICS } from '../data/coachTopics';
import { SITUATIONS } from '../data/situations';
import ShadowPractice from './ShadowPractice';
import { speakLine } from './ShadowStudio';
import TalkingCharacter, { CharacterPicker, speakInCharacter, stopCharacterSpeech } from './TalkingCharacter';
import CallPractice from './CallPractice';

const EMPTY_LOG = { coach: [], chats: [] };
const COLOR = '#4B5FC4';

/** Record → transcribe, as a small state machine shared by both parts. */
function useVoiceInput() {
  const { L } = useLang();
  const [phase, setPhase] = useState('idle'); // idle | recording | busy
  const [err, setErr] = useState('');
  const recRef = useRef(null);

  const start = async () => {
    setErr('');
    try {
      recRef.current = await startRecording();
      setPhase('recording');
    } catch {
      setErr(L('Microphone is not available on this device.', 'الميكروفون غير متاح على هذا الجهاز.'));
    }
  };

  const stop = async () => {
    const rec = recRef.current;
    recRef.current = null;
    if (!rec) { setPhase('idle'); return null; }
    setPhase('busy');
    try {
      const audio = await rec.stop();
      return await transcribe(audio, 'en');
    } catch (e) {
      setErr(e?.message || L('Could not hear that. Try again.', 'تعذّر سماع ذلك. حاول مجدداً.'));
      return null;
    } finally {
      setPhase('idle');
    }
  };

  return { phase, err, start, stop, canRecord: aiAvailable() && recordingSupported() };
}

function MicButton({ voice, onText, label }) {
  const { L } = useLang();
  if (!voice.canRecord) return null;
  const toggle = async () => {
    if (voice.phase === 'recording') {
      const text = await voice.stop();
      if (text) onText(text);
    } else {
      voice.start();
    }
  };
  return (
    <button
      onClick={toggle}
      disabled={voice.phase === 'busy'}
      className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-extrabold text-white disabled:opacity-50 ${voice.phase === 'recording' ? 'animate-pulse bg-red-600' : ''}`}
      style={voice.phase === 'recording' ? undefined : { background: '#D9622B' }}
      aria-label={label}
    >
      {voice.phase === 'recording' ? <Square size={15} /> : <Mic size={16} />}
      {voice.phase === 'recording' ? L('Stop', 'أوقف') : voice.phase === 'busy' ? L('Listening…', 'جارٍ السماع…') : L('Speak', 'تحدّث')}
    </button>
  );
}

function Coach({ english, character }) {
  const { L, pick } = useLang();
  const aiError = useAiError();
  const [, setLog] = useStore('speakingLog', EMPTY_LOG);
  const topic = useMemo(() => topicForDate(TOPICS, new Date()), []);
  const [q, setQ] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [busy, setBusy] = useState(false);
  const [asking, setAsking] = useState(false);
  const [shadowIdx, setShadowIdx] = useState(0);
  const voice = useVoiceInput();
  const question = topic.questions[q];
  const modelSentences = useMemo(() => (feedback ? splitSentences(feedback.model) : []), [feedback]);
  // The coach's face: thinking while the AI marks the answer, talking
  // while it asks the question, then happy or encouraging at the result.
  const charState = busy ? 'thinking' : asking ? 'speaking' : feedback ? reactionForFeedback(feedback.fixes.length) : 'idle';
  const hearQuestion = () => {
    setAsking(true);
    speakInCharacter(question, { character, onEnd: () => setAsking(false) });
  };

  const getFeedback = async () => {
    setBusy(true);
    setFeedback(null);
    try {
      const fb = readCoachFeedback(await askAI({
        ...coachFeedbackPrompt({ topic: topic.title.en, question, answer: answer.trim(), level: english.level }),
        json: true,
      }));
      setFeedback(fb);
      setShadowIdx(0);
      setLog((cur) => {
        const base = cur && typeof cur === 'object' ? cur : EMPTY_LOG;
        return {
          ...base,
          coach: [...(base.coach || []), { at: dayKey(), topicId: topic.id, question, answer: answer.trim(), fixes: fb.fixes.length }].slice(-50),
        };
      });
    } catch (error) {
      aiError(error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="card space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <p className="eyebrow">{L('Today’s topic', 'موضوع اليوم')}</p>
          <span className="chip text-xs" style={{ background: COLOR, color: '#fff' }}>{english.level}</span>
        </div>
        <p className="text-xl font-extrabold" dir="ltr" lang="en">{topic.title.en}</p>
        <div>
          <p className="eyebrow mb-1">{L('Useful words', 'كلمات مفيدة')}</p>
          <div className="flex flex-wrap gap-1.5">
            {topic.words.map((w) => (
              <button key={w.w} className="chip text-xs" onClick={() => speakLine(w.w, 0.8)}>
                <b dir="ltr" lang="en">{w.w}</b> · {w.ar} <Volume2 size={12} />
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow mb-1">{L('Pick a question and answer it aloud', 'اختر سؤالاً وأجب عنه بصوت عالٍ')}</p>
          <div className="space-y-1.5">
            {topic.questions.map((text, i) => (
              <button
                key={i}
                onClick={() => { setQ(i); setFeedback(null); }}
                aria-pressed={q === i}
                className={`block w-full rounded-xl px-3 py-2 text-start text-[15px] font-bold ${q === i ? 'text-white' : 'bg-brand-900/5 dark:bg-white/5'}`}
                style={q === i ? { background: COLOR } : undefined}
                dir="ltr" lang="en"
              >
                {text}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card space-y-3">
        <div className="flex items-center gap-3">
          <TalkingCharacter character={character} state={charState} size={64} />
          <div className="min-w-0 flex-1">
            <p className="font-extrabold">{pick(character.name)} {L('is coaching you', 'يدرّبك')}</p>
            <p className="muted truncate text-sm" dir="ltr" lang="en">{question}</p>
          </div>
          <button className="btn-soft shrink-0 !px-3" onClick={hearQuestion} aria-label={L('Hear the question', 'اسمع السؤال')}>
            <Volume2 size={16} /> {L('Hear it', 'اسمعه')}
          </button>
        </div>
        <textarea
          className="input min-h-[110px]"
          dir="ltr" lang="en"
          placeholder={L('Your answer appears here — speak it or type it…', 'يظهر جوابك هنا — قُله أو اكتبه…')}
          aria-label={L('Your answer', 'جوابك')}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />
        <div className="flex flex-wrap items-center gap-2">
          <MicButton voice={voice} onText={setAnswer} label={L('Answer by voice', 'أجب بصوتك')} />
          <button
            className="btn-primary flex-1"
            disabled={busy || !aiAvailable() || answer.trim().length < 8}
            onClick={getFeedback}
          >
            <Sparkles size={17} /> {busy ? L('Thinking…', 'جارٍ التفكير…') : L('Get feedback', 'احصل على التقييم')}
          </button>
        </div>
        {voice.phase === 'recording' && <p className="text-sm font-bold text-red-600">{L('Recording… answer the question, then tap Stop.', 'جارٍ التسجيل… أجب عن السؤال ثم اضغط أوقف.')}</p>}
        {voice.err && <p className="text-sm font-bold text-red-600">{voice.err}</p>}
        {!aiAvailable() && <AiSetupNote />}
      </div>

      {feedback && (
        <>
          <div className="card flex items-center gap-3 !p-3">
            <TalkingCharacter character={character} state={reactionForFeedback(feedback.fixes.length)} size={56} />
            <p className="text-sm font-bold leading-relaxed">
              {feedback.fixes.length === 0
                ? L(`${character.name.en} says: excellent — no grammar fixes needed!`, `${character.name.ar} يقول: ممتاز — لا حاجة لأي تصحيحات قواعد!`)
                : feedback.fixes.length <= 2
                  ? L(`${character.name.en} says: very good — just a couple of small fixes below.`, `${character.name.ar} يقول: جيد جداً — مجرد تصحيحين صغيرين بالأسفل.`)
                  : L(`${character.name.en} says: good effort — let’s polish these points together.`, `${character.name.ar} يقول: محاولة جيدة — لنحسّن هذه النقاط معاً.`)}
            </p>
          </div>
          {feedback.fixes.length > 0 && (
            <Section title={L('Grammar fixes', 'تصحيحات القواعد')}>
              <div className="space-y-2">
                {feedback.fixes.map((f, i) => (
                  <div key={i} className="card !p-3 text-sm">
                    <p dir="ltr" lang="en"><span className="text-red-600 line-through dark:text-red-400">{f.wrong}</span> → <b className="text-brand-700 dark:text-brand-200">{f.right}</b></p>
                  </div>
                ))}
              </div>
            </Section>
          )}
          {feedback.words.length > 0 && (
            <Section title={L('Better word choices', 'كلمات أفضل')}>
              <div className="card flex flex-wrap gap-1.5">
                {feedback.words.map((w, i) => (
                  <span key={i} className="chip text-xs" dir="ltr" lang="en">
                    {w.said && <>{w.said} → </>}<b>{w.better}</b>
                  </span>
                ))}
              </div>
            </Section>
          )}
          <Section title={L('A model answer — shadow it', 'إجابة نموذجية — حاكِها')}>
            <div className="card" dir="ltr">
              <p className="leading-relaxed" lang="en">{feedback.model}</p>
            </div>
            {modelSentences.length > 0 && (
              <ShadowPractice
                items={modelSentences.map((text) => ({ text }))}
                scoreKey={`coach-${topic.id}-${q}`}
                index={shadowIdx}
                onIndex={setShadowIdx}
                onPlay={(i, speed) => speakLine(modelSentences[i], speed)}
                trackDifficult={false}
              />
            )}
          </Section>
        </>
      )}
    </>
  );
}

function Conversation({ english, character }) {
  const { L, pick, lang } = useLang();
  const aiError = useAiError();
  const [, setLog] = useStore('speakingLog', EMPTY_LOG);
  const [situation, setSituation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [review, setReview] = useState(null);
  const [talking, setTalking] = useState(false);
  const voice = useVoiceInput();
  const endRef = useRef(null);
  const myTurns = messages.filter((m) => m.role === 'user').length;
  // The partner IS the chosen character: thinking while the AI composes
  // its reply, mouth moving while its line is spoken aloud.
  const charState = busy ? 'thinking' : talking ? 'speaking' : 'idle';

  useEffect(() => () => stopCharacterSpeech(), []);

  const speakPartner = (line) => {
    setTalking(true);
    speakInCharacter(line, { character, speed: 0.95, onEnd: () => setTalking(false) });
  };

  const start = (s) => {
    setSituation(s);
    setMessages([{ role: 'assistant', text: s.opener }]);
    setReview(null);
    setText('');
    speakPartner(s.opener);
  };

  const send = async () => {
    const mine = text.trim();
    if (!mine || busy || !situation) return;
    const next = [...messages, { role: 'user', text: mine }];
    setMessages(next);
    setText('');
    setBusy(true);
    try {
      const reply = await askAI({ system: conversationSystem(situation, english.level), messages: next.slice(-14) });
      setMessages([...next, { role: 'assistant', text: reply }]);
      speakPartner(reply);
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    } catch (error) {
      aiError(error);
      setMessages(messages);
      setText(mine);
    } finally {
      setBusy(false);
    }
  };

  const finish = async () => {
    setBusy(true);
    try {
      const r = readChatReview(await askAI({ ...chatReviewPrompt(messages, english.level, lang), json: true }));
      setReview(r);
      setLog((cur) => {
        const base = cur && typeof cur === 'object' ? cur : EMPTY_LOG;
        return {
          ...base,
          chats: [...(base.chats || []), { at: dayKey(), situationId: situation.id, turns: myTurns, summary: r.summary, corrections: r.corrections.length }].slice(-50),
        };
      });
    } catch (error) {
      aiError(error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="flex flex-wrap gap-1.5">
        {SITUATIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => start(s)}
            aria-pressed={situation?.id === s.id}
            className={`chip text-xs ${situation?.id === s.id ? 'text-white' : ''}`}
            style={situation?.id === s.id ? { background: COLOR } : undefined}
          >
            {pick(s.title)}
          </button>
        ))}
      </div>

      {!situation ? (
        <div className="card flex items-center gap-3 text-sm">
          <TalkingCharacter character={character} size={64} state="happy" />
          <div>
            <p className="font-bold">{L('Role-play a real situation', 'مثّل موقفاً حقيقياً')}</p>
            <p className="muted mt-1">{L(`Pick a situation above. ${character.name.en} starts and speaks to you; answer by voice or typing. When you finish, you get a review of your mistakes.`, `اختر موقفاً من الأعلى. يبدأ ${character.name.ar} ويتحدث إليك؛ أجب بصوتك أو بالكتابة. وعندما تنتهي تحصل على مراجعة لأخطائك.`)}</p>
          </div>
        </div>
      ) : (
        <>
          <div className="card flex items-center gap-3 !p-3 text-sm">
            <TalkingCharacter character={character} state={charState} size={60} />
            <div className="min-w-0 flex-1">
              <p className="font-bold">{pick(character.name)} · {pick(situation.title)}</p>
              <p className="muted">{L('Your goal:', 'هدفك:')} {pick(situation.goal)}</p>
              <p className="muted text-xs">
                {charState === 'thinking' ? L('Thinking…', 'يفكّر…') : charState === 'speaking' ? L('Speaking…', 'يتحدث…') : L('Listening to you', 'يستمع إليك')}
              </p>
            </div>
          </div>
          <div className="space-y-2">
            {messages.map((m, i) => (
              <div key={i} dir="ltr" className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-[15px] leading-relaxed ${m.role === 'user' ? 'text-white' : 'bg-white dark:bg-[#12201F]'}`}
                  style={m.role === 'user' ? { background: COLOR } : undefined}
                  dir="auto"
                >
                  {m.text}
                  {m.role === 'assistant' && (
                    <button className="muted ms-1 inline-flex align-middle" aria-label={L('Listen', 'استمع')} onClick={() => speakPartner(m.text)}>
                      <Volume2 size={16} />
                    </button>
                  )}
                </div>
              </div>
            ))}
            {busy && <p className="muted text-sm">{L('Your partner is replying…', 'شريكك يرد…')}</p>}
            <div ref={endRef} />
          </div>

          {review ? (
            <div className="space-y-3">
              <div className="card">
                <p className="eyebrow">{L('Your review', 'مراجعتك')}</p>
                {review.summary && <p className="mt-1 font-bold leading-relaxed">{review.summary}</p>}
              </div>
              {review.corrections.map((c, i) => (
                <div key={i} className="card !p-3 text-sm">
                  <p dir="ltr" lang="en"><span className="text-red-600 line-through dark:text-red-400">{c.wrong}</span> → <b className="text-brand-700 dark:text-brand-200">{c.right}</b></p>
                  {c.why && <p className="muted mt-1">{c.why}</p>}
                </div>
              ))}
              <button className="btn-soft w-full" onClick={() => start(situation)}>
                <RotateCcw size={16} /> {L('Practise this situation again', 'تدرّب على هذا الموقف مجدداً')}
              </button>
            </div>
          ) : (
            <>
              <div className="flex gap-2">
                <input
                  className="input" dir="ltr" lang="en" placeholder="Reply in English…" aria-label={L('Your reply', 'ردك')}
                  value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()}
                />
                <button className="btn text-white" style={{ background: COLOR }} disabled={busy || !text.trim() || !aiAvailable()} onClick={send} aria-label={L('Send', 'إرسال')}>
                  <Send size={18} className="flip-rtl" />
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <MicButton voice={voice} onText={setText} label={L('Reply by voice', 'رُد بصوتك')} />
                <button className="btn-soft flex-1" disabled={busy || myTurns < 2 || !aiAvailable()} onClick={finish}>
                  <Flag size={16} /> {L('Finish & review my mistakes', 'أنهِ وراجع أخطائي')}
                </button>
              </div>
              {voice.phase === 'recording' && <p className="text-sm font-bold text-red-600">{L('Recording… speak your reply, then tap Stop.', 'جارٍ التسجيل… قُل ردك ثم اضغط أوقف.')}</p>}
              {voice.err && <p className="text-sm font-bold text-red-600">{voice.err}</p>}
              {!aiAvailable() && <AiSetupNote />}
            </>
          )}
        </>
      )}
    </>
  );
}

export default function Speaking({ english }) {
  const { L, pick } = useLang();
  const [mode, setMode] = useState('coach');
  const [charId, setCharId] = useStore('engCharacter', DEFAULT_CHARACTER_ID);
  const character = characterById(charId);
  return (
    <>
      <div className="card flex flex-wrap items-center gap-3 !py-3">
        <div className="min-w-0 flex-1">
          <p className="font-extrabold">{L('Your speaking partner', 'شريكك في المحادثة')}</p>
          <p className="muted text-sm">
            {L(`${pick(character.name)} coaches you, chats with you and examines you in IELTS. Pick once — the same partner appears everywhere.`, `${pick(character.name)} يدرّبك ويحادثك ويمتحنك في الآيلتس. اختر مرة واحدة — نفس الشريك يظهر في كل مكان.`)}
          </p>
        </div>
        <CharacterPicker value={charId} onChange={setCharId} />
      </div>
      <Segmented
        value={mode}
        onChange={setMode}
        options={[
          { value: 'coach', label: L('Speaking coach', 'مدرب المحادثة'), icon: '🎙️' },
          { value: 'chat', label: L('Conversation', 'محادثة'), icon: '💬' },
          { value: 'call', label: L('Practice call', 'مكالمة تدريب'), icon: '📞' },
        ]}
      />
      {mode === 'coach' ? <Coach english={english} character={character} /> : mode === 'call' ? <CallPractice english={english} character={character} /> : <Conversation english={english} character={character} />}
    </>
  );
}
