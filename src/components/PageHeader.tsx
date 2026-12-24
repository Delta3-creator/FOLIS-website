import { ArrowLeft } from 'lucide-react';
import { Crosses, Rings, Zigzag } from './Shapes';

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
    <section className="relative overflow-hidden bg-[#F8F8F8] pt-10 pb-12 sm:pt-14 sm:pb-16">
      <Rings className="-top-16 right-[12%] hidden w-36 md:block" />
      <Crosses className="top-28 right-[7%] hidden w-6 lg:block" />
      <Zigzag className="right-[22%] bottom-10 hidden w-24 lg:block" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B1A1C]/70 transition-colors hover:text-[#C70064]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>
        <p className="mt-5 text-sm font-medium text-[#2F7095]">{kicker}</p>
        <h1 className="mt-2 max-w-3xl font-display text-[1.75rem] font-bold tracking-tight text-[#1B1A1C] sm:text-[2.6rem]">
          {words.join(' ')} <span className="marker">{lastWords}</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#1B1A1C]/75">
          {description}
        </p>
      </div>
    </section>
  );
}
