import { cn } from '@/utils/cn';

export function InitialsAvatar({ name, className }: { name: string; className?: string }) {
  const parts = name.trim().split(/\s+/);
  const initials = [parts[0], ...(parts.length > 1 ? [parts[parts.length - 1]] : [])]
    .map(part => part[0]).join('').toLocaleUpperCase();

  return (
    <span aria-hidden="true" className={cn('inline-flex shrink-0 items-center justify-center bg-brand-100 font-bold text-brand-800 dark:bg-brand-950 dark:text-brand-200', className)}>
      {initials}
    </span>
  );
}
