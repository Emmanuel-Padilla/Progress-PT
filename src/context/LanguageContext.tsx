import { createContext, useCallback, useMemo, type ReactNode } from 'react';
import type { Language } from '@/types';
import { es, type Translations } from '@/translations/es';
import { en } from '@/translations/en';
import { localizedPath } from '@/utils/locale';
export const dictionaries = { es, en } satisfies Record<Language, Translations>;
interface LanguageContextValue { language: Language; setLanguage: (lang: Language) => void; toggleLanguage: () => void; t: Translations }
export const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);
export function LanguageProvider({ children, initialLanguage = 'es' }: { children: ReactNode; initialLanguage?: Language }) {
  const language = initialLanguage;
  const setLanguage = useCallback((lang: Language) => {
    if (lang !== language) window.location.assign(localizedPath(window.location.pathname, lang) + window.location.search + window.location.hash);
  }, [language]);
  const toggleLanguage = useCallback(() => setLanguage(language === 'es' ? 'en' : 'es'), [language, setLanguage]);
  const value = useMemo(() => ({ language, setLanguage, toggleLanguage, t: dictionaries[language] }), [language, setLanguage, toggleLanguage]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
