import { languageFromPath } from '@/utils/locale';
import { MotionConfig } from 'framer-motion';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App, { getInitialPages } from './App.tsx';
import { ThemeProvider } from '@/context/ThemeContext';
import { LanguageProvider } from '@/context/LanguageContext';

const language = languageFromPath(window.location.pathname);
const pages = await getInitialPages(window.location.pathname);
const tree = (
  <StrictMode>
    <MotionConfig reducedMotion="user"><ThemeProvider>
      <LanguageProvider initialLanguage={language}>
        <BrowserRouter basename={language === 'en' ? '/en' : '/'}>
          <App pages={pages} />
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider></MotionConfig>
  </StrictMode>
);

const root = document.getElementById('root')!;
if (root.hasChildNodes()) hydrateRoot(root, tree);
else createRoot(root).render(tree);
