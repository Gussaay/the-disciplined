// Background AI food searches. A job is saved (and synced) the moment it
// is started, so closing the app never loses it: the runner picks pending
// jobs up again on next open / resume and finishes them. Results wait as
// "ready" until the user approves — approval logs the food and saves it
// to the personal food database (foodCustom).
import { read, write } from './store';
import { askAI, aiAvailable } from './ai';
import { foodTextPrompt, readFoods } from './aiPrompts';
import { uid } from './dates';

const KEY = 'aiFoodJobs';
export const readJobs = () => read(KEY) || [];
const saveJobs = (jobs) => write(KEY, jobs.slice(0, 30));

export function queueAiFoodJob(query, { meal = null, day = null, lang = 'ar' } = {}) {
  const job = {
    id: uid(), query: query.trim(), meal, day, lang,
    status: 'pending', items: [], created: Date.now(),
  };
  saveJobs([job, ...readJobs()]);
  runAiFoodJobs();
  return job;
}

export function updateJob(id, patch) {
  saveJobs(readJobs().map((j) => (j.id === id ? { ...j, ...patch } : j)));
}
export function removeJob(id) {
  saveJobs(readJobs().filter((j) => j.id !== id));
}

let running = false;
export async function runAiFoodJobs() {
  if (running || !aiAvailable()) return;
  const pending = readJobs().filter((j) => j.status === 'pending');
  if (!pending.length) return;
  running = true;
  try {
    for (const job of pending) {
      updateJob(job.id, { status: 'running' });
      try {
        const answer = readFoods(await askAI({ ...foodTextPrompt(job.query, job.lang, []), json: true }));
        updateJob(job.id, { status: 'ready', items: answer.items || [], note: answer.note || '', doneAt: Date.now() });
      } catch (e) {
        updateJob(job.id, { status: 'failed', error: String(e?.code || e?.message || 'failed') });
      }
    }
  } finally {
    running = false;
  }
}

/** Resume on app open and whenever the app comes back to the foreground. */
export function startAiFoodJobRunner() {
  runAiFoodJobs();
  const onVisible = () => { if (document.visibilityState === 'visible') runAiFoodJobs(); };
  document.addEventListener('visibilitychange', onVisible);
  window.addEventListener('online', runAiFoodJobs);
  return () => {
    document.removeEventListener('visibilitychange', onVisible);
    window.removeEventListener('online', runAiFoodJobs);
  };
}
