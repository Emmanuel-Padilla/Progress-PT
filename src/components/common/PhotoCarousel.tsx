import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/cn';

interface PhotoCarouselProps {
  images: string[];
  alt: string;
  /** Per-image object-position for the cover crop, keyed by image index. */
  positions?: Record<number, string>;
  className?: string;
}

/** Swipeable photo carousel built on native scroll-snap (no autoplay, keyboard and touch friendly). */
export function PhotoCarousel({ images, alt, positions, className }: PhotoCarouselProps) {
  const { language } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(images.length > 1);
  const en = language === 'en';

  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(track.children) as HTMLElement[];
    const left = track.scrollLeft;
    let nearest = 0;
    slides.forEach((slide, i) => {
      if (Math.abs(slide.offsetLeft - slides[0].offsetLeft - left) < Math.abs(slides[nearest].offsetLeft - slides[0].offsetLeft - left)) nearest = i;
    });
    setIndex(nearest);
    setCanPrev(left > 4);
    setCanNext(left + track.clientWidth < track.scrollWidth - 4);
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, [sync]);

  const goTo = (i: number) => {
    const track = trackRef.current;
    const slide = track?.children[i] as HTMLElement | undefined;
    if (!track || !slide) return;
    const first = track.children[0] as HTMLElement;
    track.scrollTo({ left: slide.offsetLeft - first.offsetLeft, behavior: 'smooth' });
  };
  const step = (dir: 1 | -1) => goTo(Math.min(images.length - 1, Math.max(0, index + dir)));

  return (
    <div
      className={cn('relative', className)}
      role="region"
      aria-roledescription="carousel"
      aria-label={en ? 'Photo gallery' : 'Galería de fotos'}
    >
      <div
        ref={trackRef}
        onScroll={sync}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
        }}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth rounded-[1.6rem] pb-1 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500 [&::-webkit-scrollbar]:hidden"
      >
        {images.map((src, i) => (
          <figure
            key={src}
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${images.length}`}
            className="shrink-0 basis-[88%] snap-start overflow-hidden rounded-[1.6rem] border border-border-subtle bg-surface shadow-[0_20px_50px_rgba(17,35,32,0.08)] sm:basis-[calc(50%-0.5rem)] lg:basis-[calc(33.333%-0.667rem)]"
          >
            <OptimizedImage
              src={src}
              alt={alt}
              loading={i < 3 ? 'eager' : 'lazy'}
              sizes="(max-width: 640px) 88vw, (max-width: 1024px) 50vw, 400px"
              className="aspect-[4/5] w-full object-cover"
              style={positions?.[i] ? { objectPosition: positions[i] } : undefined}
            />
          </figure>
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={!canPrev}
            aria-label={en ? 'Previous photo' : 'Foto anterior'}
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-full border border-border-strong bg-surface/90 p-2.5 text-text-primary shadow-md backdrop-blur transition hover:scale-105 disabled:pointer-events-none disabled:opacity-0"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={!canNext}
            aria-label={en ? 'Next photo' : 'Foto siguiente'}
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-full border border-border-strong bg-surface/90 p-2.5 text-text-primary shadow-md backdrop-blur transition hover:scale-105 disabled:pointer-events-none disabled:opacity-0"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="mt-4 flex items-center justify-center gap-1">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`${en ? 'Go to photo' : 'Ir a la foto'} ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  'h-6 min-w-6 cursor-pointer rounded-full border-8 border-bg transition-all',
                  i === index ? 'w-7 bg-brand-500' : 'w-2 bg-border-strong hover:bg-brand-300',
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
