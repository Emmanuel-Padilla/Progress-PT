import type { ReactNode } from 'react';
import { Reveal } from '@/components/common/Reveal';
import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, align = 'center', className }: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'max-w-3xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className,
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-white/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-700 shadow-[0_12px_30px_rgba(15,39,35,0.05)] backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-brand-300">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-5 text-balance font-heading text-3xl font-extrabold leading-[0.96] tracking-[-0.04em] text-text-primary sm:text-4xl lg:text-[3.15rem]">
        {title}
      </h2>
      {description && <p className="mt-4 max-w-2xl text-balance text-base leading-7 text-text-secondary sm:text-lg">{description}</p>}
    </Reveal>
  );
}
