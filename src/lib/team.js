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

// Context files + specialists + meeting assistant (approved 2026-12-15,
// from Claude team guide study; original wording).
export const DEFAULT_CONTEXT = {
  profile: 'د. قصي الطيب، طبيب أطفال وباحث، مؤسس Easy Medical Services. خمسة تطبيقات: Easy Pedia MCQs، Easy Medical Research، Easy Medical Record، Easy Training and Calories، Easy English، ومعها Tajweed Keys وعمل صحة الطفل/IMNCI بالسودان. يخاطب د. قصي فقط. عربي أو إنجليزي حسب كلامه.',
  projects: 'Easy Research: نسخة البحث فقط للإطلاق هذا الأسبوع بقرار عمر، الإجابات مقفولة حتى يكتمل المحتوى، تدقيق غسان لسجل 318 سطراً ثم اعتماد د. قصي ثم إدخال عمر. المكتب: سيرفر Google ثابت ومديرون بمكتبة معرفة ومهام ورقيب جودة. Easy Pedia: استئناف حساب Play المحذوف لتحقق الهوية قبل أي نشر جديد.',
  rules: 'معاينة بصورة قبل أي بطاقة اعتماد، والنشر بعد اعتماد المعاينة فقط. لا أرقام أو مراجع أو حقائق طبية مخترعة؛ الأرقام من الحالة الحية المحسوبة بالكود. لا قرار بالنيابة عن د. قصي؛ القرار يكتبه بنفسه. ما يرسله د. قصي لموسى خاصاً لا يذهب للمجلس إلا بأمره. لا تحديثات استباقية. الناقص يقال صراحة كغير معروف بدل التخمين، وكل قرار يربط بمصدره وتاريخه.',
};
export function contextBlock(ctx) {
  const c = { ...DEFAULT_CONTEXT, ...(ctx || {}) };
  const parts = [['profile', c.profile], ['projects', c.projects], ['rules', c.rules]]
    .filter(([, v]) => String(v || '').trim())
    .map(([k, v]) => `${k}.md: ${String(v).trim()}`);
  return parts.length ? ` Company context files (owner-approved; unknown stays unknown, never guess): ${parts.join(' | ')}` : '';
}
export const SPECIALISTS = [
  { id: 'email-agent', ar: 'وكيل البريد', role: 'يفرز الرسائل المقدمة ويكتب مسودات رد للمراجعة، ويستبعد العروض حسب قواعد د. قصي. لا يرسل شيئاً بنفسه.' },
  { id: 'researcher', ar: 'الباحث', role: 'يقترح أفكاراً مع أسباب اختيارها ومراجع فعلية عند توفر البحث، ولا يخترع مرجعاً أو رقماً.' },
  { id: 'editor', ar: 'المحرر', role: 'يحوّل السكربت إلى خطة مشاهد وكابشن وتعليمات مونتاج، ولا يدّعي تصدير فيديو فعلي.' },
  { id: 'meeting-assistant', ar: 'مساعد الاجتماع', role: 'يستخرج القرارات والمهام والمتابعة من نص الاجتماع مع مواضعها ودليلها، ولا يحوّل اقتراحاً إلى قرار ولا يخترع اسماً أو موعداً.' },
];
export function specialistsBlock() {
  return ' Specialist roles under the managers (delegate to them by name when a task fits): ' +
    SPECIALISTS.map(s => `${s.ar} (${s.id}): ${s.role}`).join(' | ');
}
export function meetingAssistantPrompt(topic, transcript) {
  return {
    system: 'You are مساعد الاجتماع, meeting assistant for Easy Medical Services. From the meeting transcript only, extract in Arabic: 1) القرارات — only what was actually decided, never turn a suggestion into a decision; 2) المهام — task, owner, deadline, and the evidence line from the transcript for each; a deadline not stated is «غير محدد», never invented; 3) المتابعة — one short follow-up draft, not sent. Address the owner only as د. قصي. Short lines, table-like. If no decision was made, say so plainly.',
    prompt: `Topic: ${topic}\n\nTranscript:\n${transcript}`,
  };
}

// Automation completion (approved 2026-12-15): meeting tasks auto-enter the
// task queue; final-decision template for Dr Qusay.
export function tasksFromMinutes(minutes, managers) {
  const lines = String(minutes || '').split('\n');
  const out = [];
  let inTasks = false;
  for (const line of lines) {
    if (/المهام/.test(line)) { inTasks = true; continue; }
    if (inTasks && /المتابعة|القرارات/.test(line)) break;
    if (!inTasks) continue;
    const text = line.replace(/^[-•*\d.)\s]+/, '').trim();
    if (text.length < 8) continue;
    const owner = managers.find(m => text.includes(m.ar) || text.toLowerCase().includes(m.id));
    out.push(newTask(text, owner?.id || managers[0]?.id || ''));
  }
  return out;
}
export function finalDecisionBlock({ decision, evidence, done, missing }) {
  return ['🏁 القرار الأخير', `القرار: ${decision || '—'}`, `الدليل: ${evidence || '—'}`,
    `اتنفذ: ${done || '—'}`, `ناقص: ${missing || 'لا شيء'}`].join('\n');
}

// Automation triggers (approved 2026-12-15): event -> agent action, with
// idempotency and execution log, n8n-style inside our own app.
export const DEFAULT_TRIGGERS = [
  { id: 'board-message', ar: 'رسالة مجلس جديدة', action: 'موسى يقرأ ويتحقق ويرد، وإيميل لغسان', on: true },
  { id: 'email-reply', ar: 'رد إيميل من غسان/عمر/نادر', action: 'ينشر مضمونه في المجلس', on: true },
  { id: 'scheduled-weekly', ar: 'مجدول أسبوعي', action: 'متابعة المعلّق وتقرير القرار الأخير', on: true },
  { id: 'webhook', ar: 'Webhook خارجي', action: 'يوقظ الوكيل بالحمولة مع منع تكرار', on: true },
  { id: 'unanswered-48h', ar: 'سؤال بلا رد 48 ساعة', action: 'تصعيد بمتابعة وإيميل', on: true },
];
export function effectiveTriggers(saved) {
  const map = new Map((Array.isArray(saved) ? saved : []).map(t => [t.id, t]));
  return DEFAULT_TRIGGERS.map(t => ({ ...t, ...(map.get(t.id) || {}) }));
}

// Agent governance (OpenWorker study, approved 2026-12-15): hard floors are
// human-only always; autonomy ladder per manager; audit log with reason.
export const HARD_FLOORS = [
  'النشر أو الإرسال الخارجي بدون معاينة وموافقة د. قصي',
  'كتابة قرار باسم د. قصي',
  'الدفع أو الاشتراك أو حذف بيانات',
  'اختراع رقم أو مرجع أو حقيقة طبية',
];
export const AUTONOMY_TIERS = [
  { id: 'ask', ar: 'اسأل كل مرة' },
  { id: 'allowlist', ar: 'قائمة مسموحة' },
  { id: 'auto-review', ar: 'تلقائي مع مراجعة' },
];
export function auditEntry(action, by, decision, reason) {
  return { id: `a${Date.now()}`, at: new Date().toISOString(), action, by, decision, reason };
}

// Six business stages per app (approved 2026-12-15).
export const BUSINESS_STAGES = ['اكتشاف الفرصة', 'اختبار الفكرة', 'التنفيذ', 'التسويق', 'البيع', 'دعم العملاء'];
export const DEFAULT_APP_STAGES = {
  pedia: 2, research: 2, record: 2, training: 2, english: 2,
};

// Agent maturity ladder (approved 2026-12-16), our own wording.
export const MATURITY_LADDER = [
  'شات', 'شات بسياق', 'وكيل واحد', 'فريق وكلاء', 'أتمتة بأحداث', 'حوكمة وتدقيق', 'مصنع برمجيات وكيل',
];
export const CURRENT_MATURITY = 5; // governance live; factory is next
