import { ArrowLeft } from 'lucide-react';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  onBackHome: () => void;
}

export function PageHeader({ kicker, title, description, onBackHome }: PageHeaderProps) {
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
