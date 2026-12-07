// The English section's talking characters: four original cartoon
// partners the learner picks once (Speak tab) and then meets everywhere
// — the coach who asks the questions, the conversation partner, the
// IELTS examiner. This module is the pure data + rules; the faces are
// drawn by components/TalkingCharacter.jsx and the voice by
// speakInCharacter there.
//
// Names and looks are this app's own (Karim, Omar, Sara, Nour) — the
// idea of an animated speaking partner is borrowed, nothing else.

export const CHARACTERS = [
  {
    id: 'karim',
    name: { en: 'Karim', ar: 'كريم' },
    gender: 'male',
    skin: '#F2C79B',
    hair: '#2E2019',
    hairStyle: 'short',
    shirt: '#0E9384',
    accent: '#0B6E63',
  },
  {
    id: 'omar',
    name: { en: 'Omar', ar: 'عمر' },
    gender: 'male',
    skin: '#C68863',
    hair: '#17100C',
    hairStyle: 'curly',
    shirt: '#D9622B',
    accent: '#A34A1F',
  },
  {
    id: 'sara',
    name: { en: 'Sara', ar: 'سارة' },
    gender: 'female',
    skin: '#F7D7B0',
    hair: '#5A3A22',
    hairStyle: 'long',
    shirt: '#7C5CBF',
    accent: '#5B4199',
  },
  {
    id: 'nour',
    name: { en: 'Nour', ar: 'نور' },
    gender: 'female',
    skin: '#E8B48C',
    hair: '#241611',
    hairStyle: 'wavy',
    shirt: '#C44E6D',
    accent: '#9C3A54',
  },
];

export const DEFAULT_CHARACTER_ID = 'karim';

/** The stored choice, or the default when it is missing or unknown. */
export function characterById(id) {
  return CHARACTERS.find((c) => c.id === id) || CHARACTERS[0];
}

/**
 * How the coach's face reacts to a feedback card: no corrections (or
 * just a couple) earns the big happy face; a longer fix list gets the
 * warm encouraging one instead of anything negative.
 */
export function reactionForFeedback(fixesCount) {
  const n = Number(fixesCount) || 0;
  return n <= 2 ? 'happy' : 'encouraging';
}

/** The pitch the TTS voice is shifted to for this character. */
export function pitchFor(character) {
  return character?.gender === 'female' ? 1.15 : 0.85;
}
