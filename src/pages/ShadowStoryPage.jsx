// One reading story, full page: a header card with the story's details,
// the practice card (the sentences are spoken by the device's voice),
// and the sentence list — tap any sentence to shadow from it, or start
// from the beginning. Stories are original, set in Sudan, graded A2–B2.
import { useRef, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { BookOpen, Check, Play } from 'lucide-react';
import { Page, Section } from '../components/ui';
import ShadowPractice from '../components/ShadowPractice';
import { speakLine } from '../components/ShadowStudio';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { STORIES } from '../data/stories';
import { shadowPassedCount } from '../lib/shadow';

const EMPTY_OBJ = {};

export default function ShadowStoryPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const { L, pick } = useLang();
  const [book] = useStore('shadowScores', EMPTY_OBJ);
  const practiceRef = useRef(null);

  const story = STORIES.find((s) => s.id === id);
  const sentences = story?.sentences || [];
  // A ?cue= link (from the difficult-lines list) opens at that sentence.
  const [index, setIndex] = useState(() => {
    const wanted = Number(searchParams.get('cue'));
    return Number.isInteger(wanted) && wanted >= 0 && wanted < sentences.length ? wanted : 0;
  });
  const passed = story ? shadowPassedCount(book, story.id, sentences.length) : 0;

  const jumpTo = (i) => {
    setIndex(i);
    practiceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => speakLine(sentences[i].en, 1), 350);
  };

  if (!story) {
    return (
      <Page title={L('Story', 'قصة')} back="/english" goal="english">
        <div className="px-4 pt-6">
          <div className="card text-center">
            <p className="font-extrabold">{L('This story is not available.', 'هذه القصة غير متاحة.')}</p>
          </div>
        </div>
      </Page>
    );
  }

  return (
    <Page title={L('Story', 'قصة')} back="/english" goal="english">
      <div className="space-y-4 px-4 pt-4">
        <div className="card">
          <div className="flex items-start gap-3">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl" style={{ background: '#4B5FC41A', color: '#4B5FC4' }}>
              <BookOpen size={28} />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-extrabold leading-snug" dir="ltr" lang="en">{story.title.en}</h2>
              <p className="font-bold">{story.title.ar}</p>
              <p className="muted text-sm">{pick(story.place)} · {L(`${sentences.length} sentences`, `${sentences.length} جملة`)}</p>
            </div>
            <span className="chip shrink-0" style={{ background: '#4B5FC4', color: '#fff' }}>{story.level}</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-brand-900/10 dark:bg-white/10">
            <div className="h-full rounded-full transition-all" style={{ width: `${sentences.length ? (passed / sentences.length) * 100 : 0}%`, background: '#2F7D4F' }} />
          </div>
          <button onClick={() => jumpTo(passed < sentences.length ? passed : 0)} className="btn-primary mt-4 w-full">
            <Play size={18} /> {passed > 0 && passed < sentences.length ? L(`Continue · sentence ${passed + 1}`, `واصل · الجملة ${passed + 1}`) : L('Start Shadowing from Beginning', 'ابدأ المحاكاة من البداية')}
          </button>
        </div>

        <div ref={practiceRef} className="scroll-mt-20">
          <ShadowPractice
            items={sentences.map((s) => ({ text: s.en, sub: s.ar }))}
            scoreKey={story.id}
            index={index}
            onIndex={setIndex}
            onPlay={(i, speed) => speakLine(sentences[i].en, speed)}
            targetOf={(t) => t.replace(/^["“]|["”]$/g, '')}
          />
        </div>

        <Section title={L('The story · tap a sentence to shadow it', 'القصة · انقر أي جملة لمحاكاتها')}>
          <div className="card divide-y divide-black/5 p-0 dark:divide-white/5">
            {sentences.map((s, i) => {
              const done = Boolean(book[story.id]?.[i]?.passed);
              const current = i === index;
              return (
                <button key={i} onClick={() => jumpTo(i)} className={`flex w-full items-start gap-3 px-3.5 py-2.5 text-start ${current ? 'bg-brand-900/5 dark:bg-white/5' : ''}`}>
                  <span className="muted tabular w-7 shrink-0 pt-0.5 text-sm font-bold">{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block leading-relaxed" dir="ltr" lang="en">{s.en}</span>
                    <span className="muted block text-sm leading-relaxed">{s.ar}</span>
                  </span>
                  {done && <Check size={16} className="mt-1 shrink-0" style={{ color: '#2F7D4F' }} />}
                </button>
              );
            })}
          </div>
        </Section>
      </div>
    </Page>
  );
}
