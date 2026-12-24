/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect, useState } from 'react';
import { PageId } from './data/schoolContent';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import {
  AboutPage,
  AdmissionsPage,
  CalendarPage,
  ContactPage,
  NewsGalleryPage,
  ResourcesPage,
  StaffGuidePage,
} from './components/SubPages';

// Loaded on demand: the full curriculum is much larger than the rest of the site.
const CurriculumPage = lazy(() => import('./components/CurriculumPage'));

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'admissions',
  'news',
  'calendar',
  'curriculum',
  'resources',
  'contact',
  'staff-guide',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialPage();
      setCurrentPage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageId) => {
    setCurrentPage(page);
    if (page === 'home') {
      window.history.replaceState(null, '', window.location.pathname);
    } else {
      window.history.replaceState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnquire = () => {
    if (currentPage === 'home') {
      const el = document.getElementById('hero-enquiry');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const input = el.querySelector('input[type="text"]:not([tabindex="-1"])') as HTMLInputElement | null;
        if (input) setTimeout(() => input.focus(), 350);
        return;
      }
    }
    navigate('admissions');
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1B1A1C]">
      <Header
        currentPage={currentPage}
        onNavigate={navigate}
        onEnquire={handleEnquire}
      />

      <main id="main-content" className="flex-1">
        {currentPage === 'home' && (
          <HomePage onNavigate={navigate} onScrollToEnquiry={handleEnquire} />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'admissions' && <AdmissionsPage onNavigate={navigate} />}
        {currentPage === 'news' && <NewsGalleryPage onNavigate={navigate} />}
        {currentPage === 'calendar' && <CalendarPage onNavigate={navigate} />}
        {currentPage === 'curriculum' && (
          <Suspense
            fallback={<p className="px-4 py-24 text-center text-[#1B1A1C]/70">Loading the curriculum…</p>}
          >
            <CurriculumPage onNavigate={navigate} />
          </Suspense>
        )}
        {currentPage === 'resources' && <ResourcesPage onNavigate={navigate} />}
        {currentPage === 'contact' && <ContactPage onNavigate={navigate} />}
        {currentPage === 'staff-guide' && <StaffGuidePage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
