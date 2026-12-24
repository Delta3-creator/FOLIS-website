import { useEffect, useState } from 'react';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { SCHOOL_INFO, SCHOOL_MAP } from '../data/schoolContent';

/** Live Google Map (no API key needed). Edit SCHOOL_MAP in schoolContent.ts to move the pin. */
export function SchoolMap({ className = '' }: { className?: string }) {
  const place = encodeURIComponent(SCHOOL_MAP.query);
  const [blocked, setBlocked] = useState(false);

  // Some in-app previews forbid embedded pages, which would leave an empty box.
  useEffect(() => {
    const onViolation = (e: SecurityPolicyViolationEvent) => {
      if (/^(frame|child|default)-src/.test(e.effectiveDirective)) setBlocked(true);
    };
    document.addEventListener('securitypolicyviolation', onViolation);
    return () => document.removeEventListener('securitypolicyviolation', onViolation);
  }, []);

  return (
    <div className={`overflow-hidden rounded-3xl bg-white ring-1 ring-[#05182B]/8 soft-card-shadow ${className}`}>
      {blocked ? (
        <div className="flex h-72 w-full flex-col items-center justify-center bg-[#D3E5FA] p-6 text-center sm:h-80">
          <MapPin className="h-8 w-8 text-[#A3120B]" aria-hidden="true" />
          <p className="mt-3 font-display text-lg font-semibold text-[#05182B]">
            {SCHOOL_INFO.name}
          </p>
          <p className="mt-1 max-w-xs text-sm text-[#05182B]/75">
            The live map can&apos;t be shown in this viewer. Use the buttons below to
            open it in Google Maps.
          </p>
        </div>
      ) : (
        <iframe
          title={`Map to ${SCHOOL_INFO.name}, ${SCHOOL_INFO.town}`}
          src={`https://www.google.com/maps?q=${place}&z=${SCHOOL_MAP.zoom}&output=embed`}
          className="block h-72 w-full border-0 sm:h-80"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}
      <div className="p-5">
        <p className="mb-3 text-xs leading-relaxed text-[#05182B]/70">
          Plus code: {SCHOOL_MAP.plusCode}
        </p>
        <div className="flex flex-wrap gap-2.5">
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${place}&destination_place_id=${SCHOOL_MAP.placeId}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#A3120B] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#7A0806]"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            <span>Directions from my location</span>
          </a>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${place}&query_place_id=${SCHOOL_MAP.placeId}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#05182B]/18 px-5 text-xs font-semibold text-[#05182B] transition-colors hover:bg-[#D3E5FA]"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>Open in Google Maps</span>
          </a>
        </div>
      </div>
    </div>
  );
}
