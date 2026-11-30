// Reading stories on the English page: original stories set in Sudan,
// graded A2–B2. Tapping one opens its full page — read it, then shadow
// it sentence by sentence with the same scoring as the videos.
import { useNavigate } from 'react-router-dom';
import { BookOpen, ChevronLeft } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Section } from './ui';
import { STORIES } from '../data/stories';
import { shadowPassedCount } from '../lib/shadow';

const EMPTY_OBJ = {};

export default function Stories() {
  const { L, pick } = useLang();
  const navigate = useNavigate();
  const [book] = useStore('shadowScores', EMPTY_OBJ);

  return (
    <Section title={L('Reading stories · Sudan', 'قصص للقراءة · السودان')}>
      <div className="space-y-2">
        {STORIES.map((s) => {
          const passed = shadowPassedCount(book, s.id, s.sentences.length);
          return (
            <button key={s.id} onClick={() => navigate(`/english/story/${s.id}`)} className="card flex w-full items-center gap-3 text-start">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl" style={{ background: '#4B5FC41A', color: '#4B5FC4' }}>
                <BookOpen size={24} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-extrabold" dir="ltr" lang="en">{s.title.en}</span>
                <span className="muted block truncate text-sm">
                  {s.title.ar} · {pick(s.place)} · {L(`${s.sentences.length} sentences`, `${s.sentences.length} جملة`)}
                  {passed > 0 && <> · <span style={{ color: '#2F7D4F' }}>{L(`${passed} passed`, `ناجحة ${passed}`)}</span></>}
                </span>
                {passed > 0 && (
                  <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-brand-900/10 dark:bg-white/10">
                    <span className="block h-full rounded-full" style={{ width: `${(passed / s.sentences.length) * 100}%`, background: '#2F7D4F' }} />
                  </span>
                )}
              </span>
              <span className="chip shrink-0" style={{ background: '#4B5FC4', color: '#fff' }}>{s.level}</span>
              <ChevronLeft size={18} className="muted flip-rtl shrink-0" />
            </button>
          );
        })}
      </div>
    </Section>
  );
}
