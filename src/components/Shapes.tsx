// The decorative shapes from the landing-page template. All are purely visual.
interface ShapeProps {
  className?: string;
}

const base = 'pointer-events-none absolute';

export function Rings({ className = '' }: ShapeProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" className={`${base} text-[#F00078] ${className}`}>
      {[56, 42, 28].map((r) => (
        <circle key={r} cx="60" cy="60" r={r} fill="none" stroke="currentColor" strokeWidth="7" />
      ))}
    </svg>
  );
}

export function HalfRing({ className = '' }: ShapeProps) {
  return (
    <svg aria-hidden="true" viewBox="0 -6 100 138" className={`${base} text-[#F00078] ${className}`}>
      <path d="M14 32 A86 86 0 0 0 100 118" fill="none" stroke="currentColor" strokeWidth="24" />
      <path d="M62 32 A38 38 0 0 1 100 -6 V32 Z" fill="currentColor" />
    </svg>
  );
}

export function Zigzag({ className = '' }: ShapeProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 34" className={`${base} text-[#EFA029] ${className}`}>
      {[13, 29].map((y) => (
        <path
          key={y}
          d={`M3 ${y} l15.6 -10 15.6 10 15.6 -10 15.6 10 15.6 -10 15.6 10`}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

export function Crosses({ className = '' }: ShapeProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 28 108" className={`${base} text-[#4D94BC] ${className}`}>
      {[14, 54, 94].map((y) => (
        <path key={y} d={`M5 ${y - 9} l18 18 M23 ${y - 9} l-18 18`} stroke="currentColor" strokeWidth="9" />
      ))}
    </svg>
  );
}

export function Dots({ className = '' }: ShapeProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={`${base} text-[#C7C7C7] ${className}`}>
      {[6, 28, 50, 72, 94].flatMap((x) =>
        [6, 28, 50, 72, 94].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.4" fill="currentColor" />)
      )}
    </svg>
  );
}

export function PlusLine({ className = '' }: ShapeProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 140 32" className={`${base} text-[#00CC2F] ${className}`}>
      <path d="M0 16 H82 M108 16 H140 M124 0 V32" stroke="currentColor" strokeWidth="9" />
    </svg>
  );
}

export function Bar({ className = '' }: ShapeProps) {
  return (
    <span aria-hidden="true" className={`${base} h-6 w-40 rounded-full border-[6px] border-[#4D94BC] ${className}`} />
  );
}

/** Drawn desk scene that fills the hero arch until the school adds its own photo. */
export function DeskIllustration() {
  return (
    <svg
      viewBox="0 0 416 502"
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-full"
      role="img"
      aria-label="Drawing of a school desk with books, pencils and a globe"
    >
      <rect width="416" height="502" fill="#4D94BC" />
      <circle cx="208" cy="196" r="128" fill="#EFA029" />
      {/* globe */}
      <path d="M262 172 a62 62 0 1 0 74 96" fill="none" stroke="#1B1A1C" strokeWidth="9" strokeLinecap="round" />
      <circle cx="300" cy="214" r="48" fill="#fff" />
      <path d="M264 196 q22 -26 44 -16 q8 14 -10 20 q-2 18 -20 14 z M306 218 q26 -8 34 6 q-8 24 -26 28 q-12 -16 -8 -34z" fill="#00CC2F" />
      <path d="M288 278 v34 M256 316 h70" stroke="#1B1A1C" strokeWidth="11" strokeLinecap="round" />
      {/* pencils in a pot */}
      <g strokeWidth="13">
        <path d="M86 262 L74 164" stroke="#F00078" />
        <path d="M106 262 V146" stroke="#fff" />
        <path d="M126 262 L142 172" stroke="#00CC2F" />
      </g>
      <path d="M67 166 l5 -20 9 18z M99 148 l7 -20 7 20z M136 171 l11 -17 3 20z" fill="#1B1A1C" />
      <path d="M66 246 h80 l-8 76 h-64z" fill="#1B1A1C" />
      <path d="M69 272 h74" stroke="#EFA029" strokeWidth="9" />
      {/* books */}
      <rect x="152" y="290" width="106" height="32" rx="4" fill="#F00078" />
      <rect x="164" y="258" width="88" height="32" rx="4" fill="#fff" />
      <rect x="156" y="230" width="98" height="28" rx="4" fill="#00CC2F" />
      <path d="M172 290 v32 M182 258 v32 M176 230 v28" stroke="#1B1A1C" strokeWidth="6" />
      {/* desk */}
      <rect y="322" width="416" height="26" fill="#1B1A1C" />
      <rect y="348" width="416" height="154" fill="#D7E7F0" />
      <path d="M52 348 v154 M364 348 v154" stroke="#00CC2F" strokeWidth="20" />
      <rect x="112" y="372" width="192" height="88" rx="8" fill="#fff" />
      <path d="M186 392 h44" stroke="#1B1A1C" strokeWidth="9" strokeLinecap="round" />
    </svg>
  );
}
