// Read your own text: paste any English text and practise it sentence
// by sentence with the same listen (device voice) → record → strict
// score loop as the stories. Scores live in the usual `shadowScores`
// book under a key hashed from the text, so the same text keeps its
// results between visits. The text itself is kept on this device only.
import { useState } from 'react';
import { Play } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Section } from './ui';
import ShadowPractice from './ShadowPractice';
import { speakLine } from './ShadowStudio';
import { splitSentences, textKey } from '../lib/coach';

export default function OwnText() {
  const { L } = useLang();
  const [saved, setSaved] = useStore('ownText', '');
  const [draft, setDraft] = useState(saved || '');
  const [active, setActive] = useState(null); // { key, sentences }
  const [index, setIndex] = useState(0);

  const start = () => {
    const sentences = splitSentences(draft);
    if (!sentences.length) return;
    setSaved(draft);
    setActive({ key: textKey(draft), sentences });
    setIndex(0);
  };

  return (
    <Section title={L('Read your own text', 'اقرأ نصّك الخاص')}>
      <div className="card space-y-3">
        <p className="muted text-sm">
          {L('Paste anything — a paragraph from work, a message you want to say well — and practise it sentence by sentence, exactly like a story.', 'الصق أي نص — فقرة من عملك، أو رسالة تريد أن تقولها جيداً — وتدرّب عليه جملة جملة، تماماً كالقصص.')}
        </p>
        <textarea
          className="input min-h-[110px]"
          dir="ltr" lang="en"
          placeholder="Paste English text here…"
          aria-label={L('Your text', 'نصك')}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button className="btn-primary w-full" disabled={!splitSentences(draft).length} onClick={start}>
          <Play size={17} /> {L('Practise this text', 'تدرّب على هذا النص')}
        </button>
      </div>
      {active && (
        <ShadowPractice
          items={active.sentences.map((text) => ({ text }))}
          scoreKey={active.key}
          index={index}
          onIndex={setIndex}
          onPlay={(i, speed) => speakLine(active.sentences[i], speed)}
          trackDifficult={false}
        />
      )}
    </Section>
  );
}
