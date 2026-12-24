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
} from 'lucide-react';
import {
  ACTIVITIES,
  HERO_PHOTO,
  NEWS_ITEMS,
  PageId,
  PROGRAMMES,
  SCHOOL_INFO,
  SCHOOL_YEAR,
  STATS_BAND_FIGURES,
  TESTIMONIALS,
  WELCOME_FIGURES,
} from '../data/schoolContent';
import { Bar, Crosses, DeskIllustration, Dots, HalfRing, PlusLine, Rings, Zigzag } from './Shapes';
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
      {/* 2. HERO SECTION: arched picture, heavy capitals with an orange marker, scattered shapes */}
      <section className="relative overflow-hidden bg-white pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div aria-hidden="true" className="absolute top-0 left-0 h-72 w-80 bg-[#F8F8F8] [clip-path:polygon(0_0,100%_0,0_100%)]" />
        <Rings className="-top-14 right-[24%] hidden w-32 lg:block" />
        <Dots className="top-28 -right-6 hidden w-24 lg:block" />
        <HalfRing className="top-[25rem] right-0 hidden w-24 lg:block" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="relative order-last mx-auto w-full max-w-[26rem] lg:order-first lg:col-span-5">
              <div className="arch aspect-[416/502] w-full bg-[#4D94BC]">
                {HERO_PHOTO ? (
                  <img src={HERO_PHOTO.src} alt={HERO_PHOTO.alt} className="h-full w-full object-cover" />
                ) : (
                  <DeskIllustration />
                )}
              </div>
              <PlusLine className="-bottom-10 -left-2 w-32" />
              <Dots className="-right-14 -bottom-16 hidden w-24 sm:block" />
            </div>

            <div className="relative lg:col-span-7">
              <Zigzag className="-top-20 left-24 hidden w-24 lg:block" />
              <Crosses className="-top-28 right-24 hidden w-7 lg:block" />
              <p className="text-sm font-medium text-[#2F7095]">
                {SCHOOL_INFO.town}, {SCHOOL_INFO.country} &middot; Motto:{' '}
                <span className="font-semibold text-[#1B1A1C]">&ldquo;{SCHOOL_INFO.motto}&rdquo;</span>
              </p>

              <h1 className="mt-4 text-[clamp(1.85rem,4.6vw,3.6rem)] text-[#1B1A1C]">
                {SCHOOL_YEAR.onVacation ? (
                  <>Are you ready? <span className="marker whitespace-nowrap">Back to school</span></>
                ) : (
                  <>Growing curious minds <span className="marker">with love</span></>
                )}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#1B1A1C]/85">
                {SCHOOL_YEAR.onVacation && <strong className="font-semibold">{SCHOOL_YEAR.status} </strong>}
                {SCHOOL_INFO.name} is a caring school community focused on strong
                literacy, numeracy, character, and joyful learning across{' '}
                {SCHOOL_INFO.levelsLabel}.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onScrollToEnquiry}
                  className="inline-flex h-12 items-center justify-center rounded-full bg-[#00CC2F] px-9 text-base font-bold whitespace-nowrap text-[#1B1A1C] uppercase transition-colors hover:bg-[#00B52A]"
                >
                  Enquire Now
                </button>
                <a
                  href="#programmes"
                  className="inline-flex h-12 items-center justify-center rounded-full border-2 border-[#1B1A1C] bg-white px-7 text-sm font-semibold whitespace-nowrap text-[#1B1A1C] transition-colors hover:bg-[#F3F3F4]"
                >
                  Explore Programmes
                </a>
              </div>
              <Bar className="-bottom-20 left-52 hidden lg:block" />
            </div>
          </div>

          {/* Hero Enquiry Form (stacked below on phones, spacious docked card on desktop) */}
          <div className="mt-24 lg:mt-28">
            <div className="grid items-stretch gap-6 lg:grid-cols-12">
              <div className="hidden flex-col justify-center rounded-3xl bg-[#F3F3F4]/70 p-8 lg:col-span-5 lg:flex">
                <h2 className="font-display text-2xl font-semibold text-[#1B1A1C]">
                  Start a conversation about your child&apos;s next term.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#1B1A1C]/75">
                  Whether you are exploring Crèche, Kindergarten, Primary, or Junior High
                  placement, our admissions office is happy to share term dates,
                  uniform guides, and visit appointments.
                </p>
                <dl className="mt-6 space-y-2.5 text-sm text-[#1B1A1C]/80">
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-[#C70064]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.hours}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[#C70064]" aria-hidden="true" />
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
                  className="absolute -right-4 -bottom-4 h-full w-full rounded-[2rem] bg-[#F3F3F4]"
                />
                <PhotoSlot
                  variant="campus"
                  caption="School campus entrance or assembly courtyard"
                  className="relative aspect-[4/3] w-full rounded-[2rem] ring-1 ring-[#1B1A1C]/8 soft-card-shadow"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#2F7095]">
                Welcome to {SCHOOL_INFO.shortName}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#1B1A1C] sm:text-[2.1rem]">
                A place where every learner is known, respected, and encouraged.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#1B1A1C]/78">
                {SCHOOL_INFO.name} welcomes children in {SCHOOL_INFO.town} from
                crèche through Junior High School. Families can stay with one
                caring school community from a child&apos;s first days in class
                to the BECE.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#1B1A1C]/70">
                Guided by our motto, &ldquo;{SCHOOL_INFO.motto}&rdquo;, we keep
                learning clear, structured, and joyful while maintaining close
                communication with parents and guardians.
              </p>

              {/* Key figures */}
              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#1B1A1C]/10 pt-6 sm:grid-cols-3">
                {WELCOME_FIGURES.map((fig) => (
                  <div key={fig.label}>
                    <p className="font-display text-2xl font-bold text-[#1B1A1C] tabular-nums">
                      {fig.value}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#C70064]">
                      {fig.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#1B1A1C]/60">{fig.note}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#1B1A1C]/20 px-6 text-sm font-semibold text-[#1B1A1C] transition-colors hover:bg-[#F3F3F4]"
                >
                  <span>Read About Our School</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROGRAMME CARDS — pale grey alternate background */}
      <section id="programmes" className="bg-[#F3F3F4] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#2F7095]">
                Learning Pathways &middot; {SCHOOL_INFO.levelsLabel}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#1B1A1C] sm:text-[2.1rem]">
                Programmes shaped for every stage of childhood.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('curriculum')}
              className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full border border-[#1B1A1C]/20 bg-white px-5 text-sm font-semibold text-[#1B1A1C] whitespace-nowrap transition-colors hover:border-[#C70064] hover:text-[#C70064] sm:self-auto"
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
                  <p className="text-xs font-medium text-[#1B1A1C]/60">
                    {prog.order} &middot; {prog.levelTag}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#1B1A1C]">
                    {prog.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#C70064]">
                    {prog.ageRange}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#1B1A1C]/75">
                    {prog.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-[#1B1A1C]/8 pt-4 text-sm text-[#1B1A1C]/80">
                    {prog.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-[#2F7095]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate('admissions')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C70064] transition-colors hover:text-[#A80054]"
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

      {/* 5. STATS BAND */}
      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="ink-panel mx-auto max-w-7xl rounded-[2.25rem] px-6 py-12 text-white shadow-xl sm:px-10 sm:py-14 lg:px-14">
          <Rings className="-top-16 left-1/2 hidden w-36 sm:block" />
          <div className="relative z-10 flex flex-col justify-between gap-4 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-medium text-[#F3F3F4]/80">
                School Snapshot
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-[2.1rem]">
                Our school at a glance.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#F3F3F4]/75">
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
                <p className="font-display text-2xl font-bold tracking-tight text-[#EFA029] tabular-nums sm:text-[2.1rem]">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#F3F3F4]">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-[#F3F3F4]/65">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ACTIVITIES PHOTO TILES + GALLERY HIGHLIGHT */}
      <section className="bg-white py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#2F7095]">Campus Life</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#1B1A1C] sm:text-[2.1rem]">
                Learning beyond the chalkboard.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full border border-[#1B1A1C]/20 px-5 text-sm font-semibold text-[#1B1A1C] whitespace-nowrap transition-colors hover:bg-[#F3F3F4] sm:self-auto"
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
                  <span className="font-display text-lg font-semibold text-[#1B1A1C]">
                    {tile.title}
                  </span>
                  <span className="shrink-0 text-xs text-[#1B1A1C]/60">
                    {tile.category}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Gallery highlight panel — dark panel */}
          <div className="ink-panel mt-10 rounded-[2.25rem] p-6 text-white shadow-xl sm:p-10">
            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-[#F3F3F4]/80">
                  Gallery Highlight &middot; Privacy First
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  Celebrations, sports days, and classroom moments — shared safely.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F3F3F4]/80">
                  Only images with parental consent are published, with no pupils&apos;
                  full names.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('news')}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#1B1A1C] whitespace-nowrap transition-colors hover:bg-[#F3F3F4]"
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
                  className="aspect-[4/3] rounded-2xl ring-1 ring-white/15"
                />
                <PhotoSlot
                  variant="arts"
                  caption="Cultural Day highlight"
                  className="aspect-[4/3] rounded-2xl ring-1 ring-white/15"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. NEWS, EVENTS & ANNOUNCEMENTS WITH DATE BADGES — pale grey section */}
      <section className="bg-[#F3F3F4] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-medium text-[#2F7095]">School Updates</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#1B1A1C] sm:text-[2.1rem]">
                News, events &amp; announcements
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter updates"
              className="inline-flex flex-wrap items-center gap-1 rounded-full bg-white p-1 shadow-xs ring-1 ring-[#1B1A1C]/8"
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
                        ? 'bg-[#00CC2F] text-[#1B1A1C]'
                        : 'text-[#1B1A1C]/75 hover:bg-[#F3F3F4] hover:text-[#1B1A1C]'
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
              <p className="text-sm text-[#1B1A1C]/70">Nothing to show here at the moment.</p>
            )}
            {filteredNews.map((item) => (
              <article
                key={item.id}
                className="flex gap-4 rounded-3xl bg-white p-5 soft-card-shadow sm:gap-5 sm:p-6"
              >
                {/* Date badge block */}
                <div className="flex h-[4.75rem] w-[4.25rem] shrink-0 flex-col items-center justify-center rounded-2xl bg-[#1B1A1C] text-center text-white">
                  <span className="font-display text-xl font-bold leading-none tabular-nums">
                    {item.day}
                  </span>
                  <span className="mt-1 text-[11px] font-medium tracking-wider text-[#F3F3F4]/85">
                    {item.month}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-[#1B1A1C]/60">
                    <span className="text-[#C70064]">{item.type}</span> &middot;{' '}
                    {item.location} &middot; {item.year}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug text-[#1B1A1C]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1B1A1C]/75">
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
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1B1A1C] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#3A383C]"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              <span>View Term Calendar</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C70064] hover:text-[#A80054]"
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
                <p className="text-sm font-medium text-[#2F7095]">
                  Parent Voices
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#1B1A1C] sm:text-[2.1rem]">
                  What families say about our school
                </h2>
              </div>

              <div className="mt-9 grid gap-6 md:grid-cols-3">
                {TESTIMONIALS.map((t) => (
                  <blockquote
                    key={t.id}
                    className="flex flex-col justify-between rounded-3xl bg-[#F8F8F8] p-6 ring-1 ring-[#1B1A1C]/6 sm:p-7"
                  >
                    <div>
                      <Quote
                        className="h-6 w-6 text-[#C70064]/65"
                        aria-hidden="true"
                      />
                      <p className="mt-3 text-sm leading-relaxed italic text-[#1B1A1C]/80">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="mt-5 border-t border-[#1B1A1C]/10 pt-4">
                      <p className="text-sm font-semibold text-[#1B1A1C]">
                        {t.attribution}
                      </p>
                      <p className="mt-0.5 text-xs text-[#1B1A1C]/60">{t.relation}</p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          )}

          {/* "Visit Us" Panel */}
          <div className="overflow-hidden rounded-[2.25rem] bg-[#F3F3F4] p-6 sm:p-10 lg:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-[#2F7095]">Visit Us</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#1B1A1C] sm:text-[2.1rem]">
                  Come see our classrooms and meet our staff.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#1B1A1C]/78 sm:text-base">
                  Families are warmly invited to tour the campus during school
                  hours. Call ahead or message our office on WhatsApp so we can
                  welcome you properly.
                </p>

                <dl className="mt-6 space-y-3 text-sm text-[#1B1A1C]/85">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C70064]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 shrink-0 text-[#C70064]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.hours}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#C70064]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.phone} / {SCHOOL_INFO.phoneAlt}</span>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#00CC2F] px-6 text-sm font-semibold text-[#1B1A1C] whitespace-nowrap transition-colors hover:bg-[#00B52A]"
                  >
                    <span>Plan Your Visit</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#2F7095] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#245A79]"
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
