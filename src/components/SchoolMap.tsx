import { ExternalLink, Navigation } from 'lucide-react';
import { SCHOOL_INFO, SCHOOL_MAP } from '../data/schoolContent';

/** Live Google Map (no API key needed). Edit SCHOOL_MAP in schoolContent.ts to move the pin. */
export function SchoolMap({ className = '' }: { className?: string }) {
  const place = encodeURIComponent(SCHOOL_MAP.query);

  return (
    <div className={`overflow-hidden rounded-3xl bg-white ring-1 ring-[#000E1E]/8 soft-card-shadow ${className}`}>
      <iframe
        title={`Map to ${SCHOOL_INFO.name}, ${SCHOOL_INFO.town}`}
        src={`https://www.google.com/maps?q=${place}&z=${SCHOOL_MAP.zoom}&output=embed`}
        className="block h-72 w-full border-0 sm:h-80"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="p-5">
        <p className="mb-3 text-xs leading-relaxed text-[#000E1E]/70">
          Plus code: {SCHOOL_MAP.plusCode}
        </p>
        <div className="flex flex-wrap gap-2.5">
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${place}&destination_place_id=${SCHOOL_MAP.placeId}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#A00D03] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#7D0902]"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            <span>Directions from my location</span>
          </a>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${place}&query_place_id=${SCHOOL_MAP.placeId}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#000E1E]/18 px-5 text-xs font-semibold text-[#000E1E] transition-colors hover:bg-[#E4F0FF]"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>Open in Google Maps</span>
          </a>
        </div>
      </div>
    </div>
  );
}
