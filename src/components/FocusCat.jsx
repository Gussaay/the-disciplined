// The focus cat: an original drawing (SVG shapes, no images) who sits on
// her chair while you work. Her face follows the timer — awake and
// determined during a focus session, asleep through the break, delighted
// when a session completes and she brings a gift. Animations are SMIL so
// they run anywhere the app does, with no extra weight.
export default function FocusCat({ mood = 'idle', className = '' }) {
  const orange = '#F0A24E';
  const cream = '#FBE3C2';
  const pink = '#F2A49B';
  const ink = '#3A2A1A';
  return (
    <svg viewBox="0 0 220 180" className={className} role="img" aria-label="Focus cat">
      {/* the chair */}
      <rect x="45" y="12" width="130" height="100" rx="20" fill="#1D6059" />
      <rect x="57" y="24" width="106" height="76" rx="14" fill="#27695F" />
      <circle cx="86" cy="48" r="3" fill="#17493F" />
      <circle cx="134" cy="48" r="3" fill="#17493F" />
      <circle cx="86" cy="76" r="3" fill="#17493F" />
      <circle cx="134" cy="76" r="3" fill="#17493F" />
      <rect x="36" y="104" width="148" height="17" rx="8" fill="#17493F" />
      <rect x="50" y="121" width="10" height="14" rx="3" fill="#123C33" />
      <rect x="160" y="121" width="10" height="14" rx="3" fill="#123C33" />

      {/* tail, wagging while she watches you work */}
      <g>
        {mood === 'focus' && (
          <animateTransform attributeName="transform" type="rotate" values="0 138 108; 5 138 108; 0 138 108" dur="1.6s" repeatCount="indefinite" />
        )}
        <path d="M136 100 C 168 98, 182 112, 166 123 C 154 131, 141 124, 139 114 C 138 108, 137 104, 136 100 Z" fill={orange} />
        <path d="M160 108 C 166 112, 166 117, 161 121" stroke="#D97F26" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>

      {/* body, breathing slowly when she sleeps */}
      <g>
        {mood === 'sleep' && (
          <animateTransform attributeName="transform" type="translate" values="0 0; 0 1.6; 0 0" dur="3.2s" repeatCount="indefinite" />
        )}
        <ellipse cx="110" cy="88" rx="31" ry="25" fill={orange} />
        <ellipse cx="110" cy="97" rx="17" ry="15" fill={cream} />
        <path d="M84 78 C 88 80, 90 83, 91 87" stroke="#D97F26" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M136 78 C 132 80, 130 83, 129 87" stroke="#D97F26" strokeWidth="3" fill="none" strokeLinecap="round" />
        <ellipse cx="95" cy="111" rx="9" ry="5" fill={orange} />
        <ellipse cx="125" cy="111" rx="9" ry="5" fill={orange} />
      </g>

      {/* head */}
      <g>
        {mood === 'focus' && (
          <animateTransform attributeName="transform" type="translate" values="0 0; 0 1.2; 0 0" dur="2.4s" repeatCount="indefinite" />
        )}
        <path d="M93 37 L88 15 L107 26 Z" fill={orange} />
        <path d="M127 37 L132 15 L113 26 Z" fill={orange} />
        <path d="M94 32 L91 20 L103 27 Z" fill={pink} />
        <path d="M126 32 L129 20 L117 27 Z" fill={pink} />
        <circle cx="110" cy="52" r="24" fill={orange} />
        <path d="M102 31 L102 37 M110 29 L110 35 M118 31 L118 37" stroke="#D97F26" strokeWidth="2.6" strokeLinecap="round" />
        {mood === 'sleep' ? (
          <>
            <path d="M94 52 Q 101 57 108 52" stroke={ink} strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <path d="M112 52 Q 119 57 126 52" stroke={ink} strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <circle cx="110" cy="62" r="2.6" fill="none" stroke={ink} strokeWidth="2" />
          </>
        ) : mood === 'happy' ? (
          <>
            <path d="M94 54 Q 101 46 108 54" stroke={ink} strokeWidth="2.6" fill="none" strokeLinecap="round" />
            <path d="M112 54 Q 119 46 126 54" stroke={ink} strokeWidth="2.6" fill="none" strokeLinecap="round" />
            <path d="M103 60 Q 110 68 117 60 Q 110 63 103 60 Z" fill={ink} />
            <circle cx="90" cy="60" r="4" fill={pink} opacity="0.75" />
            <circle cx="130" cy="60" r="4" fill={pink} opacity="0.75" />
          </>
        ) : (
          <>
            {mood === 'focus' && (
              <>
                <path d="M94 43 L107 46" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
                <path d="M126 43 L113 46" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
              </>
            )}
            <circle cx="101" cy="52" r="2.8" fill={ink} />
            <circle cx="119" cy="52" r="2.8" fill={ink} />
            <path d="M106 62 Q 110 65 114 62" stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        )}
        <ellipse cx="110" cy="58" rx="3" ry="2.2" fill={pink} />
        <path d="M76 56 L90 58 M77 64 L90 62 M144 56 L130 58 M143 64 L130 62" stroke={ink} strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
      </g>

      {/* sleep talk */}
      {mood === 'sleep' && (
        <g fill="#7C8DA6" fontWeight="bold" fontFamily="inherit">
          <text x="142" y="34" fontSize="15">
            Z
            <animate attributeName="opacity" values="0.2;1;0.2" dur="2.6s" repeatCount="indefinite" />
          </text>
          <text x="154" y="22" fontSize="11">
            Z
            <animate attributeName="opacity" values="1;0.2;1" dur="2.6s" repeatCount="indefinite" />
          </text>
        </g>
      )}
    </svg>
  );
}
