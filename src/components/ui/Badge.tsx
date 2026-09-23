import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-white/75 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-700 shadow-[0_12px_32px_rgba(15,39,35,0.08)] backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-brand-300 dark:shadow-[0_12px_32px_rgba(0,0,0,0.3)] ring-1 ring-white/50 dark:ring-white/20 transition-all duration-300 hover:shadow-[0_16px_40px_rgba(29,169,141,0.16)] dark:hover:shadow-[0_16px_40px_rgba(29,169,141,0.2)] hover:ring-brand-400/50',
        className,
      )}
    >
      {children}
    </span>
  );
}
