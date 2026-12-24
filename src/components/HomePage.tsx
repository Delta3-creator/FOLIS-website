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
  NEWS_ITEMS,
  PageId,
  PROGRAMMES,
  SCHOOL_INFO,
  SCHOOL_YEAR,
  STATS_BAND_FIGURES,
  TESTIMONIALS,
  WELCOME_FIGURES,
} from '../data/schoolContent';
import { ClosedBook, Crayon, Protractor } from './Shapes';
import { Photo } from './Photo';
import { HERO_PHOTOS } from '../data/photos';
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

  const [heroPhoto, setHeroPhoto] = useState(0);
  const headline = SCHOOL_YEAR.onVacation
    ? ['Are You', 'Ready For', 'School?']
    : ['Growing', 'Curious Minds', 'With Love'];

  const whatsappHref = `https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${SCHOOL_INFO.name}, I would like to arrange a school visit.`
  )}`;

  return (
    <div className="animate-gentle-rise">
      {/* 2. HERO SECTION: script and bold headline, round photo with aqua ring, school doodles */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F3F7FA] to-[#F1FAF8] pb-16 sm:pb-20">
        <span aria-hidden="true" className="absolute top-0 left-[20%] h-8 w-60 rounded-br-[5rem] bg-[#DDEFF3]" />
        <Protractor className="top-14 left-[29%] hidden w-20 lg:block" />
        <ClosedBook className="top-[20rem] left-[43%] hidden w-20 xl:block" />
        <Crayon className="top-[36rem] left-[31%] hidden w-20 lg:block" />

        <div className="relative mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative">
              <h1 className="text-[clamp(2.6rem,6.2vw,4.7rem)] leading-[1.08]">
                <span className="block pl-1 font-script text-[1.25em] leading-[1.02] font-normal">
                  {headline[0]}
                </span>{' '}
                <span className="block">{headline[1]}</span>{' '}
                <span className="title-accent block">{headline[2]}</span>
              </h1>

              <p className="relative mt-5 inline-block py-2.5 pr-8 text-base text-[#28576F] sm:text-lg">
                <span aria-hidden="true" className="absolute inset-y-0 right-0 -left-[100vw] rounded-r-full bg-[#DDEFF3]" />
                <span className="relative">Admission in progress, Crèche to JHS</span>
              </p>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#17394A]/85">
                {SCHOOL_YEAR.onVacation && <strong className="font-semibold">{SCHOOL_YEAR.status} </strong>}
                {SCHOOL_INFO.name} is a caring school community in{' '}
                {SCHOOL_INFO.town}. Our motto is &ldquo;{SCHOOL_INFO.motto}&rdquo;.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onScrollToEnquiry}
                  className="inline-flex h-12 items-center justify-center rounded-full bg-[#28576F] px-8 text-base whitespace-nowrap text-white transition-colors hover:bg-[#1E4558]"
                >
                  Enquire Now
                </button>
                <a
                  href="#programmes"
                  className="inline-flex h-12 items-center justify-center rounded-full border-2 border-[#A87B56] bg-white px-7 text-base whitespace-nowrap text-[#8A5F3C] transition-colors hover:bg-[#F6EEE7]"
                >
                  Explore Programmes
                </a>
              </div>

              <div className="relative mt-10 inline-flex items-center gap-3 py-2 pr-6 text-white">
                <span aria-hidden="true" className="absolute inset-y-0 right-0 -left-[100vw] rounded-r-full bg-[#8A5F3C]" />
                {[
                  { label: 'Call the school', href: `tel:${SCHOOL_INFO.phone.replace(/\s/g, '')}`, Icon: Phone },
                  { label: 'Message us on WhatsApp', href: whatsappHref, Icon: MessageCircle },
                ].map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white transition-colors hover:bg-white hover:text-[#8A5F3C]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  aria-label="Find us on the map"
                  className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white transition-colors hover:bg-white hover:text-[#8A5F3C]"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative mx-auto flex w-full max-w-[34rem] flex-col items-center gap-6 lg:flex-row">
              <span aria-hidden="true" className="absolute -top-2 left-2 h-12 w-12 rounded-full bg-white" />
              <div className="photo-ring aspect-square w-full p-[7%]">
                <Photo
                  key={heroPhoto}
                  id={HERO_PHOTOS[heroPhoto]}
                  eager
                  className="animate-gentle-rise h-full w-full rounded-full"
                />
              </div>
              <div role="group" aria-label="Choose a photo" className="flex items-center lg:flex-col">
                <span aria-hidden="true" className="mb-2 hidden h-28 w-0.5 bg-gradient-to-b from-transparent to-[#28576F] lg:block" />
                {HERO_PHOTOS.map((id, index) => (
                  <button
                    key={id}
                    type="button"
                    aria-label={`Photo ${index + 1} of ${HERO_PHOTOS.length}`}
                    aria-pressed={index === heroPhoto}
                    onClick={() => setHeroPhoto(index)}
                    className="flex h-8 w-8 items-center justify-center"
                  >
                    <span
                      className={`rounded-full ${
                        index === heroPhoto
                          ? 'h-3 w-3 bg-[#28576F] ring-4 ring-[#BFDCE5]'
                          : 'h-2.5 w-2.5 bg-[#A87B56]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Hero Enquiry Form (stacked below on phones, spacious docked card on desktop) */}
          <div className="mt-14 lg:mt-20">
            <div className="grid items-stretch gap-6 lg:grid-cols-12">
              <div className="hidden flex-col justify-center rounded-3xl bg-[#E6F3F6]/70 p-8 lg:col-span-5 lg:flex">
                <h2 className="font-display text-2xl font-semibold text-[#28576F]">
                  Start a conversation about your child&apos;s next term.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#17394A]/75">
                  Whether you are exploring Crèche, Kindergarten, Primary, or Junior High
                  placement, our admissions office is happy to share term dates,
                  uniform guides, and visit appointments.
                </p>
                <dl className="mt-6 space-y-2.5 text-sm text-[#17394A]/80">
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-[#8A5F3C]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.hours}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[#8A5F3C]" aria-hidden="true" />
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
                  className="absolute -right-4 -bottom-4 h-full w-full rounded-[2rem] bg-[#E6F3F6]"
                />
                <Photo id="pupils" className="relative aspect-[4/3] w-full rounded-[2rem] soft-card-shadow" />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#28576F]">
                Welcome to {SCHOOL_INFO.shortName}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#28576F] sm:text-[2.1rem]">
                A place where every learner is known, respected, and encouraged.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#17394A]/78">
                {SCHOOL_INFO.name} welcomes children in {SCHOOL_INFO.town} from
                crèche through Junior High School. Families can stay with one
                caring school community from a child&apos;s first days in class
                to the BECE.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#17394A]/70">
                Guided by our motto, &ldquo;{SCHOOL_INFO.motto}&rdquo;, we keep
                learning clear, structured, and joyful while maintaining close
                communication with parents and guardians.
              </p>

              {/* Key figures */}
              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#17394A]/10 pt-6 sm:grid-cols-3">
                {WELCOME_FIGURES.map((fig) => (
                  <div key={fig.label}>
                    <p className="font-display text-2xl font-bold text-[#17394A] tabular-nums">
                      {fig.value}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#8A5F3C]">
                      {fig.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#17394A]/60">{fig.note}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#17394A]/20 px-6 text-sm font-semibold text-[#17394A] transition-colors hover:bg-[#E6F3F6]"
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
      <section id="programmes" className="bg-[#E6F3F6] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#28576F]">
                Learning Pathways &middot; {SCHOOL_INFO.levelsLabel}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#28576F] sm:text-[2.1rem]">
                Programmes shaped for every stage of childhood.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('curriculum')}
              className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full border border-[#17394A]/20 bg-white px-5 text-sm font-semibold text-[#17394A] whitespace-nowrap transition-colors hover:border-[#8A5F3C] hover:text-[#8A5F3C] sm:self-auto"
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
                <Photo id={prog.photo} className="aspect-[16/10] w-full" />
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-[#17394A]/60">
                    {prog.order} &middot; {prog.levelTag}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#17394A]">
                    {prog.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#8A5F3C]">
                    {prog.ageRange}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#17394A]/75">
                    {prog.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-[#17394A]/8 pt-4 text-sm text-[#17394A]/80">
                    {prog.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-[#28576F]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate('admissions')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8A5F3C] transition-colors hover:text-[#6E4A2D]"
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
          <div className="relative z-10 flex flex-col justify-between gap-4 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-medium text-[#E6F3F6]/80">
                School Snapshot
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-[2.1rem]">
                Our school at a glance.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#E6F3F6]/75">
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
                <p className="font-display text-2xl font-bold tracking-tight text-[#E8CBB1] tabular-nums sm:text-[2.1rem]">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#E6F3F6]">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-[#E6F3F6]/65">{stat.note}</p>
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
              <p className="text-sm font-medium text-[#28576F]">Campus Life</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#28576F] sm:text-[2.1rem]">
                Learning beyond the chalkboard.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full border border-[#17394A]/20 px-5 text-sm font-semibold text-[#17394A] whitespace-nowrap transition-colors hover:bg-[#E6F3F6] sm:self-auto"
            >
              <span>Open Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {ACTIVITIES.map((tile) => (
              <figure
                key={tile.photo}
                className={`group flex flex-col overflow-hidden rounded-3xl bg-white soft-card-shadow ${
                  tile.spanWide ? 'md:col-span-2' : 'md:col-span-1'
                }`}
              >
                <Photo
                  id={tile.photo}
                  className={
                    tile.spanWide
                      ? 'aspect-[16/9] w-full transition-transform duration-300 group-hover:scale-[1.02]'
                      : 'aspect-[4/3] w-full md:aspect-auto md:min-h-0 md:flex-1 transition-transform duration-300 group-hover:scale-[1.02]'
                  }
                />
                <figcaption className="flex items-baseline justify-between gap-3 px-5 py-4">
                  <span className="font-display text-lg font-semibold text-[#17394A]">
                    {tile.title}
                  </span>
                  <span className="shrink-0 text-xs text-[#17394A]/60">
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
                <p className="text-sm font-medium text-[#E6F3F6]/80">
                  Gallery Highlight &middot; Privacy First
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  Celebrations, performances, and everyday moments, shared safely.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E6F3F6]/80">
                  Only images with parental consent are published, with no pupils&apos;
                  full names.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('news')}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#17394A] whitespace-nowrap transition-colors hover:bg-[#E6F3F6]"
                  >
                    <span>Browse News &amp; Gallery</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 lg:col-span-6">
                <Photo id="culture" className="aspect-[4/3] w-full rounded-2xl" />
                <Photo id="speaker" className="aspect-[4/3] w-full rounded-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. NEWS, EVENTS & ANNOUNCEMENTS WITH DATE BADGES — pale grey section */}
      <section className="bg-[#E6F3F6] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-medium text-[#28576F]">School Updates</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#28576F] sm:text-[2.1rem]">
                News, events &amp; announcements
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter updates"
              className="inline-flex flex-wrap items-center gap-1 rounded-full bg-white p-1 shadow-xs ring-1 ring-[#17394A]/8"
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
                        ? 'bg-[#28576F] text-white'
                        : 'text-[#17394A]/75 hover:bg-[#E6F3F6] hover:text-[#17394A]'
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
              <p className="text-sm text-[#17394A]/70">Nothing to show here at the moment.</p>
            )}
            {filteredNews.map((item) => (
              <article
                key={item.id}
                className="flex gap-4 rounded-3xl bg-white p-5 soft-card-shadow sm:gap-5 sm:p-6"
              >
                {/* Date badge block */}
                <div className="flex h-[4.75rem] w-[4.25rem] shrink-0 flex-col items-center justify-center rounded-2xl bg-[#28576F] text-center text-white">
                  <span className="font-display text-xl font-bold leading-none tabular-nums">
                    {item.day}
                  </span>
                  <span className="mt-1 text-[11px] font-medium tracking-wider text-[#E6F3F6]/85">
                    {item.month}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-[#17394A]/60">
                    <span className="text-[#8A5F3C]">{item.type}</span> &middot;{' '}
                    {item.location} &middot; {item.year}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug text-[#17394A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#17394A]/75">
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
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#28576F] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1E4558]"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              <span>View Term Calendar</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8A5F3C] hover:text-[#6E4A2D]"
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
                <p className="text-sm font-medium text-[#28576F]">
                  Parent Voices
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#28576F] sm:text-[2.1rem]">
                  What families say about our school
                </h2>
              </div>

              <div className="mt-9 grid gap-6 md:grid-cols-3">
                {TESTIMONIALS.map((t) => (
                  <blockquote
                    key={t.id}
                    className="flex flex-col justify-between rounded-3xl bg-[#F1F9FA] p-6 ring-1 ring-[#17394A]/6 sm:p-7"
                  >
                    <div>
                      <Quote
                        className="h-6 w-6 text-[#8A5F3C]/65"
                        aria-hidden="true"
                      />
                      <p className="mt-3 text-sm leading-relaxed italic text-[#17394A]/80">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="mt-5 border-t border-[#17394A]/10 pt-4">
                      <p className="text-sm font-semibold text-[#17394A]">
                        {t.attribution}
                      </p>
                      <p className="mt-0.5 text-xs text-[#17394A]/60">{t.relation}</p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          )}

          {/* "Visit Us" Panel */}
          <div className="overflow-hidden rounded-[2.25rem] bg-[#E6F3F6] p-6 sm:p-10 lg:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-[#28576F]">Visit Us</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#28576F] sm:text-[2.1rem]">
                  Come see our classrooms and meet our staff.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#17394A]/78 sm:text-base">
                  Families are warmly invited to tour the campus during school
                  hours. Call ahead or message our office on WhatsApp so we can
                  welcome you properly.
                </p>

                <dl className="mt-6 space-y-3 text-sm text-[#17394A]/85">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8A5F3C]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.address}. {SCHOOL_INFO.landmark}.</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 shrink-0 text-[#8A5F3C]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.hours}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#8A5F3C]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.phone} / {SCHOOL_INFO.phoneAlt}</span>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#28576F] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1E4558]"
                  >
                    <span>Plan Your Visit</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#28576F] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1E4558]"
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
