// Works out the current term, the next events and what has just happened from
// today's date and school-calendar.json, so the site never needs re-dating by hand.
import calendar from './school-calendar.json';

export type TermNumber = 1 | 2 | 3;

interface RawEvent {
  start?: string;
  end?: string;
  event: string;
  audience: string;
  category: string;
  exam?: string;
  summary?: string;
}
interface RawTerm { term: number; start: string; end: string; events: RawEvent[] }
interface RawYear { year: string; source: string; terms: RawTerm[] }

export interface CalendarEntry {
  id: string;
  term: TermNumber;
  start?: string;
  end?: string;
  dateLabel: string;
  event: string;
  audience: string;
  category: string;
  summary?: string;
  past: boolean;
}

export interface NewsItem {
  id: string;
  type: 'News' | 'Event' | 'Announcement';
  day: string;
  month: string;
  year: string;
  title: string;
  summary: string;
  location: string;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Ghana keeps UTC all year, so the UTC date is the date in Accra.
const today = () => new Date().toISOString().slice(0, 10);

const addDays = (iso: string, days: number) =>
  new Date(Date.parse(iso) + days * 86_400_000).toISOString().slice(0, 10);

const parts = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return { y, m: MONTHS[m - 1], d };
};

export function formatDates(start: string, end?: string): string {
  const a = parts(start);
  if (!end || end === start) return `${a.d} ${a.m} ${a.y}`;
  const b = parts(end);
  return a.m === b.m ? `${a.d}–${b.d} ${b.m} ${b.y}` : `${a.d} ${a.m} – ${b.d} ${b.m} ${b.y}`;
}

const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });

export function getSchoolYear(now: string = today()) {
  const years = calendar.years as RawYear[];
  // A new year takes over once the one before it has finished.
  const current =
    years.find((y) => now <= y.terms[y.terms.length - 1].end) ?? years[years.length - 1];
  const upcoming = current.terms.find((t) => now <= t.end);
  const term = (upcoming ?? current.terms[current.terms.length - 1]).term as TermNumber;
  const inSession = Boolean(upcoming && now >= upcoming.start);

  const status = !upcoming
    ? `The ${current.year} school year has ended. New dates will appear here once they are confirmed.`
    : inSession
      ? `Term ${term} is in session. It ends on ${longDate(upcoming.end)}.`
      : `School is on vacation. Term ${term} begins on ${longDate(upcoming.start)}.`;

  const entries: CalendarEntry[] = current.terms.flatMap((t) => {
    const n = t.term as TermNumber;
    const raw: RawEvent[] = [
      {
        start: t.start, event: `School Reopens for Term ${n}`, audience: 'All Pupils & Staff', category: 'Academic',
        summary: `The GES calendar opens Term ${n} on ${longDate(t.start)}. Please call the school office to confirm our reopening arrangements.`,
      },
      ...t.events,
      {
        start: t.end, event: `Term ${n} Ends`, audience: 'All Classes', category: 'Academic',
        summary: `Term ${n} closes on ${longDate(t.end)}, per the GES calendar.`,
      },
    ];
    return raw.map((e, i) => ({
      id: `${current.year}-${n}-${i}`,
      term: n,
      start: e.start,
      end: e.end,
      dateLabel: e.start ? formatDates(e.start, e.end) : 'To be announced',
      event: e.event,
      audience: e.audience,
      category: e.category,
      summary: e.summary,
      past: Boolean(e.start && (e.end ?? e.start) < now),
    }));
  });

  const exam = current.terms.flatMap((t) => t.events).find((e) => e.exam === 'BECE' && e.start);
  const onVacation = Boolean(upcoming) && !inSession;
  return { onVacation, year: current.year, source: current.source, term, inSession, status, entries, exam };
}

/** The next three dated events, followed by the most recent one if it is still fresh. */
export function getCalendarNews(now: string = today()): NewsItem[] {
  const dated = getSchoolYear(now).entries.filter((e) => e.start && e.summary);
  const next = dated.filter((e) => !e.past).slice(0, 3);
  const last = dated.filter((e) => e.past && (e.end ?? e.start!) >= addDays(now, -45)).slice(-1);
  return [...next, ...last].map((e) => {
    const { y, m, d } = parts(e.start!);
    return {
      id: e.id,
      type: e.past ? 'News' : e.event.startsWith('School Reopens') ? 'Announcement' : 'Event',
      day: String(d).padStart(2, '0'),
      month: m.toUpperCase(),
      year: String(y),
      title: e.event,
      summary: e.end ? `${e.summary} (${formatDates(e.start!, e.end)})` : e.summary!,
      location: e.audience,
    };
  });
}
