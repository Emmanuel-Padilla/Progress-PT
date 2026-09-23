import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { useLanguage } from '@/hooks/useLanguage';

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'light' ? t.common.switchToDark : t.common.switchToLight}
      aria-pressed={theme === 'dark'}
      className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-strong bg-surface text-text-secondary transition-colors hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-300 ${className ?? ''}`}
    >
      <Sun className="h-[18px] w-[18px] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" strokeWidth={2} />
      <Moon className="absolute h-[18px] w-[18px] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" strokeWidth={2} />
    </button>
  );
}
