// Current-team improvements (approved 2026-12-15): per-manager knowledge
// library, delegated task queue, quality review, emergency stop.
export const TASK_STATUSES = ['doing', 'review', 'done'];
export const TASK_STATUS_AR = { doing: 'قيد التنفيذ', review: 'بانتظار المراجعة', done: 'تم' };
export function newTask(text, managerId) {
  return { id: `t-${Date.now()}`, text: String(text || '').trim(), managerId, status: 'doing', at: new Date().toISOString() };
}
export function cycleStatus(task) {
  const i = TASK_STATUSES.indexOf(task.status);
  return { ...task, status: TASK_STATUSES[(i + 1) % TASK_STATUSES.length] };
}
export function openTasks(tasks) {
  return (Array.isArray(tasks) ? tasks : []).filter(t => t.status !== 'done');
}
export function tasksBlock(tasks, managers) {
  const open = openTasks(tasks);
  if (!open.length) return '';
  const name = id => managers.find(m => m.id === id)?.ar || id;
  return ' Open delegated tasks (report progress on yours only): ' +
    open.map(t => `[${TASK_STATUS_AR[t.status] || t.status}] ${name(t.managerId)}: ${t.text}`).join(' | ');
}
export function knowledgeBlock(manager) {
  const k = String(manager?.knowledge || '').trim();
  return k ? ` Your knowledge library (sources and experience the owner gave you; stay inside it, cite it as your source): ${k}` : '';
}
export function qualityReviewPrompt(topic, transcript, liveStatus) {
  return {
    system: 'You are رقيب الجودة, quality reviewer for Easy Medical Services. Review the managers\u2019 meeting output before it reaches Dr Qusay (address him only as د. قصي). Check every number against the live status given; flag any number, claim or medical fact not supported by a source in the transcript or live status. Reply in Arabic, maximum 5 short lines: either «✅ مراجعة الجودة: سليم» or list each unsupported item plainly. Never invent a correction number yourself.',
    prompt: `Topic: ${topic}\n\nLive status (code-computed): ${liveStatus || '(none)'}\n\nMeeting output:\n${transcript}`,
  };
}
