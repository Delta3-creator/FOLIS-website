import React from 'react';
import { BookOpen, Compass, Laptop, Music, ShieldCheck, Trophy, Palette, Users } from 'lucide-react';

export type PhotoVariant =
  | 'pupils-outdoor'
  | 'pupils-reading'
  | 'pupils-stem'
  | 'campus'
  | 'sports'
  | 'arts'
  | 'music'
  | 'library'
  | 'ict'
  | 'assembly';

interface PhotoSlotProps {
  variant: PhotoVariant;
  caption?: string;
  compact?: boolean;
  className?: string;
  darkSurface?: boolean;
}

const SLOT_CONFIG: Record<
  PhotoVariant,
  {
    label: string;
    bg: string;
    accent: string;
    iconBg: string;
    Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  }
> = {
  'pupils-outdoor': {
    label: 'Outdoor play',
    bg: 'from-[#E4F0FF] via-[#D6E7FF] to-[#F4F8FF]',
    accent: '#A00D03',
    iconBg: 'bg-white/90 text-[#A00D03]',
    Icon: Compass,
  },
  'pupils-reading': {
    label: 'Classroom reading',
    bg: 'from-[#F7ECEC] via-[#F2E3E2] to-[#E4F0FF]',
    accent: '#000E1E',
    iconBg: 'bg-white/90 text-[#000E1E]',
    Icon: BookOpen,
  },
  'pupils-stem': {
    label: 'Learning & inquiry',
    bg: 'from-[#E4F0FF] via-[#DCEAEF] to-[#EBF5EE]',
    accent: '#448D61',
    iconBg: 'bg-white/90 text-[#448D61]',
    Icon: Laptop,
  },
  campus: {
    label: 'School campus',
    bg: 'from-[#E4F0FF] via-[#EBF2FC] to-[#FFFFFF]',
    accent: '#000E1E',
    iconBg: 'bg-white/95 text-[#A00D03]',
    Icon: ShieldCheck,
  },
  sports: {
    label: 'Sports & athletics',
    bg: 'from-[#EBF5EE] via-[#E4F0FF] to-[#D6E6FB]',
    accent: '#448D61',
    iconBg: 'bg-white/90 text-[#448D61]',
    Icon: Trophy,
  },
  arts: {
    label: 'Arts & culture',
    bg: 'from-[#F8ECEB] via-[#FCEFED] to-[#E4F0FF]',
    accent: '#A00D03',
    iconBg: 'bg-white/90 text-[#A00D03]',
    Icon: Palette,
  },
  music: {
    label: 'Music & debate',
    bg: 'from-[#E4F0FF] via-[#EDEFF7] to-[#F8ECEB]',
    accent: '#000E1E',
    iconBg: 'bg-white/90 text-[#000E1E]',
    Icon: Music,
  },
  library: {
    label: 'Library & reading hour',
    bg: 'from-[#F6F9FF] via-[#E4F0FF] to-[#D9E9FF]',
    accent: '#000E1E',
    iconBg: 'bg-white/90 text-[#A00D03]',
    Icon: BookOpen,
  },
  ict: {
    label: 'ICT lab',
    bg: 'from-[#E4F0FF] via-[#D8E5F8] to-[#E9F1FC]',
    accent: '#000E1E',
    iconBg: 'bg-white/90 text-[#000E1E]',
    Icon: Laptop,
  },
  assembly: {
    label: 'Morning assembly',
    bg: 'from-[#F7EAE9] via-[#E4F0FF] to-[#EBF5EE]',
    accent: '#A00D03',
    iconBg: 'bg-white/90 text-[#A00D03]',
    Icon: Users,
  },
};

export function PhotoSlot({
  variant,
  caption,
  compact = false,
  className = '',
  darkSurface = false,
}: PhotoSlotProps) {
  const cfg = SLOT_CONFIG[variant];
  const Icon = cfg.Icon;

  return (
    <div
      role="img"
      aria-label={caption || cfg.label}
      className={`relative overflow-hidden select-none ${
        darkSurface
          ? 'bg-gradient-to-br from-white/12 via-white/6 to-[#A00D03]/25 text-white'
          : `bg-gradient-to-br ${cfg.bg} text-[#000E1E]`
      } ${className}`}
    >
      {/* Subtle botanical & academic motif inspired by the school badge */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        viewBox="0 0 320 240"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle
          cx="265"
          cy="48"
          r="76"
          fill={darkSurface ? 'rgba(228,240,255,0.09)' : 'rgba(255,255,255,0.65)'}
        />
        <circle
          cx="46"
          cy="210"
          r="92"
          fill={darkSurface ? 'rgba(160,13,3,0.18)' : 'rgba(160,13,3,0.05)'}
        />
        <path
          d="M-10 185 C 65 130, 140 225, 225 162 C 265 132, 295 140, 335 120"
          fill="none"
          stroke={darkSurface ? 'rgba(228,240,255,0.18)' : 'rgba(0,14,30,0.08)'}
          strokeWidth="1.5"
        />
        <path
          d="M210 198 C 218 176, 238 166, 258 170 C 250 192, 232 204, 210 198 Z"
          fill={darkSurface ? 'rgba(68,141,97,0.32)' : 'rgba(68,141,97,0.18)'}
        />
        <path
          d="M254 198 C 262 182, 276 176, 290 179 C 284 194, 270 202, 254 198 Z"
          fill={darkSurface ? 'rgba(160,13,3,0.35)' : 'rgba(160,13,3,0.12)'}
        />
      </svg>

      {/* Center slot marker */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-4 text-center">
        <div
          className={`flex items-center justify-center rounded-2xl shadow-sm ${
            compact ? 'h-10 w-10' : 'h-12 w-12'
          } ${darkSurface ? 'bg-white/15 text-white backdrop-blur-sm' : cfg.iconBg}`}
        >
          <Icon className={compact ? 'h-5 w-5' : 'h-6 w-6'} strokeWidth={1.7} />
        </div>
        {!compact && (
          <div className="mt-3 max-w-[16rem]">
            <p
              className={`text-xs font-medium tracking-wide ${
                darkSurface ? 'text-white/95' : 'text-[#000E1E]'
              }`}
            >
              {caption || cfg.label}
            </p>
          </div>
        )}
        {compact && caption && (
          <p
            className={`mt-2 max-w-[9rem] text-[10px] font-medium leading-tight ${
              darkSurface ? 'text-white/90' : 'text-[#000E1E]/80'
            }`}
          >
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}
