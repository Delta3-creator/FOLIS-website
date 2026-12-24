import { ArrowLeft } from 'lucide-react';
import { ClosedBook, OpenBook, Protractor } from './Shapes';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  onBackHome: () => void;
}

export function PageHeader({ kicker, title, description, onBackHome }: PageHeaderProps) {
  const words = title.split(' ');
  const lastWords = words.splice(-2).join(' ');

  return (
    <section className="relative overflow-hidden bg-[#D3E5FA] pt-10 pb-12 sm:pt-14 sm:pb-16">
      <span aria-hidden="true" className="absolute top-0 left-[22%] h-8 w-60 rounded-br-[4rem] bg-[#CEE1F8]" />
      <span aria-hidden="true" className="absolute -right-10 -bottom-16 h-44 w-44 rounded-full bg-[#CEE1F8]" />
      <Protractor className="top-14 right-[24%] hidden w-20 md:block" />
      <ClosedBook className="right-[13%] bottom-14 hidden w-16 lg:block" />
      <OpenBook className="right-10 bottom-6 hidden w-20 md:block" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#05182B]/70 transition-colors hover:text-[#A3120B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>
        <p className="mt-5 text-sm font-medium text-[#05182B]">{kicker}</p>
        <h1 className="mt-2 max-w-3xl font-display text-[1.75rem] font-bold tracking-tight text-[#05182B] sm:text-[2.6rem]">
          {words.join(' ')} <span className="title-accent">{lastWords}</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#05182B]/75">
          {description}
        </p>
      </div>
    </section>
  );
}
