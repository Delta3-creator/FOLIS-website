import { Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { PageId, SCHOOL_BADGE_SRC, SCHOOL_INFO } from '../data/schoolContent';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="shield-top text-[#05182B]">
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 pb-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#D3E5FA] p-1 shadow-md">
                <img
                  src={SCHOOL_BADGE_SRC}
                  alt="Flower of Love International School badge"
                  className="h-full w-full rounded-full object-contain"
                />
              </span>
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-[#A3120B]">
                  {SCHOOL_INFO.name}
                </p>
                <p className="mt-0.5 text-sm italic text-[#05182B]/85">
                  &ldquo;{SCHOOL_INFO.motto}&rdquo;
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#05182B]/85">
              A welcoming learning community in {SCHOOL_INFO.town}, {SCHOOL_INFO.country}.
              Building confident readers, thoughtful citizens, and lifelong learners.
            </p>
            <p className="mt-4 inline-flex items-start gap-2 text-xs text-[#05182B]/85">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6B45]" aria-hidden="true" />
              <span>
                Child safeguarding notice: pupils&apos; photos are published only with
                signed parental consent and never with full names.
              </span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-semibold text-[#A3120B]">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#05182B]/85">
              {[
                { id: 'home' as PageId, label: 'Home' },
                { id: 'about' as PageId, label: 'About Us' },
                { id: 'admissions' as PageId, label: 'Admissions' },
                { id: 'news' as PageId, label: 'News & Gallery' },
                { id: 'contact' as PageId, label: 'Contact & Map' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="transition-colors hover:text-[#A3120B] hover:underline hover:underline-offset-4"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics & Staff */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-semibold text-[#A3120B]">
              Academics &amp; Families
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#05182B]/85">
              {[
                { id: 'calendar' as PageId, label: 'School Calendar (By Term)' },
                { id: 'curriculum' as PageId, label: 'Curriculum (Class & Term)' },
                { id: 'resources' as PageId, label: 'Searchable Resources' },
                { id: 'staff-guide' as PageId, label: 'Staff Guide & Admin Plan' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="transition-colors hover:text-[#A3120B] hover:underline hover:underline-offset-4"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-semibold text-[#A3120B]">Contact Office</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#05182B]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#05182B]/85" aria-hidden="true" />
                <span>{SCHOOL_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#05182B]/85" aria-hidden="true" />
                <span className="flex flex-col gap-1">
                  <a
                    href={`tel:${SCHOOL_INFO.phone.replace(/[^\d+]/g, '')}`}
                    className="hover:text-[#A3120B] hover:underline"
                  >
                    {SCHOOL_INFO.phone}
                  </a>
                  <a
                    href={`tel:${SCHOOL_INFO.phoneAlt.replace(/[^\d+]/g, '')}`}
                    className="hover:text-[#A3120B] hover:underline"
                  >
                    {SCHOOL_INFO.phoneAlt}
                  </a>
                </span>
              </li>
              {SCHOOL_INFO.email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#05182B]/85" aria-hidden="true" />
                  <a
                    href={`mailto:${SCHOOL_INFO.email}`}
                    className="break-all hover:text-[#A3120B] hover:underline"
                  >
                    {SCHOOL_INFO.email}
                  </a>
                </li>
              )}
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#05182B]/85" aria-hidden="true" />
                <span>{SCHOOL_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="bg-[#05182B] text-[#E4F0FE]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-4 text-xs sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            &copy; {new Date().getFullYear()} {SCHOOL_INFO.name}. All rights reserved.
          </p>
          <p>Motto: &ldquo;{SCHOOL_INFO.motto}&rdquo; &middot; {SCHOOL_INFO.town}, Ghana</p>
        </div>
      </div>
    </footer>
  );
}
