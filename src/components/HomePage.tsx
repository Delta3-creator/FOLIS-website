import React, { useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  ShieldCheck,
} from 'lucide-react';
import {
  ACTIVITIES,
  NEWS_ITEMS,
  PageId,
  PROGRAMMES,
  SCHOOL_INFO,
  STATS_BAND_FIGURES,
  TESTIMONIALS,
  WELCOME_FIGURES,
} from '../data/schoolContent';
import { PhotoSlot } from './PhotoSlot';
import { EnquiryForm } from './EnquiryForm';
import { SchoolMap } from './SchoolMap';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onScrollToEnquiry: () => void;
}

type NewsFilter = 'All' | 'News' | 'Event' | 'Announcement';

export function HomePage({ onNavigate, onScrollToEnquiry }: HomePageProps) {
  const [newsFilter, setNewsFilter] = useState<NewsFilter>('All');

  const filteredNews =
    newsFilter === 'All'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.type === newsFilter);

  const whatsappHref = `https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${SCHOOL_INFO.name}, I would like to arrange a school visit.`
  )}`;

  return (
    <div className="animate-gentle-rise">
      {/* 2. HERO SECTION — pale blue soft atmosphere, serif headline, slanted pill photos, enquiry form */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#E4F0FF]/85 via-[#F4F8FF] to-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        {/* Soft decorative charity-inspired organic shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 h-96 w-96 rounded-full bg-[#A00D03]/[0.05] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 -left-24 h-80 w-80 rounded-full bg-[#448D61]/[0.07] blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Hero Left Copy */}
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#448D61]">
                {SCHOOL_INFO.town}, {SCHOOL_INFO.country} &middot; Motto:{' '}
                <span className="font-semibold text-[#000E1E]">
                  &ldquo;{SCHOOL_INFO.motto}&rdquo;
                </span>
              </p>

              <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.5vw,3.85rem)] font-bold leading-[1.08] tracking-tight text-[#A00D03]">
                Growing curious minds with love, discipline, and purpose.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#000E1E]/78 sm:text-[1.0625rem]">
                Welcome to {SCHOOL_INFO.name} — a calm, caring school community
                focused on strong literacy, numeracy, character, and joyful
                learning across {SCHOOL_INFO.levelsLabel}.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onScrollToEnquiry}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#A00D03] px-7 text-sm font-semibold text-white whitespace-nowrap shadow-md shadow-[#A00D03]/20 transition-all duration-200 hover:bg-[#7D0902] active:scale-[0.98]"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#programmes"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[#000E1E]/20 bg-white px-7 text-sm font-semibold text-[#000E1E] whitespace-nowrap transition-colors hover:border-[#000E1E]/40 hover:bg-[#E4F0FF]"
                >
                  Explore Programmes
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#000E1E]/65">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#448D61]" aria-hidden="true" />
                  <span>Consent-first pupil photography</span>
                </span>
              </div>
            </div>

            {/* Hero Right: Pupils' photos in slanted pill-shaped cut-outs */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto flex max-w-lg items-center justify-center gap-3.5 py-6 sm:gap-5">
                {/* Soft rounded backing shape */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-6 inset-y-4 rounded-[3.5rem] bg-gradient-to-tr from-[#E4F0FF] via-white to-[#FBECEB] opacity-90"
                />

                <div className="slanted-pill relative z-10 mt-10 h-56 w-28 overflow-hidden bg-white ring-4 ring-white soft-pill-shadow sm:h-72 sm:w-36">
                  <div className="slanted-pill-inner h-full w-full">
                    <PhotoSlot
                      variant="pupils-outdoor"
                      caption="Outdoor play"
                      compact
                      className="h-full w-full"
                    />
                  </div>
                </div>

                <div className="slanted-pill relative z-20 -mt-4 h-72 w-32 overflow-hidden bg-white ring-4 ring-white soft-pill-shadow sm:h-[22rem] sm:w-44">
                  <div className="slanted-pill-inner h-full w-full">
                    <PhotoSlot
                      variant="pupils-reading"
                      caption="Reading together"
                      compact
                      className="h-full w-full"
                    />
                  </div>
                </div>

                <div className="slanted-pill relative z-10 mt-12 h-52 w-28 overflow-hidden bg-white ring-4 ring-white soft-pill-shadow sm:h-68 sm:w-36">
                  <div className="slanted-pill-inner h-full w-full">
                    <PhotoSlot
                      variant="pupils-stem"
                      caption="STEM & ICT"
                      compact
                      className="h-full w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Enquiry Form (stacked below on phones, spacious docked card on desktop) */}
          <div className="mt-12 lg:mt-14">
            <div className="grid items-stretch gap-6 lg:grid-cols-12">
              <div className="hidden flex-col justify-center rounded-3xl bg-[#E4F0FF]/70 p-8 lg:col-span-5 lg:flex">
                <h2 className="font-serif text-2xl font-semibold text-[#000E1E]">
                  Start a conversation about your child&apos;s next term.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#000E1E]/75">
                  Whether you are exploring Crèche, Kindergarten, Primary, or Junior High
                  placement, our admissions office is happy to share term dates,
                  uniform guides, and visit appointments.
                </p>
                <dl className="mt-6 space-y-2.5 text-sm text-[#000E1E]/80">
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-[#A00D03]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.hours}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[#A00D03]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.phone} / {SCHOOL_INFO.phoneAlt}</span>
                  </div>
                </dl>
              </div>
              <div className="lg:col-span-7">
                <EnquiryForm
                  id="hero-enquiry"
                  compact
                  title="Quick Admissions Enquiry"
                  subtitle="Enter your details below. Our office will follow up by phone or WhatsApp."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WELCOME SECTION — crisp white background, school photo & key figures */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -right-4 -bottom-4 h-full w-full rounded-[2rem] bg-[#E4F0FF]"
                />
                <PhotoSlot
                  variant="campus"
                  caption="School campus entrance or assembly courtyard"
                  className="relative aspect-[4/3] w-full rounded-[2rem] ring-1 ring-[#000E1E]/8 soft-card-shadow"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#448D61]">
                Welcome to {SCHOOL_INFO.shortName}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#A00D03] sm:text-4xl">
                A place where every learner is known, respected, and encouraged.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#000E1E]/78">
                {SCHOOL_INFO.name} welcomes children in {SCHOOL_INFO.town} from
                crèche through Junior High School. Families can stay with one
                caring school community from a child&apos;s first days in class
                to the BECE.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#000E1E]/70">
                Guided by our motto, &ldquo;{SCHOOL_INFO.motto}&rdquo;, we keep
                learning clear, structured, and joyful while maintaining close
                communication with parents and guardians.
              </p>

              {/* Key figures */}
              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#000E1E]/10 pt-6 sm:grid-cols-3">
                {WELCOME_FIGURES.map((fig) => (
                  <div key={fig.label}>
                    <p className="font-serif text-2xl font-bold text-[#000E1E] tabular-nums">
                      {fig.value}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#A00D03]">
                      {fig.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#000E1E]/60">{fig.note}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#000E1E]/20 px-6 text-sm font-semibold text-[#000E1E] transition-colors hover:bg-[#E4F0FF]"
                >
                  <span>Read About Our School</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROGRAMME CARDS — pale blue alternate background */}
      <section id="programmes" className="bg-[#E4F0FF] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#448D61]">
                Learning Pathways &middot; {SCHOOL_INFO.levelsLabel}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#A00D03] sm:text-4xl">
                Programmes shaped for every stage of childhood.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('curriculum')}
              className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full border border-[#000E1E]/20 bg-white px-5 text-sm font-semibold text-[#000E1E] whitespace-nowrap transition-colors hover:border-[#A00D03] hover:text-[#A00D03] sm:self-auto"
            >
              <span>View Curriculum</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROGRAMMES.map((prog) => (
              <article
                key={prog.id}
                className="flex flex-col overflow-hidden rounded-3xl bg-white soft-card-shadow transition-transform duration-200 hover:-translate-y-1"
              >
                <PhotoSlot
                  variant={prog.photoVariant}
                  caption={prog.title}
                  className="aspect-[16/10] w-full"
                />
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-[#000E1E]/60">
                    {prog.order} &middot; {prog.levelTag}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#000E1E]">
                    {prog.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#A00D03]">
                    {prog.ageRange}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#000E1E]/75">
                    {prog.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-[#000E1E]/8 pt-4 text-sm text-[#000E1E]/80">
                    {prog.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-[#448D61]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate('admissions')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A00D03] transition-colors hover:text-[#7D0902]"
                    >
                      <span>Admissions details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. STATS BAND — dark gradient (red to navy) with soft rounded studio glow */}
      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="gradient-red-navy studio-glow-panel mx-auto max-w-7xl rounded-[2.25rem] px-6 py-12 text-white shadow-xl sm:px-10 sm:py-14 lg:px-14">
          <div className="relative z-10 flex flex-col justify-between gap-4 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-medium text-[#E4F0FF]/80">
                School Snapshot
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-white sm:text-4xl">
                Our school at a glance.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#E4F0FF]/75">
              One learning journey through every stage of basic education, up
              to the national BECE.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {STATS_BAND_FIGURES.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/8 px-5 py-5 backdrop-blur-xs ring-1 ring-white/12"
              >
                <p className="font-serif text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#E4F0FF]">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-[#E4F0FF]/65">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ACTIVITIES PHOTO TILES + GALLERY HIGHLIGHT (red-to-navy glow) */}
      <section className="bg-white py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#448D61]">Campus Life</p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#A00D03] sm:text-4xl">
                Learning beyond the chalkboard.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full border border-[#000E1E]/20 px-5 text-sm font-semibold text-[#000E1E] whitespace-nowrap transition-colors hover:bg-[#E4F0FF] sm:self-auto"
            >
              <span>Open Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {ACTIVITIES.map((tile) => (
              <figure
                key={tile.id}
                className={`group overflow-hidden rounded-3xl bg-white soft-card-shadow ${
                  tile.spanWide ? 'md:col-span-2' : 'md:col-span-1'
                }`}
              >
                <PhotoSlot
                  variant={tile.variant}
                  caption={tile.caption}
                  className={
                    tile.spanWide
                      ? 'aspect-[16/9] w-full transition-transform duration-300 group-hover:scale-[1.02]'
                      : 'aspect-[4/3] w-full md:aspect-auto md:h-52 transition-transform duration-300 group-hover:scale-[1.02]'
                  }
                />
                <figcaption className="flex items-baseline justify-between gap-3 px-5 py-4">
                  <span className="font-serif text-lg font-semibold text-[#000E1E]">
                    {tile.title}
                  </span>
                  <span className="shrink-0 text-xs text-[#000E1E]/60">
                    {tile.category}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Gallery highlight panel — 2nd approved dark red-to-navy gradient area */}
          <div className="gradient-navy-red studio-glow-panel mt-10 rounded-[2.25rem] p-6 text-white shadow-xl sm:p-10">
            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-[#E4F0FF]/80">
                  Gallery Highlight &middot; Privacy First
                </p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl">
                  Celebrations, sports days, and classroom moments — shared safely.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E4F0FF]/80">
                  Only images with parental consent are published, with no pupils&apos;
                  full names.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('news')}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#000E1E] whitespace-nowrap transition-colors hover:bg-[#E4F0FF]"
                  >
                    <span>Browse News &amp; Gallery</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 lg:col-span-6">
                <PhotoSlot
                  variant="assembly"
                  caption="Speech Day highlight"
                  darkSurface
                  className="aspect-[4/3] rounded-2xl ring-1 ring-white/15"
                />
                <PhotoSlot
                  variant="arts"
                  caption="Cultural Day highlight"
                  darkSurface
                  className="aspect-[4/3] rounded-2xl ring-1 ring-white/15"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. NEWS, EVENTS & ANNOUNCEMENTS WITH DATE BADGES — pale blue section */}
      <section className="bg-[#E4F0FF] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-medium text-[#448D61]">School Updates</p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#A00D03] sm:text-4xl">
                News, events &amp; announcements
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter updates"
              className="inline-flex flex-wrap items-center gap-1 rounded-full bg-white p-1 shadow-xs ring-1 ring-[#000E1E]/8"
            >
              {(['All', 'News', 'Event', 'Announcement'] as NewsFilter[]).map((tab) => {
                const active = newsFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setNewsFilter(tab)}
                    className={`h-9 rounded-full px-4 text-xs font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#A00D03] text-white'
                        : 'text-[#000E1E]/75 hover:bg-[#E4F0FF] hover:text-[#000E1E]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-2">
            {filteredNews.length === 0 && (
              <p className="text-sm text-[#000E1E]/70">Nothing to show here at the moment.</p>
            )}
            {filteredNews.map((item) => (
              <article
                key={item.id}
                className="flex gap-4 rounded-3xl bg-white p-5 soft-card-shadow sm:gap-5 sm:p-6"
              >
                {/* Date badge block */}
                <div className="flex h-[4.75rem] w-[4.25rem] shrink-0 flex-col items-center justify-center rounded-2xl bg-[#000E1E] text-center text-white">
                  <span className="font-serif text-xl font-bold leading-none tabular-nums">
                    {item.day}
                  </span>
                  <span className="mt-1 text-[11px] font-medium tracking-wider text-[#E4F0FF]/85">
                    {item.month}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-[#000E1E]/60">
                    <span className="text-[#A00D03]">{item.type}</span> &middot;{' '}
                    {item.location} &middot; {item.year}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-[#000E1E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#000E1E]/75">
                    {item.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate('calendar')}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#000E1E] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0C2138]"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              <span>View Term Calendar</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A00D03] hover:text-[#7D0902]"
            >
              <span>See all news &amp; events</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 8. PARENTS' TESTIMONIALS & "VISIT US" PANEL — crisp white background */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {TESTIMONIALS.length > 0 && (
            <div className="mb-16">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#448D61]">
                  Parent Voices
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#A00D03] sm:text-4xl">
                  What families say about our school
                </h2>
              </div>

              <div className="mt-9 grid gap-6 md:grid-cols-3">
                {TESTIMONIALS.map((t) => (
                  <blockquote
                    key={t.id}
                    className="flex flex-col justify-between rounded-3xl bg-[#F6F9FF] p-6 ring-1 ring-[#000E1E]/6 sm:p-7"
                  >
                    <div>
                      <Quote
                        className="h-6 w-6 text-[#A00D03]/65"
                        aria-hidden="true"
                      />
                      <p className="mt-3 text-sm leading-relaxed italic text-[#000E1E]/80">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="mt-5 border-t border-[#000E1E]/10 pt-4">
                      <p className="text-sm font-semibold text-[#000E1E]">
                        {t.attribution}
                      </p>
                      <p className="mt-0.5 text-xs text-[#000E1E]/60">{t.relation}</p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          )}

          {/* "Visit Us" Panel */}
          <div className="overflow-hidden rounded-[2.25rem] bg-[#E4F0FF] p-6 sm:p-10 lg:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-[#448D61]">Visit Us</p>
                <h2 className="mt-2 font-serif text-3xl font-bold text-[#000E1E] sm:text-4xl">
                  Come see our classrooms and meet our staff.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#000E1E]/78 sm:text-base">
                  Families are warmly invited to tour the campus during school
                  hours. Call ahead or message our office on WhatsApp so we can
                  welcome you properly.
                </p>

                <dl className="mt-6 space-y-3 text-sm text-[#000E1E]/85">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A00D03]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 shrink-0 text-[#A00D03]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.hours}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#A00D03]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.phone} / {SCHOOL_INFO.phoneAlt}</span>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#A00D03] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#7D0902]"
                  >
                    <span>Plan Your Visit</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#448D61] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#35704C]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <SchoolMap />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
