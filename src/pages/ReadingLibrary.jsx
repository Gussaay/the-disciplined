// The graded reading library: 24 original stories, four at each CEFR
// level A1–C2. One story a day at your level — the graded-readers
// method: you understand most of it, the story teaches the rest, and
// when your answers say you are ready, the app suggests the next
// level. Progress lives in the synced `reading` store (lib/reading.js).
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, ChevronRight, Flame, Sparkles } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Page, Section } from '../components/ui';
import {
  READING_DEFAULTS, READING_LEVELS, levelSuggestion, readingStats, storiesAt, storyMinutes, storyWords, todaysStory,
} from '../lib/reading';

const NONE = {};

export default function ReadingLibrary() {
  const { L } = useLang();
  const [reading, setReading] = useStore('reading', READING_DEFAULTS);
  const [english] = useStore('english', NONE);
  const level = reading.level || english.level || 'A2';
  const stats = readingStats(reading);
  const today = todaysStory(reading, level);
  const up = levelSuggestion(reading, level);
  const setLevel = (lv) => setReading({ ...reading, level: lv });

  return (
    <Page
      title={L('Reading', 'القراءة')}
      subtitle={L('One story a day at your level — that is the whole method', 'قصة واحدة كل يوم في مستواك — هذه هي الطريقة كلها')}
      back="/english"
      goal="english"
    >
      <div className="space-y-4">
        <div className="card flex items-center gap-4 p-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
            <BookOpen size={24} />
          </span>
          <div className="flex-1">
            <p className="font-bold">
              {stats.totalRead} {L('of', 'من')} {stats.total} {L('stories read', 'قصة مقروءة')} · {stats.minutesToday} {L('min today', 'دقيقة اليوم')}
            </p>
            <p className="flex items-center gap-1 text-sm text-slate-500">
              <Flame size={14} className="text-orange-500" /> {stats.streak} {L('day reading streak', 'يوم قراءة متتالٍ')}
            </p>
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium">{L('Your level', 'مستواك')}</p>
          <div className="flex flex-wrap gap-1.5">
            {READING_LEVELS.map((lv) => (
              <button key={lv} type="button" onClick={() => setLevel(lv)} className={`chip ${level === lv ? 'chip-on' : ''}`}>
                {lv} · {stats.perLevel[lv].done}/{stats.perLevel[lv].total}
              </button>
            ))}
          </div>
        </div>

        {up && (
          <div className="card flex items-center gap-3 border-violet-200 bg-violet-50 p-4">
            <Sparkles className="shrink-0 text-violet-500" />
            <p className="flex-1 text-sm font-medium">
              {L(`Your answers at ${level} are strong. Ready for ${up}? The stories get a little harder — that is how the level rises.`, `إجاباتك في ${level} قوية. جاهز لـ${up}؟ القصص تصعب قليلاً — وهكذا يرتفع المستوى.`)}
            </p>
            <button type="button" className="btn-primary !px-3" onClick={() => setLevel(up)}>
              {L('Move up', 'اصعد')}
            </button>
          </div>
        )}

        {today ? (
          <Section title={L("Today's story", 'قصة اليوم')}>
            <Link to={`/english/reading/${today.id}`} className="card block p-4 active:scale-[0.99]">
              <div className="flex items-center gap-2">
                <span className="chip chip-on">{today.level}</span>
                <span className="text-xs text-slate-400">
                  {storyWords(today)} {L('words', 'كلمة')} · ~{storyMinutes(today)} {L('min', 'دقيقة')}
                </span>
              </div>
              <p className="mt-2 text-lg font-bold">{today.title}</p>
              <p className="mt-1 text-sm text-slate-500">{today.hook}</p>
              <p className="mt-3 flex items-center gap-1 font-bold text-brand-700">
                {L('Read it now', 'اقرأها الآن')} <ChevronRight size={16} />
              </p>
            </Link>
          </Section>
        ) : (
          <div className="card p-4 text-center">
            <CheckCircle2 className="mx-auto text-emerald-500" size={28} />
            <p className="mt-2 font-bold">{L('You have read the whole library.', 'قرأت المكتبة كلها.')}</p>
            <p className="text-sm text-slate-500">{L('Re-read your favourites — the words will feel like old friends now.', 'أعد قراءة مفضلاتك — ستشعر أن الكلمات صارت أصدقاء قدامى.')}</p>
          </div>
        )}

        <Section title={L(`Level ${level} stories`, `قصص مستوى ${level}`)}>
          <div className="space-y-2">
            {storiesAt(level).map((s) => {
              const done = reading.done?.[s.id];
              return (
                <Link key={s.id} to={`/english/reading/${s.id}`} className="card flex items-center gap-3 p-4 active:scale-[0.99]">
                  <div className="min-w-0 flex-1">
                    <p className="font-bold">{s.title}</p>
                    <p className="truncate text-sm text-slate-500">{s.hook}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      {storyWords(s)} {L('words', 'كلمة')} · ~{storyMinutes(s)} {L('min', 'دقيقة')} · {s.glossary.length} {L('new words', 'كلمات جديدة')}
                    </p>
                  </div>
                  {done ? (
                    <span className="flex shrink-0 items-center gap-1 text-sm font-bold text-emerald-600">
                      <CheckCircle2 size={17} /> {done.score}/3
                    </span>
                  ) : (
                    <ChevronRight size={18} className="shrink-0 text-slate-300" />
                  )}
                </Link>
              );
            })}
          </div>
        </Section>

        <p className="text-center text-xs leading-relaxed text-slate-400">
          {L(
            'Tap any underlined word while reading to see its meaning. Finish the story, answer three questions, and the day counts.',
            'اضغط أي كلمة تحتها خط أثناء القراءة لترى معناها. أنهِ القصة وأجب عن ثلاثة أسئلة، ويُحتسب اليوم.',
          )}
        </p>
      </div>
    </Page>
  );
}
