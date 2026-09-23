import type { ComponentType } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import App from './App';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { getSeo, allRoutes } from './data/seo';
import { languageFromPath } from './utils/locale';
export { allRoutes };
const pages = Object.assign({}, ...Object.values(import.meta.glob('./pages/*.tsx', { eager: true }))) as Record<string, ComponentType>;
export function render(path: string) {
  const language = languageFromPath(path);
  const html = renderToString(<MotionConfig reducedMotion="user"><ThemeProvider><LanguageProvider initialLanguage={language}><StaticRouter location={path} basename={language === 'en' ? '/en' : '/'}><App pages={pages} /></StaticRouter></LanguageProvider></ThemeProvider></MotionConfig>);
  return { html, seo: getSeo(path, language) };
}
