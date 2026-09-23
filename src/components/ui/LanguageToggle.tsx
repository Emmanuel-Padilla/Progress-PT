import { useLocation } from 'react-router-dom';
import { localizedPath } from '@/utils/locale';
import { useLanguage } from '@/hooks/useLanguage';

export function LanguageToggle({ className }: { className?: string }) {
  const { language, t } = useLanguage();

  const { pathname, search, hash } = useLocation();
  return (
    <div
      className={`inline-flex items-center rounded-full border border-border-strong bg-surface p-1 text-xs font-bold ${className ?? ''}`}
      role="group"
      aria-label={t.common.languageSelector}
    >
      {(['es', 'en'] as const).map((lang) => (
        <a
          key={lang}
          href={localizedPath(pathname, lang) + search + hash}
          hrefLang={lang}
          aria-current={language === lang ? 'page' : undefined}
          className={`rounded-full px-2.5 py-1 uppercase tracking-wide transition-colors cursor-pointer ${
            language === lang
              ? 'bg-brand-700 text-white'
              : 'text-text-tertiary hover:text-text-primary'
          }`}
        >
          {lang}
        </a>
      ))}
    </div>
  );
}
