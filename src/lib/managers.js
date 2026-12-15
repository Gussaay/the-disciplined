// Editable manager profiles (approved 2026-12-13): names, pictures,
// instructions, voice type/pitch/rate, on/off — all from the app.
import { MANAGERS } from './board';

export function effectiveManagers(custom) {
  if (!Array.isArray(custom) || !custom.length) return MANAGERS.map(m => ({ ...m, enabled: true }));
  return custom.map(m => m.knowledge ? m : { ...m, knowledge: MANAGERS.find(d => d.id === m.id)?.knowledge || '' });
}
export function activeManagers(custom) {
  return effectiveManagers(custom).filter(m => m.enabled !== false);
}
export function newManager() {
  return {
    id: `m-${Date.now()}`, name: 'New Manager', ar: 'مدير جديد', emoji: '🧑‍💼',
    color: '#0f766e', role: '', knowledge: '', photo: '', enabled: true,
    voiceName: '', pitch: 1, rate: 1,
  };
}
export function speakAs(manager, text) {
  return new Promise((resolve) => {
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ar-EG';
      u.pitch = manager?.pitch ?? 1;
      u.rate = manager?.rate ?? 1;
      if (manager?.voiceName) {
        const v = window.speechSynthesis.getVoices().find(x => x.name === manager.voiceName);
        if (v) u.voice = v;
      }
      u.onend = resolve; u.onerror = resolve;
      window.speechSynthesis.speak(u);
    } catch { resolve(); }
  });
}
