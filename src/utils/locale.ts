import type { Language } from '@/types';
export const SITE_URL = 'https://progressptmx.com';
export function languageFromPath(path: string): Language {
  return /^\/en(?:\/|$)/.test(path) ? 'en' : 'es';
}
export function basePath(path: string) {
  return path.split(/[?#]/)[0].replace(/^\/en(?=\/|$)/, '').replace(/\/+$/, '') || '/';
}
export function localizedPath(path: string, language: Language) {
  const base = basePath(path);
  return language === 'en' ? `/en${base === '/' ? '' : base}` : base;
}
