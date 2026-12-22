// Trial offline English voice (sanoTTS, GPL-3.0, personal use).
// The runtime (~12-16 MB with the espeak phonemizer data) is fetched once
// from the project's CDN on first use, then synthesis runs on-device with
// no network and no API key. Any failure falls back to device speech.
const CDN = 'https://cdn.jsdelivr.net/npm/sanotts-web@0.4.0/dist/index.js';
const VOICE = 'heartnano';

let loading = null;
let audioCtx = null;

async function load() {
  if (!loading) {
    loading = (async () => {
      const mod = await import(/* @vite-ignore */ CDN);
      const tts = await mod.SanoTTS.load();
      return { tts, playAudio: mod.playAudio };
    })().catch((e) => { loading = null; throw e; });
  }
  return loading;
}

export async function speakOffline(text) {
  const { tts, playAudio } = await load();
  const result = await tts.synthesize(String(text || '').slice(0, 400), { voice: VOICE });
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!audioCtx) audioCtx = new AudioCtor();
  if (audioCtx.state === 'suspended') await audioCtx.resume();
  playAudio(result, { audioContext: audioCtx });
}
