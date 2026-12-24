import { PHOTOS, type PhotoId } from '../data/photos';
import { ClosedBook, Crayon, OpenBook, Protractor } from './Shapes';

interface PhotoProps {
  /** Leave out when there is no fitting photo: a drawn panel is shown instead. */
  id?: PhotoId;
  className?: string;
  eager?: boolean;
}

export function Photo({ id, className = '', eager = false }: PhotoProps) {
  if (!id) {
    return (
      <div aria-hidden="true" className={`relative overflow-hidden bg-[#CEE1F8] ${className}`}>
        <span className="absolute -top-8 -right-8 h-28 w-28 rounded-full bg-white/70" />
        <span className="absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-white/70" />
        <OpenBook className="top-1/2 left-1/2 w-20 -translate-x-1/2 -translate-y-1/2 text-[#05182B]" />
        <Protractor className="top-3 left-4 w-12 text-[#C21A0C]" />
        <Crayon className="right-4 bottom-3 w-12 text-[#05182B]" />
        <ClosedBook className="top-4 right-6 w-9" />
      </div>
    );
  }
  const { src, alt, position } = PHOTOS[id];
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`bg-[#CEE1F8] object-cover ${className}`}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
