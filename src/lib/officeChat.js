// Shared board discussion runner for chat and meeting pages.
import { askAI } from './ai';
import { MANAGERS, boardPrompt, transcriptOf } from './board';

export async function runDiscussion(topic, { onMessage, onTyping, extra = '', managers = MANAGERS } = {}) {
  const spoken = [];
  for (const m of managers) {
    onTyping && onTyping(m);
    const p = boardPrompt(m, topic, transcriptOf(spoken));
    const text = await askAI({ system: p.system + extra, prompt: p.prompt });
    const msg = { name: m.name, ar: m.ar, emoji: m.emoji, color: m.color, text: String(text).trim(), at: Date.now() };
    spoken.push(msg);
    onMessage && onMessage(msg, [...spoken]);
  }
  onTyping && onTyping(null);
  return spoken;
}
export function speak(text, lang = 'ar-EG') {
  return new Promise((resolve) => {
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang; u.rate = 1;
      u.onend = resolve; u.onerror = resolve;
      window.speechSynthesis.speak(u);
    } catch { resolve(); }
  });
}
