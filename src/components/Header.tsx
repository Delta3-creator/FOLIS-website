import React, { useState } from 'react';
import { Clock, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { PageId, SCHOOL_BADGE_SRC, SCHOOL_INFO } from '../data/schoolContent';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onEnquire: () => void;
}

const PRIMARY_NAV: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'news', label: 'News' },
  { id: 'contact', label: 'Contact' },
];

const MOBILE_EXTRA_NAV: { id: PageId; label: string }[] = [
  { id: 'calendar', label: 'Calendar' },
  { id: 'resources', label: 'Resources' },
  { id: 'staff-guide', label: 'Staff Guide' },
];

export function Header({ currentPage, onNavigate, onEnquire }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (page: PageId) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[#8A5F3C] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Contact top utility bar (non-sticky for low mobile sticky height) */}
      <div className="bg-[#28576F] text-[#E6F3F6]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1.5 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`tel:${SCHOOL_INFO.phone.replace(/[^\d+]/g, '')}`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-[#E6F3F6]/90 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#E8CBB1]" aria-hidden="true" />
              <span>{SCHOOL_INFO.phone}</span>
            </a>
            {SCHOOL_INFO.email && (
              <a
                href={`mailto:${SCHOOL_INFO.email}`}
                className="hidden items-center gap-1.5 whitespace-nowrap text-[#E6F3F6]/90 transition-colors hover:text-white sm:inline-flex"
              >
                <Mail className="h-3.5 w-3.5 text-[#E8CBB1]" aria-hidden="true" />
                <span>{SCHOOL_INFO.email}</span>
              </a>
            )}
          </div>
          <div className="flex items-center gap-x-5">
            <span className="hidden items-center gap-1.5 whitespace-nowrap text-[#E6F3F6]/80 md:inline-flex">
              <Clock className="h-3.5 w-3.5 text-[#E6F3F6]/60" aria-hidden="true" />
              <span>{SCHOOL_INFO.hours}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[#E6F3F6]/90">
              <MapPin className="h-3.5 w-3.5 text-[#E8CBB1]" aria-hidden="true" />
              <span>
                {SCHOOL_INFO.town}, {SCHOOL_INFO.country}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Main sticky header — clean 3-zone contract */}
      <header className="sticky top-0 z-40 border-b border-[#17394A]/8 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 xl:gap-8 lg:px-8">
          {/* Zone 1: Badge + full school name */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="group flex min-w-0 shrink-0 items-center gap-2 text-left sm:gap-2.5 focus-visible:rounded-full"
            aria-label="Flower of Love International School home"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden max-[374px]:h-8 max-[374px]:w-8 rounded-full bg-[#E6F3F6] p-0.5 ring-1 ring-[#17394A]/10 transition-transform duration-200 group-hover:scale-105">
              <img
                src={SCHOOL_BADGE_SRC}
                alt="Flower of Love International School badge"
                className="h-full w-full rounded-full object-contain"
              />
            </span>
            <span className="font-display text-[0.85rem] leading-tight font-semibold whitespace-nowrap text-[#28576F] max-[374px]:text-[0.7rem] sm:text-lg">
              <span className="block text-[#8A5F3C]">Flower of Love</span>{' '}
              <span className="block">International School</span>
            </span>
          </button>

          {/* Zone 2: Primary nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 lg:flex xl:gap-2"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-full border-2 px-2.5 py-1.5 text-sm whitespace-nowrap xl:px-4 xl:text-[0.95rem] transition-colors ${
                    isActive
                      ? 'border-[#A87B56] bg-white font-medium text-[#8A5F3C] shadow-sm'
                      : 'border-transparent text-[#28576F] hover:text-[#8A5F3C]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action + mobile drawer button */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={onEnquire}
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#28576F] px-3 text-xs font-semibold max-[374px]:px-2 sm:px-5 sm:text-sm text-white whitespace-nowrap shrink-0 shadow-sm transition-all duration-200 hover:bg-[#1E4558] active:scale-[0.98]"
            >
              Enquire Now
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#8A5F3C] text-white transition-colors hover:bg-[#6E4A2D]"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="All pages"
            className="border-t border-[#17394A]/8 bg-white px-4 pt-3 pb-6 shadow-lg sm:px-6 lg:px-8"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {PRIMARY_NAV.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex h-11 items-center rounded-xl px-3.5 text-left text-sm font-medium transition-colors ${
                    currentPage === item.id
                      ? 'bg-[#E6F3F6] text-[#8A5F3C]'
                      : 'text-[#17394A] hover:bg-[#E6F3F6]/60'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="my-2 border-t border-[#17394A]/8" />
              {MOBILE_EXTRA_NAV.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex h-11 items-center rounded-xl px-3.5 text-left text-sm font-medium transition-colors ${
                    currentPage === item.id
                      ? 'bg-[#E6F3F6] text-[#8A5F3C]'
                      : 'text-[#17394A]/80 hover:bg-[#E6F3F6]/60'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
