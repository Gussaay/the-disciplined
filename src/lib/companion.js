// Companion capture (Omi/Halo architecture, phone edition): speak or
// type a thought; an intent router sorts it into REMEMBER (store the
// evidence), ASK (answer from your own saved notes) or DO (propose a
// task). A recorded statement never authorises execution by itself —
// DO items wait for explicit approval, exactly like the diagram's
// "action approval" gate. Everything keeps its source and timestamp.

export function companionPrompt(text, memories, lang = 'en') {
  return {
    system: `You route one captured thought for a personal companion app. Decide the intent: "remember" (a fact, idea or decision to store), "ask" (a question to answer ONLY from the saved memories given; if they do not answer it, say so), or "do" (an action the user wants done — propose it, never claim it is done). Reply JSON only: {"intent":"remember|ask|do","title":string,"answer":string|null,"taskTitle":string|null}. Write in ${lang === 'ar' ? 'Arabic' : 'English'}.`,
    messages: [{
      role: 'user',
      content: `Thought: ${text}\nSaved memories: ${JSON.stringify((memories || []).slice(-30).map((m) => m.text))}`,
    }],
  };
}

export function readCompanion(raw) {
  let data = raw;
  if (typeof raw === 'string') {
    const match = raw.match(/\{[\s\S]*\}/);
    if (!match) return null;
    try { data = JSON.parse(match[0]); } catch { return null; }
  }
  if (!data || !['remember', 'ask', 'do'].includes(data.intent)) return null;
  return {
    intent: data.intent,
    title: String(data.title || ''),
    answer: data.answer ? String(data.answer) : null,
    taskTitle: data.taskTitle ? String(data.taskTitle) : null,
  };
}

export function companionEntry(text, routed, now = Date.now()) {
  return {
    id: `c${now}`,
    at: now,
    source: 'companion-capture',
    text,
    intent: routed.intent,
    title: routed.title,
    answer: routed.answer,
    taskTitle: routed.taskTitle,
    status: routed.intent === 'do' ? 'needs-approval' : 'saved',
  };
}
