import { useLanguage } from '@/hooks/useLanguage';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/utils/cn';

interface CarouselProps<T> {
  items: T[];
  renderItem: (item: T, isActive: boolean) => ReactNode;
  autoPlayMs?: number;
  className?: string;
  ariaLabel: string;
}

export function Carousel<T>({ items, renderItem, autoPlayMs = 5500, className, ariaLabel }: CarouselProps<T>) {
  const { language } = useLanguage();
  const [stopped, setStopped] = useState(false);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const count = items.length;

  const goTo = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (stopped || paused || reducedMotion || count <= 1) return;
    timerRef.current = setInterval(() => setIndex((i) => (i + 1) % count), autoPlayMs);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [stopped, paused, reducedMotion, autoPlayMs, count]);

  const touchStartX = useRef(0);
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 50) prev();
    else if (delta < -50) next();
  };

  function getOffset(i: number) {
    const raw = i - index;
    if (raw > count / 2) return raw - count;
    if (raw < -count / 2) return raw + count;
    return raw;
  }

  return (
    <div
      className={cn('relative', className)}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="relative flex min-h-[13.5rem] items-center justify-center overflow-hidden px-4 py-4 sm:min-h-[15rem] sm:px-14 sm:py-6 lg:min-h-[16rem] lg:px-20">
        {items.map((item, i) => {
          const offset = getOffset(i);
          if (Math.abs(offset) > 2) return null;
          const isActive = offset === 0;
          const isAdjacent = Math.abs(offset) === 1;

          return (
            <motion.div
              key={i}
              className={cn(
                'absolute max-w-xl',
                isActive ? 'w-[min(100%,22rem)] sm:w-[62%] lg:w-[48%]' : 'hidden sm:block sm:w-[56%] lg:w-[48%]',
              )}
              animate={{
                x: `${offset * 68}%`,
                scale: isActive ? 1 : 0.86,
                opacity: Math.abs(offset) > 1 ? 0 : isActive ? 1 : 0.52,
                filter: isActive ? 'blur(0px)' : 'blur(2px)',
                zIndex: isActive ? 10 : 5 - Math.abs(offset),
              }}
              transition={{ duration: reducedMotion ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden={!isActive}
              inert={!isActive}
              tabIndex={isActive ? 0 : -1}
              style={{
                pointerEvents: isActive || isAdjacent ? 'auto' : 'none',
              }}
            >
              {renderItem(item, isActive)}
            </motion.div>
          );
        })}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label={language === 'en' ? 'Previous slide' : 'Anterior'}
            className="absolute bottom-12 left-[calc(50%-3.25rem)] z-20 cursor-pointer rounded-full border border-border-strong bg-surface/90 p-2.5 text-text-primary shadow-md backdrop-blur transition-transform hover:scale-105 sm:bottom-auto sm:left-2 sm:top-1/2 sm:-translate-y-1/2"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label={language === 'en' ? 'Next slide' : 'Siguiente'}
            className="absolute bottom-12 right-[calc(50%-3.25rem)] z-20 cursor-pointer rounded-full border border-border-strong bg-surface/90 p-2.5 text-text-primary shadow-md backdrop-blur transition-transform hover:scale-105 sm:bottom-auto sm:right-2 sm:top-1/2 sm:-translate-y-1/2"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="mt-5 flex items-center justify-center gap-2 sm:mt-6">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`${language === 'en' ? 'Go to slide' : 'Ir a diapositiva'} ${i + 1}`}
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
      <div className="mt-16 text-center sm:mt-4"><button type="button" className="px-4 py-2 text-sm text-text-secondary underline" aria-pressed={stopped} onClick={() => setStopped(!stopped)}>{language === 'en' ? (stopped ? 'Play carousel' : 'Pause carousel') : (stopped ? 'Reproducir carrusel' : 'Pausar carrusel')}</button></div>
    </div>
  );
}
