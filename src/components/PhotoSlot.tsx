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
  className?: string;
}

const SLOT_CONFIG: Record<
  PhotoVariant,
  { label: string; bg: string; Icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }
> = {
  'pupils-outdoor': { label: 'Outdoor play', bg: 'bg-[#4D94BC]', Icon: Compass },
  'pupils-reading': { label: 'Classroom reading', bg: 'bg-[#EFA029]', Icon: BookOpen },
  'pupils-stem': { label: 'Learning & inquiry', bg: 'bg-[#00CC2F]', Icon: Laptop },
  'campus': { label: 'School campus', bg: 'bg-[#4D94BC]', Icon: ShieldCheck },
  'sports': { label: 'Sports & athletics', bg: 'bg-[#00CC2F]', Icon: Trophy },
  'arts': { label: 'Arts & culture', bg: 'bg-[#F00078]', Icon: Palette },
  'music': { label: 'Music & debate', bg: 'bg-[#4D94BC]', Icon: Music },
  'library': { label: 'Library & reading hour', bg: 'bg-[#EFA029]', Icon: BookOpen },
  'ict': { label: 'ICT lab', bg: 'bg-[#F00078]', Icon: Laptop },
  'assembly': { label: 'Morning assembly', bg: 'bg-[#EFA029]', Icon: Users },
};

/** Coloured panel that holds the place of a photo until the school supplies one. */
export function PhotoSlot({ variant, caption, className = '' }: PhotoSlotProps) {
  const { label, bg, Icon } = SLOT_CONFIG[variant];

  return (
    <div
      role="img"
      aria-label={caption || label}
      className={`relative overflow-hidden select-none ${bg} ${className}`}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 320 240"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        stroke="#fff"
      >
        <g strokeWidth="9" opacity="0.55">
          <circle cx="288" cy="22" r="62" />
          <circle cx="288" cy="22" r="42" />
          <circle cx="288" cy="22" r="22" />
        </g>
        <path d="M22 204 l12 -9 12 9 12 -9 12 9 12 -9 12 9" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 26 l14 14 M36 26 l-14 14 M50 26 l14 14 M64 26 l-14 14" strokeWidth="6" />
      </svg>

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-4 text-center">
        <Icon className="h-11 w-11 text-[#1B1A1C]" strokeWidth={1.9} />
        <p className="mt-3 max-w-[16rem] rounded-full bg-white px-3 py-1 text-xs font-medium text-[#1B1A1C]">
          {caption || label}
        </p>
      </div>
    </div>
  );
}
