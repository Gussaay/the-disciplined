// Subtitle helpers for the shadow-videos library: parse an SRT file into
// timed cues (the way Shadowly lessons are built from a YouTube video plus
// its subtitles), merge the small caption fragments into sentence-sized
// cues, and pull a video id out of any YouTube link.

const stamp = (s) => {
  const m = String(s || '').trim().match(/(?:(\d+):)?(\d{1,2}):(\d{2})[.,](\d{1,3})/);
  if (!m) return null;
  const [, h, min, sec, ms] = m;
  return (Number(h || 0) * 3600 + Number(min) * 60 + Number(sec)) + Number(ms.padEnd(3, '0')) / 1000;
};

/** Parse SRT text into [{ start, end, text }] in seconds. Tolerant of
 *  missing cue numbers, CRLF, multi-line text and inline tags. */
export function parseSrt(text) {
  const blocks = String(text || '').replace(/\r\n?/g, '\n').split(/\n\n+/);
  const cues = [];
  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    const timeIdx = lines.findIndex((l) => l.includes('-->'));
    if (timeIdx < 0) continue;
    const [a, b] = lines[timeIdx].split('-->').map((x) => x.trim().split(/\s+/)[0]);
    const start = stamp(a);
    const end = stamp(b);
    if (start == null || end == null || end <= start) continue;
    const body = lines.slice(timeIdx + 1).join(' ')
      .replace(/<[^>]+>/g, '')
      .replace(/\{[^}]*\}/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (body) cues.push({ start, end, text: body });
  }
  return cues.sort((x, y) => x.start - y.start);
}

/** Merge caption fragments into sentence-sized cues for shadowing: keep
 *  joining while the text has not ended a sentence, the joined cue stays
 *  under ~10 seconds and under ~120 characters. */
export function mergeCues(cues, { maxSeconds = 10, maxChars = 120 } = {}) {
  const out = [];
  for (const cue of cues || []) {
    const last = out[out.length - 1];
    const endsSentence = last ? /[.?!…"']$/.test(last.text.trim()) : true;
    if (last && !endsSentence && cue.end - last.start <= maxSeconds && (last.text.length + cue.text.length + 1) <= maxChars) {
      last.end = cue.end;
      last.text = `${last.text} ${cue.text}`.replace(/\s+/g, ' ').trim();
    } else {
      out.push({ ...cue });
    }
  }
  return out;
}

/** A YouTube video id from a watch/share/shorts/embed/live URL or a bare id. */
export function youtubeId(input) {
  const s = String(input || '').trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtube\.com\/(?:watch\?[^#]*v=|shorts\/|embed\/|live\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}
