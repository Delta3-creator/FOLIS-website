// Hand-drawn school doodles from the landing-page template. All are purely visual.
import type { ReactNode } from 'react';

interface DoodleProps {
  className?: string;
}

function Doodle({ className = '', box = '0 0 64 64', children }: DoodleProps & { box?: string; children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={box}
      className={`pointer-events-none absolute ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export function Protractor({ className = '' }: DoodleProps) {
  return (
    <Doodle className={`text-[#EDB48F] ${className}`}>
      <g transform="rotate(-36 32 32)">
        <path d="M4 42 a28 28 0 0 1 56 0 z M18 37 a14 14 0 0 1 28 0 z" />
        <path d="M8 36 l4 1 M11 28 l4 2 M17 21 l3 4 M24 16 l2 5 M32 14 v5 M40 16 l-2 5 M47 21 l-3 4 M53 28 l-4 2 M56 36 l-4 1" />
      </g>
    </Doodle>
  );
}

export function ClosedBook({ className = '' }: DoodleProps) {
  return (
    <Doodle className={`text-[#8FA9B8] ${className}`}>
      <path d="M22 8 L58 11 Q61 12 59 15 L40 50 Q38 54 34 54 L8 52 Q2 51 5 46 Z" />
      <path d="M5 46 Q6 43 10 43 L36 45 Q39 45 40 42 L58 11 M9 48 L35 50 M28 14 L46 16 L41 26 L23 24 Z M20 30 L36 31.5 M31 11 L14 43" />
    </Doodle>
  );
}

export function Crayon({ className = '' }: DoodleProps) {
  return (
    <Doodle className={`text-[#8ED3DC] ${className}`}>
      <g transform="rotate(-38 32 32)">
        <path d="M2 25 h42 v14 H2 q-3 -7 0 -14 z M8 25 v14 M38 25 v14 M44 27 l12 3 q3 2 0 4 l-12 3 M14 32 h18" />
      </g>
    </Doodle>
  );
}

export function OpenBook({ className = '' }: DoodleProps) {
  return (
    <Doodle className={`text-[#CDB59F] ${className}`}>
      <g transform="rotate(-20 32 32)">
        <path d="M32 18 Q20 8 5 13 V45 Q20 40 32 50 Q44 40 59 45 V13 Q44 8 32 18 Z M32 18 V50 M5 17 H2 V50 Q20 45 32 55 Q44 45 62 50 V17 H59" />
        <path d="M11 21 q8 -2 15 3 M11 28 q8 -2 15 3 M11 35 q8 -2 15 3 M53 21 q-8 -2 -15 3 M53 28 q-8 -2 -15 3 M53 35 q-8 -2 -15 3" />
      </g>
    </Doodle>
  );
}
