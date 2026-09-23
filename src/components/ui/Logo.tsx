import { OptimizedImage } from '@/components/common/OptimizedImage';
import { cn } from '@/utils/cn';

export function Logo({ className, mark = true }: { className?: string; mark?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 font-heading', className)}>
      {mark && (
        <OptimizedImage loading="eager"
          src="/images/logo-progress-pt.webp"
          alt="Progress PT logo"
          className="h-10 w-10 rounded-full object-cover shadow-md shadow-brand-500/25"
          width={40}
          height={40}
        />
      )}
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight text-text-primary">
          Progress <span className="text-brand-500">PT</span>
        </span>
        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-text-tertiary">Medical Group</span>
      </span>
    </span>
  );
}
