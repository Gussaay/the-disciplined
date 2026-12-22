import { useRef, useState } from 'react';
import { BookmarkPlus, Camera, MessagesSquare, Plane, Volume2 } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Section, useToast } from './ui';
import { askAI } from '../lib/ai';
import { addWords } from '../lib/wordBank';
import { tinyLessonPrompt, readTinyLesson, slangPrompt, readSlang, wordCamPrompt, readWordCam } from '../lib/lifeLessons';
import { uid } from '../lib/dates';
import { speakOffline } from '../lib/offlineVoice';

const EMPTY = [];

let offlineOn = false;
export function setOfflineVoice(on) { offlineOn = !!on; }

function deviceSpeak(text) {
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  } catch { /* no speech on this device */ }
}

function speak(text) {
  if (offlineOn) {
    speakOffline(text).catch(() => deviceSpeak(text));
  } else {
    deviceSpeak(text);
  }
}

function Listen({ text }) {
  return (
    <button className="muted shrink-0 p-1" aria-label="Listen" onClick={() => speak(text)}>
      <Volume2 size={17} />
    </button>
  );
}

export default function LifeLessons({ english }) {
  const { L } = useLang();
  const toast = useToast();
  const level = english?.level || 'B2';
  const [bank, setBank] = useStore('wordBank', EMPTY);
  const [saved, setSaved] = useStore('lifeLessons', EMPTY);
  const [situation, setSituation] = useState('');
  const [lesson, setLesson] = useState(null);
  const [topic, setTopic] = useState('');
  const [slang, setSlang] = useState(null);
  const [objects, setObjects] = useState(null);
  const [busy, setBusy] = useState('');
  const [offline, setOffline] = useStore('offlineVoice', false);
  setOfflineVoice(offline);
  const fileRef = useRef(null);

  const run = async (kind, fn) => {
    setBusy(kind);
    try { await fn(); } catch (e) {
      toast(e?.message || L('AI is not set up yet. Add a key in Settings.', 'الذكاء الاصطناعي غير مهيأ بعد. أضف مفتاحاً في الإعدادات.'));
    } finally { setBusy(''); }
  };

  const saveWords = (words) => {
    setBank(addWords(bank, words, { source: 'saved' }));
    toast(L('Saved to your word bank', 'اتحفظت في بنك كلماتك'));
  };

  const makeLesson = () => run('lesson', async () => {
    const result = readTinyLesson(await askAI(tinyLessonPrompt(situation.trim(), level)));
    setLesson(result);
    setSaved([{ id: uid(), at: Date.now(), situation: situation.trim(), result }, ...saved].slice(0, 20));
  });

  const makeSlang = () => run('slang', async () => {
    setSlang(readSlang(await askAI(slangPrompt(topic.trim() || 'everyday life', level))));
  });

  const onPhoto = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => run('cam', async () => {
      const base64 = String(reader.result).split(',')[1];
      setObjects(readWordCam(await askAI({ ...wordCamPrompt(), image: { mimeType: file.type || 'image/jpeg', base64 } })));
    });
    reader.readAsDataURL(file);
  };

  const chips = [L('At the airport', 'في المطار'), L('Paediatric clinic', 'عيادة أطفال'), L('Job interview', 'مقابلة شغل'), L('At a restaurant', 'في مطعم'), L('Hotel check-in', 'استلام غرفة فندق')];

  return (
    <>
      <Section title={L('Offline English voice (trial)', 'صوت إنجليزي أوفلاين (تجريبي)')}>
        <div className="card space-y-3">
          <p className="muted text-sm">{L('Downloads once (about 12-16 MB), then pronunciation works on this device with no internet and no key. If it fails, device speech is used instead.', 'ينزّل مرة واحدة (حوالي 12-16 ميجا)، وبعدها النطق يشتغل على الجهاز بدون إنترنت ولا مفتاح. لو فشل، يرجع لنطق الجهاز.')}</p>
          <label className="flex items-center justify-between gap-3 text-sm font-bold">
            {L('Use offline voice for listen buttons', 'استخدم الصوت الأوفلاين في أزرار السماعة')}
            <input type="checkbox" className="h-5 w-5 accent-teal-600" checked={!!offline} onChange={(e) => setOffline(e.target.checked)} />
          </label>
          <button className="btn-primary w-full" disabled={busy === 'voice'} onClick={() => run('voice', async () => { await speakOffline('The front door is unlocked.'); })}>
            <Volume2 size={17} /> {busy === 'voice' ? L('Downloading / speaking…', 'جارٍ التنزيل / النطق…') : L('Try the voice', 'جرّب الصوت')}
          </button>
        </div>
      </Section>

      <Section title={L('Life-situation lesson', 'درس موقف من الحياة')}>
        <div className="card space-y-3">
          <p className="muted text-sm">{L('Write any situation and get vocabulary, phrases and grammar for it.', 'اكتب أي موقف ويطلع لك مفردات وجمل وقواعد ليه.')}</p>
          <div className="flex flex-wrap gap-1.5">
            {chips.map((c) => (
              <button key={c} className="btn-soft !min-h-[34px] !px-3 text-xs" onClick={() => setSituation(c)}>{c}</button>
            ))}
          </div>
          <input className="input w-full" value={situation} onChange={(e) => setSituation(e.target.value)} placeholder={L('e.g. explaining fever to a parent', 'مثال: شرح الحرارة لأم طفل')} />
          <button className="btn-primary w-full" disabled={!situation.trim() || busy === 'lesson'} onClick={makeLesson}>
            <Plane size={17} /> {busy === 'lesson' ? L('Making…', 'جارٍ الإعداد…') : L('Make the lesson', 'اعمل الدرس')}
          </button>
          {lesson && (
            <div className="space-y-3 text-sm">
              {lesson.title && <p className="font-bold" dir="ltr">{lesson.title}</p>}
              <div className="space-y-1.5">
                {lesson.vocab.map((v) => (
                  <div key={v.word} className="flex items-start gap-2 rounded-xl bg-brand-900/5 px-3 py-2 dark:bg-white/5">
                    <div className="min-w-0 flex-1">
                      <b dir="ltr">{v.word}</b> · {v.meaning}
                      {v.example && <span className="muted block text-xs" dir="ltr">{v.example}</span>}
                    </div>
                    <Listen text={v.word} />
                  </div>
                ))}
              </div>
              {lesson.phrases.map((p) => (
                <div key={p.en} className="flex items-start gap-2">
                  <div className="min-w-0 flex-1"><span dir="ltr">{p.en}</span><span className="muted block text-xs">{p.ar}</span></div>
                  <Listen text={p.en} />
                </div>
              ))}
              {lesson.grammar.map((g) => (
                <p key={g.point} className="rounded-xl bg-teal-500/10 px-3 py-2"><b dir="ltr">{g.point}</b> — {g.tip}</p>
              ))}
              <button className="btn-soft w-full" onClick={() => saveWords(lesson.vocab)}>
                <BookmarkPlus size={16} /> {L('Save words to my bank', 'احفظ الكلمات في بنكي')}
              </button>
            </div>
          )}
          {saved.length > 0 && !lesson && (
            <div className="space-y-1">
              <p className="muted text-xs font-bold">{L('Saved lessons', 'دروس محفوظة')}</p>
              {saved.slice(0, 5).map((s) => (
                <button key={s.id} className="block w-full text-start text-sm underline-offset-2 hover:underline" onClick={() => setLesson(s.result)}>{s.situation}</button>
              ))}
            </div>
          )}
        </div>
      </Section>

      <Section title={L('Native slang', 'عامية أهل اللغة')}>
        <div className="card space-y-3">
          <input className="input w-full" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder={L('Topic, e.g. grabbing coffee with a friend', 'الموضوع، مثال: قهوة مع صديق')} />
          <button className="btn-primary w-full" disabled={busy === 'slang'} onClick={makeSlang}>
            <MessagesSquare size={17} /> {busy === 'slang' ? L('Writing…', 'جارٍ الكتابة…') : L('Make a natural dialogue', 'اعمل حوار طبيعي')}
          </button>
          {slang && (
            <div className="space-y-2 text-sm">
              {slang.dialogue.map((d, i) => (
                <div key={i} className={`flex items-start gap-2 ${d.who === 'B' ? 'flex-row-reverse' : ''}`}>
                  <div className={`max-w-[85%] rounded-2xl px-3 py-2 ${d.who === 'B' ? 'bg-teal-500/15' : 'bg-brand-900/5 dark:bg-white/5'}`}>
                    <span dir="ltr">{d.en}</span>
                    {d.ar && <span className="muted block text-xs">{d.ar}</span>}
                  </div>
                  <Listen text={d.en} />
                </div>
              ))}
              {slang.slang.map((s) => (
                <p key={s.term} className="rounded-xl bg-amber-500/10 px-3 py-2">
                  <b dir="ltr">{s.term}</b> · {s.meaning}
                  {s.note && <span className="muted block text-xs">{s.note}</span>}
                </p>
              ))}
              <p className="muted text-xs">{L('Slang is for understanding everyday speech, not for formal or medical writing.', 'العامية لفهم الكلام اليومي، مش للكتابة الرسمية أو الطبية.')}</p>
              <button className="btn-soft w-full" onClick={() => saveWords(slang.slang.map((s) => ({ word: s.term, meaning: s.meaning })))}>
                <BookmarkPlus size={16} /> {L('Save expressions to my bank', 'احفظ التعبيرات في بنكي')}
              </button>
            </div>
          )}
        </div>
      </Section>

      <Section title={L('Word camera', 'كاميرا الكلمات')}>
        <div className="card space-y-3">
          <p className="muted text-sm">{L('Photograph what is around you and learn its English names.', 'صوّر اللي حواليك وتعلّم أسماءه بالإنجليزي.')}</p>
          <input ref={fileRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => { onPhoto(e.target.files?.[0]); e.target.value = ''; }} />
          <button className="btn-primary w-full" disabled={busy === 'cam'} onClick={() => fileRef.current?.click()}>
            <Camera size={17} /> {busy === 'cam' ? L('Looking…', 'جارٍ التعرف…') : L('Take or choose a photo', 'صوّر أو اختر صورة')}
          </button>
          {objects && (
            <div className="space-y-1.5 text-sm">
              {objects.map((o) => (
                <div key={o.word} className="flex items-start gap-2 rounded-xl bg-brand-900/5 px-3 py-2 dark:bg-white/5">
                  <div className="min-w-0 flex-1">
                    <b dir="ltr">{o.word}</b> · {o.meaning}
                    {o.describe && <span className="muted block text-xs" dir="ltr">{o.describe}</span>}
                  </div>
                  <Listen text={o.word} />
                </div>
              ))}
              <button className="btn-soft w-full" onClick={() => saveWords(objects.map((o) => ({ word: o.word, meaning: o.meaning, example: o.describe })))}>
                <BookmarkPlus size={16} /> {L('Save words to my bank', 'احفظ الكلمات في بنكي')}
              </button>
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
