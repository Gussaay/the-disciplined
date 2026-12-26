import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { askAI } from '../lib/ai';
import { addWord } from '../lib/wordBank';

const NONE = {};

function speak(text) {
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-GB';
    u.rate = 0.85;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch { /* no speech on this device */ }
}

const SYSTEM = `You explain English video dialogue to an Egyptian Arabic speaker.
Never translate literally. Explain what is meant, in Egyptian dialect (عامية مصرية).
Return JSON only: {"meaning":"المقصود كله بالعامية في سطرين",
"sentences":[{"en":"original sentence","ar":"معناها بالعامية","note":"ملحوظة سلانج أو تعبير إن وجدت"}],
"words":[{"word":"hard word or phrase","meaningHere":"معناها هنا في السياق","literal":"معناها الحرفي","example":"short example sentence"}]}
Pick at most 6 sentences and 6 hard words. Keep Arabic simple and warm.`;

// Paste a reel/video link (YouTube watched directly) or paste the text:
// meaning in Egyptian dialect, hard words in context, pronunciation, save.
export default function ContextTranslate() {
  const { L } = useLang();
  const [bank, setBank] = useStore('wordBank', NONE);
  const [link, setLink] = useState('');
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState({});

  const run = async () => {
    setBusy(true);
    setError('');
    setResult(null);
    try {
      const isYoutube = /youtube\.com|youtu\.be/.test(link);
      const reply = await askAI({
        system: SYSTEM,
        prompt: isYoutube
          ? 'Watch this video and explain its dialogue.'
          : `Explain this dialogue:\n${text || link}`,
        ...(isYoutube ? { videoUrl: link.trim() } : {}),
        json: true,
      });
      setResult(reply);
    } catch (e) {
      setError(e?.message || L('Something went wrong. Paste the text instead.', 'حدث خطأ. الصق النص بدلاً من الرابط.'));
    } finally {
      setBusy(false);
    }
  };

  const save = (w) => {
    setBank(addWord(bank, w.word, { meaning: w.meaningHere, example: w.example, source: 'own' }));
    setSaved({ ...saved, [w.word]: true });
  };

  return (
    <div className="space-y-3">
      <section className="card">
        <p className="font-extrabold">🎬 {L('Understand the reel', 'افهم الريل بالسياق')}</p>
        <p className="muted mt-1 text-sm">{L('Paste a YouTube link, or paste the dialogue text. Meaning in Egyptian dialect, not literal translation.', 'الصق رابط يوتيوب أو نص الحوار. المقصود بالعامية المصرية، مش ترجمة حرفية.')}</p>
        <input
          className="input mt-3 w-full"
          dir="ltr"
          placeholder="https://youtube.com/…"
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />
        <textarea
          className="input mt-2 w-full"
          dir="ltr"
          rows={3}
          placeholder={L('…or paste the English text here', '…أو الصق النص الإنجليزي هنا')}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="button" className="btn mt-3 w-full" disabled={busy || (!link.trim() && !text.trim())} onClick={run}>
          {busy ? L('Listening and explaining…', 'بسمع وبشرح…') : L('Explain the meaning', 'اشرح المقصود')}
        </button>
        {error && <p className="mt-2 text-sm font-bold text-red-600">{error}</p>}
      </section>

      {result && (
        <>
          <section className="card" style={{ background: 'linear-gradient(135deg,#0f5c50,#12836f)', color: '#fff' }}>
            <p className="text-sm font-bold opacity-80">💡 {L('What it means', 'المقصود بالعامية')}</p>
            <p className="mt-1 text-lg font-bold leading-8">{result.meaning}</p>
          </section>

          <section className="card">
            <p className="font-extrabold">🗣️ {L('Sentence by sentence', 'جملة جملة')}</p>
            {(result.sentences || []).map((s, i) => (
              <div key={i} className="mt-3 border-b border-stone-100 pb-3 last:border-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-bold leading-7" dir="ltr" style={{ textAlign: 'left' }}>{s.en}</p>
                  <button type="button" aria-label={L('Listen', 'استمع')} onClick={() => speak(s.en)}><Volume2 size={20} /></button>
                </div>
                <p className="mt-1 leading-7">{s.ar}</p>
                {s.note && <p className="muted text-sm">{s.note}</p>}
              </div>
            ))}
          </section>

          <section className="card">
            <p className="font-extrabold">🗂️ {L('Hard words in context', 'الكلمات الصعبة في سياقها')}</p>
            {(result.words || []).map((w, i) => (
              <div key={i} className="mt-3 border-b border-stone-100 pb-3 last:border-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-lg font-extrabold" dir="ltr">{w.word}</p>
                  <div className="flex gap-2">
                    <button type="button" aria-label={L('Pronounce', 'انطق')} onClick={() => speak(w.word)}><Volume2 size={20} /></button>
                    <button type="button" className="rounded-full border px-3 py-1 text-sm font-bold" onClick={() => save(w)}>
                      {saved[w.word] ? '✓' : L('Save', 'احفظ')}
                    </button>
                  </div>
                </div>
                <p className="mt-1"><b>{L('Here:', 'هنا:')}</b> {w.meaningHere}</p>
                {w.literal && <p className="muted text-sm">{L('Literal:', 'حرفياً:')} {w.literal}</p>}
                {w.example && <p className="muted text-sm" dir="ltr" style={{ textAlign: 'left' }}>{w.example}</p>}
              </div>
            ))}
          </section>
        </>
      )}
    </div>
  );
}
