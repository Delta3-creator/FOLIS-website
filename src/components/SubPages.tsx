import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CalendarDays,
  Check,
  Clock,
  FileText,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import {
  ACTIVITIES,
  CALENDAR_ENTRIES,
  CURRICULUM_ITEMS,
  NEWS_ITEMS,
  PageId,
  RESOURCES,
  SCHOOL_BADGE_SRC,
  SCHOOL_INFO,
  STAFF_GUIDE_STEPS,
  STAFF_ROLES,
} from '../data/schoolContent';
import { PhotoSlot } from './PhotoSlot';
import { EnquiryForm } from './EnquiryForm';
import { SchoolMap } from './SchoolMap';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  onBackHome: () => void;
}

function PageHeader({ kicker, title, description, onBackHome }: PageHeaderProps) {
  return (
    <section className="bg-gradient-to-b from-[#E4F0FF] to-[#F6F9FF] pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#000E1E]/70 transition-colors hover:text-[#A00D03]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>
        <p className="mt-5 text-sm font-medium text-[#448D61]">{kicker}</p>
        <h1 className="mt-2 max-w-3xl font-serif text-4xl font-bold tracking-tight text-[#A00D03] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#000E1E]/75">
          {description}
        </p>
      </div>
    </section>
  );
}

export function AboutPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <div className="animate-gentle-rise">
      <PageHeader
        kicker={`About · ${SCHOOL_INFO.town}, ${SCHOOL_INFO.country}`}
        title="Rooted in care, guided by knowledge."
        description={`Learn about the mission, values, safeguarding commitment, and leadership of ${SCHOOL_INFO.name}.`}
        onBackHome={() => onNavigate('home')}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex flex-col items-center rounded-[2.25rem] bg-[#E4F0FF] p-8 text-center">
                <span className="flex h-36 w-36 items-center justify-center overflow-hidden rounded-full bg-white p-2 shadow-md">
                  <img
                    src={SCHOOL_BADGE_SRC}
                    alt="Flower of Love International School badge"
                    className="h-full w-full rounded-full object-contain"
                  />
                </span>
                <p className="mt-5 font-serif text-2xl font-bold text-[#000E1E]">
                  {SCHOOL_INFO.name}
                </p>
                <p className="mt-1 text-sm font-medium italic text-[#A00D03]">
                  &ldquo;{SCHOOL_INFO.motto}&rdquo;
                </p>
                <p className="mt-3 text-xs text-[#000E1E]/65">
                  Badge symbols: Heart &amp; flower (love and care), open book
                  (learning), graduation cap (achievement).
                </p>
              </div>
            </div>
            <div className="space-y-6 lg:col-span-7">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#000E1E] sm:text-3xl">
                  Our Story
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#000E1E]/78 sm:text-base">
                  {SCHOOL_INFO.name} is a school in {SCHOOL_INFO.town}, in the
                  Greater Accra Region of Ghana. We teach {SCHOOL_INFO.levelsLabel},
                  so children can learn and grow with us from their earliest years
                  until they sit the BECE.
                </p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-3xl bg-[#F6F9FF] p-6 ring-1 ring-[#000E1E]/6">
                  <h3 className="font-serif text-xl font-semibold text-[#A00D03]">
                    Our Mission
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#000E1E]/75">
                    To give every child strong literacy and numeracy, good morals, and
                    the confidence to use what they learn, in a school led by love.
                  </p>
                </div>
                <div className="rounded-3xl bg-[#F6F9FF] p-6 ring-1 ring-[#000E1E]/6">
                  <h3 className="font-serif text-xl font-semibold text-[#A00D03]">
                    Our Vision
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#000E1E]/75">
                    To raise knowledgeable, caring, and responsible young people who
                    serve their families, their community, and Ghana.
                  </p>
                </div>
              </div>
              <div className="rounded-3xl bg-[#EBF5EE] p-6 ring-1 ring-[#448D61]/20">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#448D61]" />
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#000E1E]">
                      Safeguarding &amp; Photo Consent Policy
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#000E1E]/75">
                      We protect children’s privacy online. Pupils’ photographs are
                      only uploaded after signed parental consent is confirmed, and
                      full pupil names are never displayed beside images.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function AdmissionsPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const steps = [
    {
      num: '01',
      title: 'Enquire or Visit',
      detail: 'Complete the enquiry form, call our office, or message us on WhatsApp to ask about available spaces.',
    },
    {
      num: '02',
      title: 'Collect & Submit Form',
      detail: 'Pick up the admission form at the school office or ask us about it on WhatsApp.',
    },
    {
      num: '03',
      title: 'Child Placement Chat',
      detail: 'Meet our headteacher and class teacher to place your child comfortably at the right learning level.',
    },
    {
      num: '04',
      title: 'Welcome & Orientation',
      detail: 'Receive the approved booklist, uniform details, term calendar, and reopening date.',
    },
  ];

  return (
    <div className="animate-gentle-rise">
      <PageHeader
        kicker={`Admissions · ${SCHOOL_INFO.academicYear}`}
        title="Joining Flower of Love International School"
        description="Clear, supportive steps for families applying to Crèche, Kindergarten, Primary, or Junior High School."
        onBackHome={() => onNavigate('home')}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-7">
              <div>
                <h2 className="font-serif text-3xl font-bold text-[#000E1E]">
                  How to Apply
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {steps.map((s) => (
                    <div
                      key={s.num}
                      className="rounded-3xl bg-[#F6F9FF] p-6 ring-1 ring-[#000E1E]/6"
                    >
                      <p className="text-xs font-semibold text-[#A00D03]">
                        Step {s.num}
                      </p>
                      <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#000E1E]">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#000E1E]/75">
                        {s.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-[#000E1E]">
                  Documents Checklist
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#000E1E]/80">
                  {[
                    'Completed admission application form',
                    'Copy of birth certificate or weighing card',
                    'Recent passport-sized photographs of learner',
                    'Most recent school report (for transfer learners)',
                    'Completed parental photo consent sheet (optional)',
                  ].map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#448D61]" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl bg-[#E4F0FF] p-6">
                <h3 className="font-serif text-xl font-semibold text-[#000E1E]">
                  Fee Schedule &amp; Uniform Details
                </h3>
                <p className="mt-2 text-sm text-[#000E1E]/75">
                  Please collect the current term fee sheet and uniform list from the
                  school office, or call {SCHOOL_INFO.phone}.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('resources')}
                  className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-[#000E1E] px-5 text-xs font-semibold text-white hover:bg-[#0C2138]"
                >
                  <FileText className="h-4 w-4" />
                  <span>Go to Resources &amp; Forms</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-24">
                <EnquiryForm
                  id="admissions-enquiry"
                  title="Send an Admissions Enquiry"
                  subtitle="We respond during school office hours by phone or WhatsApp."
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function NewsGalleryPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const [filter, setFilter] = useState<'All' | 'News' | 'Event' | 'Announcement'>('All');
  const items =
    filter === 'All' ? NEWS_ITEMS : NEWS_ITEMS.filter((i) => i.type === filter);

  return (
    <div className="animate-gentle-rise">
      <PageHeader
        kicker="News, Events & Gallery"
        title="School stories, notices, and consented photos."
        description="Stay informed on upcoming PTA meetings, celebrations, and reopening dates. All photos follow parental consent rules."
        onBackHome={() => onNavigate('home')}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-3xl font-bold text-[#000E1E]">
              Latest Updates
            </h2>
            <div className="inline-flex flex-wrap gap-1 rounded-full bg-[#E4F0FF] p-1">
              {(['All', 'News', 'Event', 'Announcement'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFilter(t)}
                  className={`h-9 rounded-full px-4 text-xs font-semibold transition-colors ${
                    filter === t
                      ? 'bg-[#A00D03] text-white'
                      : 'text-[#000E1E]/80 hover:bg-white'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {items.map((item) => (
              <article
                key={item.id}
                className="flex gap-4 rounded-3xl bg-[#F6F9FF] p-6 ring-1 ring-[#000E1E]/6"
              >
                <div className="flex h-[4.5rem] w-[4rem] shrink-0 flex-col items-center justify-center rounded-2xl bg-[#000E1E] text-white">
                  <span className="font-serif text-lg font-bold tabular-nums">
                    {item.day}
                  </span>
                  <span className="text-[11px] text-[#E4F0FF]/85">{item.month}</span>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#000E1E]/60">
                    <span className="text-[#A00D03]">{item.type}</span> &middot;{' '}
                    {item.location}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#000E1E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#000E1E]/75">
                    {item.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16">
            <h2 className="font-serif text-3xl font-bold text-[#A00D03]">
              Campus Photo Gallery
            </h2>
            <p className="mt-2 text-sm text-[#000E1E]/70">
              Learning, sport, culture, and community at Flower of Love. No
              pupils&apos; full names are published.
            </p>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {ACTIVITIES.map((tile) => (
                <figure
                  key={tile.id}
                  className="overflow-hidden rounded-3xl bg-white soft-card-shadow"
                >
                  <PhotoSlot
                    variant={tile.variant}
                    caption={tile.caption}
                    className="aspect-[4/3] w-full"
                  />
                  <figcaption className="flex items-baseline justify-between px-5 py-4">
                    <span className="font-serif text-lg font-semibold text-[#000E1E]">
                      {tile.title}
                    </span>
                    <span className="text-xs text-[#000E1E]/55">{tile.category}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function CalendarPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const [activeTerm, setActiveTerm] = useState<'Term 1' | 'Term 2' | 'Term 3'>('Term 1');
  const entries = CALENDAR_ENTRIES.filter((e) => e.term === activeTerm);

  return (
    <div className="animate-gentle-rise">
      <PageHeader
        kicker={`School Calendar · ${SCHOOL_INFO.academicYear}`}
        title="Key term dates at a glance"
        description="Browse reopening dates, examinations, PTA meetings, and celebrations organized by term."
        onBackHome={() => onNavigate('home')}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex flex-wrap gap-1.5 rounded-full bg-[#E4F0FF] p-1.5">
            {(['Term 1', 'Term 2', 'Term 3'] as const).map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setActiveTerm(term)}
                className={`inline-flex h-10 items-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors ${
                  activeTerm === term
                    ? 'bg-[#A00D03] text-white'
                    : 'text-[#000E1E]/80 hover:bg-white'
                }`}
              >
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                <span>{term}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl bg-white ring-1 ring-[#000E1E]/10 soft-card-shadow">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#E4F0FF] text-xs font-semibold text-[#000E1E]">
                  <tr>
                    <th className="px-5 py-4">Date</th>
                    <th className="px-5 py-4">Event</th>
                    <th className="px-5 py-4">Audience</th>
                    <th className="px-5 py-4">Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#000E1E]/8">
                  {entries.map((entry) => (
                    <tr key={entry.id} className="hover:bg-[#F6F9FF]">
                      <td className="whitespace-nowrap px-5 py-4 font-medium text-[#A00D03] tabular-nums">
                        {entry.dateLabel}
                      </td>
                      <td className="px-5 py-4 font-semibold text-[#000E1E]">
                        {entry.event}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-[#000E1E]/75">
                        {entry.audience}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-xs text-[#000E1E]/65">
                        {entry.category}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-5 text-xs text-[#000E1E]/60">
            Term, mid-term, and BECE dates are from the Ghana Education Service
            2026/2027 calendar for basic schools. Dates marked “To be announced” are
            set by the school. Please confirm with the office before making plans.
          </p>
        </div>
      </section>
    </div>
  );
}

export function CurriculumPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const [level, setLevel] = useState<'KG' | 'Primary' | 'JHS'>('Primary');
  const [term, setTerm] = useState<'All' | 'Term 1' | 'Term 2' | 'Term 3'>('All');

  const items = CURRICULUM_ITEMS.filter(
    (c) => c.level === level && (term === 'All' || c.term === term)
  );

  return (
    <div className="animate-gentle-rise">
      <PageHeader
        kicker="Curriculum & Schemes of Learning"
        title="Subjects by class level and term"
        description="An outline of what learners study at each level. Topics and timing may vary by class, so ask the teacher for the current scheme of learning."
        onBackHome={() => onNavigate('home')}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex flex-wrap gap-1 rounded-full bg-[#E4F0FF] p-1">
              {(['KG', 'Primary', 'JHS'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevel(lvl)}
                  className={`h-10 rounded-full px-5 text-sm font-semibold transition-colors ${
                    level === lvl
                      ? 'bg-[#A00D03] text-white'
                      : 'text-[#000E1E]/80 hover:bg-white'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <div className="inline-flex flex-wrap gap-1 rounded-full bg-[#F2F6FC] p-1 ring-1 ring-[#000E1E]/8">
              {(['All', 'Term 1', 'Term 2', 'Term 3'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTerm(t)}
                  className={`h-9 rounded-full px-4 text-xs font-semibold transition-colors ${
                    term === t
                      ? 'bg-[#000E1E] text-white'
                      : 'text-[#000E1E]/75 hover:bg-white'
                  }`}
                >
                  {t === 'All' ? 'All Terms' : t}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-3xl bg-[#F6F9FF] p-6 ring-1 ring-[#000E1E]/6"
              >
                <div>
                  <p className="text-xs font-medium text-[#000E1E]/60">
                    {item.level} &middot; {item.term}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#000E1E]">
                    {item.subject}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#000E1E]/75">
                    {item.overview}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function ResourcesPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState('All Levels');

  const results = useMemo(() => {
    return RESOURCES.filter((r) => {
      const matchesLevel =
        levelFilter === 'All Levels' || r.classLevel === levelFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q);
      return matchesLevel && matchesQuery;
    });
  }, [query, levelFilter]);

  return (
    <div className="animate-gentle-rise">
      <PageHeader
        kicker="Resources & Downloads"
        title="Searchable forms, booklists, and revision packs."
        description="Find the school document you need and request a copy from the office on WhatsApp."
        onBackHome={() => onNavigate('home')}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#000E1E]/45"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search booklists, forms, syllabus..."
                aria-label="Search school resources"
                className="h-11 w-full rounded-full border border-[#000E1E]/15 bg-[#F8FAFE] pr-4 pl-11 text-sm text-[#000E1E] focus:border-[#A00D03] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="inline-flex flex-wrap gap-1 rounded-full bg-[#E4F0FF] p-1">
              {['All Levels', 'KG', 'Primary', 'JHS'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`h-9 rounded-full px-4 text-xs font-semibold transition-colors ${
                    levelFilter === lvl
                      ? 'bg-[#A00D03] text-white'
                      : 'text-[#000E1E]/80 hover:bg-white'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {results.length === 0 ? (
            <div className="mt-10 rounded-3xl bg-[#F6F9FF] p-10 text-center">
              <p className="font-serif text-xl font-semibold text-[#000E1E]">
                No matching documents found
              </p>
              <p className="mt-2 text-sm text-[#000E1E]/65">
                Try a different search word or reset the class level filter.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {results.map((res) => (
                <article
                  key={res.id}
                  className="flex flex-col justify-between rounded-3xl bg-white p-6 ring-1 ring-[#000E1E]/10 soft-card-shadow"
                >
                  <div>
                    <p className="text-xs font-medium text-[#000E1E]/60">
                      <span className="text-[#A00D03]">{res.category}</span>{' '}
                      &middot; {res.classLevel} &middot; {res.term}
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-[#000E1E]">
                      {res.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#000E1E]/75">
                      {res.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#000E1E]/8 pt-4">
                    <span className="text-xs text-[#000E1E]/55">
                      Available from the school office
                    </span>
                    <a
                      href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(
                        `Hello ${SCHOOL_INFO.name}, please may I have a copy of: ${res.title}.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#E4F0FF] px-4 text-xs font-semibold text-[#000E1E] whitespace-nowrap transition-colors hover:bg-[#A00D03] hover:text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Request a copy</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export function ContactPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const whatsappHref = `https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${SCHOOL_INFO.name}, I would like to get in touch.`
  )}`;

  return (
    <div className="animate-gentle-rise">
      <PageHeader
        kicker="Contact Us"
        title="Reach our school office directly."
        description="Call, message us on WhatsApp, or visit during school hours."
        onBackHome={() => onNavigate('home')}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl bg-[#E4F0FF] p-7">
                <h2 className="font-serif text-2xl font-bold text-[#000E1E]">
                  School Office Details
                </h2>
                <dl className="mt-5 space-y-4 text-sm text-[#000E1E]/85">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#A00D03]" />
                    <div>
                      <dt className="font-semibold text-[#000E1E]">Location</dt>
                      <dd>{SCHOOL_INFO.address}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#A00D03]" />
                    <div>
                      <dt className="font-semibold text-[#000E1E]">Phone</dt>
                      <dd>
                        <a className="hover:underline" href={`tel:${SCHOOL_INFO.phone.replace(/[^\d+]/g, '')}`}>
                          {SCHOOL_INFO.phone}
                        </a>
                      </dd>
                      <dd>
                        <a className="hover:underline" href={`tel:${SCHOOL_INFO.phoneAlt.replace(/[^\d+]/g, '')}`}>
                          {SCHOOL_INFO.phoneAlt}
                        </a>
                      </dd>
                    </div>
                  </div>
                  {SCHOOL_INFO.email && (
                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#A00D03]" />
                      <div>
                        <dt className="font-semibold text-[#000E1E]">Email</dt>
                        <dd>{SCHOOL_INFO.email}</dd>
                      </div>
                    </div>
                  )}
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#A00D03]" />
                    <div>
                      <dt className="font-semibold text-[#000E1E]">Office Hours</dt>
                      <dd>{SCHOOL_INFO.hours}</dd>
                    </div>
                  </div>
                </dl>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#448D61] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#35704C]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Message Office on WhatsApp</span>
                </a>
              </div>

              <SchoolMap />
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                id="contact-page-form"
                title="Write to the School"
                subtitle="Ask about admissions, term dates, visits, or parent enquiries."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function StaffGuidePage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <div className="animate-gentle-rise">
      <PageHeader
        kicker="Staff Guide & Admin Roadmap"
        title="Simple website guide for non-technical staff."
        description="Once the homepage design is approved, we will connect the secure database, staff login, and full admin dashboard with automatic photo compression and role permissions."
        onBackHome={() => onNavigate('home')}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {STAFF_ROLES.map((r) => (
              <div
                key={r.role}
                className="rounded-3xl bg-[#F6F9FF] p-7 ring-1 ring-[#000E1E]/8"
              >
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A00D03]">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{r.access}</span>
                </p>
                <h2 className="mt-2 font-serif text-2xl font-bold text-[#000E1E]">
                  {r.role}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#000E1E]/80">
                  {r.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#448D61]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <h2 className="font-serif text-3xl font-bold text-[#A00D03]">
              5-Step Everyday Staff Checklist
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {STAFF_GUIDE_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="rounded-3xl bg-white p-6 ring-1 ring-[#000E1E]/10 soft-card-shadow"
                >
                  <p className="text-xs font-semibold text-[#448D61]">
                    Step {s.step}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#000E1E]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#000E1E]/75">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 rounded-3xl bg-[#E4F0FF] p-7">
            <div className="flex items-start gap-3.5">
              <Upload className="mt-0.5 h-5 w-5 shrink-0 text-[#A00D03]" />
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#000E1E]">
                  Next Step After Homepage Approval
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#000E1E]/78">
                  Send us the school&apos;s email address, founding year, exact map
                  pin, and consented photos to complete the public pages. Staff
                  login, file uploads, and the admin dashboard come after that.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
