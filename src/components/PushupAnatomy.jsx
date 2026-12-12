// Original animated push-up anatomy guide (no external video):
// side-view figure cycling down/up, working muscles glow with depth,
// straight-line alignment, hand pressure point, form cues.
import { useEffect, useRef, useState } from 'react';

export default function PushupAnatomy({ pick }) {
  const [depth, setDepth] = useState(0);
  const raf = useRef(null);
  useEffect(() => {
    const t0 = performance.now();
    const tick = (now) => {
      const ph = ((now - t0) / 3000) % 1;
      setDepth(Math.max(0, Math.min(1, Math.sin(ph * 2 * Math.PI - Math.PI / 2) * 0.5 + 0.5)));
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);
  const floor = 300;
  const hand = [70, floor];
  const toe = [330, floor - 4];
  const shoulder = [82, floor - 118 + depth * 68];
  const hip = [215, floor - 108 + depth * 58];
  const head = [58, shoulder[1] - 22];
  const elbow = [58 + depth * 14, (shoulder[1] + floor) / 2 + 12];
  const glow = Math.round(140 + depth * 115);
  const cues = [
    pick({ en: 'Body in one straight line', ar: 'الجسم في خط مستقيم واحد' }),
    pick({ en: 'Elbows at about 45°', ar: 'المرفقان بزاوية 45° تقريباً' }),
    pick({ en: 'Chest down, push the floor away', ar: 'أنزل الصدر وادفع الأرض بعيداً' }),
  ];
  const cue = cues[Math.floor(depth * 2.99) % 3];
  return (
    <div className="overflow-hidden rounded-2xl bg-[#0a1a18] shadow">
      <svg viewBox="0 0 400 340" className="w-full" role="img" aria-label="Push-up anatomy animation">
        <rect x="0" y="0" width="400" height="340" fill="#0a1a18" />
        <rect x="0" y={floor} width="400" height="40" fill="#122826" />
        <line x1="16" y1={floor} x2="384" y2={floor} stroke="#e9a23b" strokeWidth="3" />
        <line x1={head[0]} y1={head[1]} x2={hip[0]} y2={hip[1]} stroke="#78ffbe" strokeWidth="3" strokeDasharray="6 5" />
        <line x1={hip[0]} y1={hip[1]} x2={toe[0]} y2={toe[1]} stroke="#78ffbe" strokeWidth="3" strokeDasharray="6 5" />
        <line x1={hip[0]} y1={hip[1]} x2={toe[0]} y2={toe[1]} stroke="#dce1dc" strokeWidth="17" strokeLinecap="round" />
        <line x1={shoulder[0]} y1={shoulder[1]} x2={hip[0]} y2={hip[1]} stroke="#ebeeeb" strokeWidth="26" strokeLinecap="round" />
        <ellipse cx={shoulder[0] + 8} cy={shoulder[1] + 8} rx="26" ry="20" fill={`rgb(${glow},60,50)`} />
        <line x1={shoulder[0]} y1={shoulder[1]} x2={elbow[0]} y2={elbow[1]} stroke={`rgb(${glow},90,60)`} strokeWidth="15" strokeLinecap="round" />
        <line x1={elbow[0]} y1={elbow[1]} x2={hand[0]} y2={hand[1]} stroke="#ebeeeb" strokeWidth="12" strokeLinecap="round" />
        <circle cx={shoulder[0]} cy={shoulder[1] - 8} r="15" fill="#ffaa3c" />
        <circle cx={head[0]} cy={head[1]} r="20" fill="#f0cdaa" />
        <ellipse cx={hand[0]} cy={floor} rx="20" ry="7" fill="rgba(80,255,160,.55)" />
        <text x="150" y={shoulder[1] + 4} fill="#fff" fontSize="13" fontWeight="700">Pectoralis major</text>
        <text x="150" y={shoulder[1] - 30} fill="#ffcf87" fontSize="13" fontWeight="700">Anterior deltoid</text>
        <text x="118" y={elbow[1]} fill="#ffb08a" fontSize="13" fontWeight="700">Triceps</text>
        <text x="238" y={hip[1] - 26} fill="#78ffbe" fontSize="13" fontWeight="700">Core braced</text>
      </svg>
      <div className="bg-brand-900 px-3 py-2 text-center text-sm font-bold text-white">{cue}</div>
    </div>
  );
}
