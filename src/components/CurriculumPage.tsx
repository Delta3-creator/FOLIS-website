import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import curriculum from '../data/curriculum.json';
import { SCHOOL_YEAR, type PageId } from '../data/schoolContent';
import type { TermNumber } from '../data/schoolYear';
import { PageHeader } from './PageHeader';

interface Topic {
  name: string;
  terms: number[];
  learn: string[];
}
interface Subject {
  name: string;
  basis: string;
  topics: Topic[];
}

const LEVELS = ['KG', 'Primary', 'JHS'] as const;
const SHORT_LIST = 8;

const ORDER_NOTE: Record<string, string> = {
  'curriculum-order': 'Shared across the terms in curriculum order',
};

function TopicRow({ topic }: { topic: Topic }) {
  if (!topic.learn.length) {
    return <li className="py-2.5 text-sm text-[#05182B]">{topic.name}</li>;
  }
  return (
    <li>
      <details className="group">
        <summary className="flex cursor-pointer list-none items-start justify-between gap-3 py-2.5 text-sm text-[#05182B] hover:text-[#A3120B] [&::-webkit-details-marker]:hidden">
          <span>{topic.name}</span>
          <ChevronDown
            className="mt-0.5 h-4 w-4 shrink-0 text-[#05182B]/50 transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <ul className="mb-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#05182B]/75 marker:text-[#05182B]">
          {topic.learn.map((point) => (
            <li key={point} className="break-words">{point}</li>
          ))}
        </ul>
      </details>
    </li>
  );
}

function SubjectCard({ subject, term }: { subject: Subject; term: TermNumber }) {
  const [showAll, setShowAll] = useState(false);
  const topics = subject.topics.filter((t) => t.terms.includes(term));
  const shown = showAll ? topics : topics.slice(0, SHORT_LIST);
  const note = ORDER_NOTE[subject.basis];

  return (
    <article className="mb-5 break-inside-avoid rounded-3xl bg-[#F3F8FF] p-6 ring-1 ring-[#05182B]/6">
      <h3 className="font-display text-xl font-semibold text-[#05182B]">{subject.name}</h3>
      {note && <p className="mt-1 text-xs text-[#05182B]/65">{note}</p>}
      <ul className="mt-3 divide-y divide-[#05182B]/8 border-t border-[#05182B]/8">
        {shown.map((topic) => (
          <TopicRow key={topic.name} topic={topic} />
        ))}
      </ul>
      {topics.length > SHORT_LIST && (
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          aria-expanded={showAll}
          className="mt-3 text-sm font-semibold text-[#A3120B] hover:text-[#7A0806]"
        >
          {showAll ? 'Show fewer topics' : `Show all ${topics.length} topics`}
        </button>
      )}
    </article>
  );
}

export default function CurriculumPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const [classId, setClassId] = useState('b1');
  const [term, setTerm] = useState<TermNumber>(SCHOOL_YEAR.term);
  const active = curriculum.classes.find((c) => c.id === classId) ?? curriculum.classes[0];
  const subjects = (active.subjects as Subject[]).filter((s) =>
    s.topics.some((t) => t.terms.includes(term))
  );

  return (
    <div className="animate-gentle-rise">
      <PageHeader
        kicker={`Curriculum · ${SCHOOL_YEAR.year}`}
        title="Subjects and topics for every class"
        description="Choose a class and a term to see what is taught. Open a topic to see what pupils learn in it."
        onBackHome={() => onNavigate('home')}
      />

      <section className="bg-[#E4F0FE] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:flex-wrap lg:items-end lg:gap-x-10">
            {LEVELS.map((level) => (
              <div key={level} role="group" aria-label={`${level} classes`}>
                <p className="mb-2 text-xs font-semibold text-[#05182B]/65">{level}</p>
                <div className="flex flex-wrap gap-1.5">
                  {curriculum.classes.filter((c) => c.level === level).map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setClassId(c.id)}
                      aria-pressed={c.id === classId}
                      className={`h-10 rounded-full px-4 text-sm font-semibold whitespace-nowrap transition-colors ${
                        c.id === classId
                          ? 'bg-[#A3120B] text-white'
                          : 'bg-[#D3E5FA] text-[#05182B]/80 hover:bg-[#C2D9F4]'
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-3xl font-bold text-[#A3120B]" aria-live="polite">
              {active.name}, Term {term}
            </h2>
            <div
              role="group"
              aria-label="Term"
              className="inline-flex gap-1 rounded-full bg-[#D3E5FA] p-1 ring-1 ring-[#05182B]/8"
            >
              {([1, 2, 3] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTerm(t)}
                  aria-pressed={term === t}
                  className={`h-9 rounded-full px-4 text-xs font-semibold transition-colors ${
                    term === t ? 'bg-[#A3120B] text-white' : 'text-[#05182B]/75 hover:bg-white'
                  }`}
                >
                  Term {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 gap-5 md:columns-2 lg:columns-3">
            {subjects.map((s) => (
              <SubjectCard key={`${active.id}-${term}-${s.name}`} subject={s} term={term} />
            ))}
          </div>

          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#05182B]/70">
            Topics come from the national curriculum set by NaCCA and used by the Ghana
            Education Service. The order of topics is a guide: teachers may move them
            between terms, so ask the class teacher for the current scheme of learning.
          </p>
        </div>
      </section>
    </div>
  );
}
