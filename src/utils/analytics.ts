import { getSeo, indexablePaths } from '@/data/seo';
import { basePath, languageFromPath, SITE_URL } from './locale';
export const MEASUREMENT_ID = 'G-T1RG0KN9XB';
type EventName = 'whatsapp_click' | 'phone_click' | 'email_click' | 'location_click' | 'social_click' | 'cta_click' | 'form_submit';
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
}
let initialized = false;
let lastPage = '';
let previousPage = '';
function enabled() {
  return typeof window !== 'undefined' && import.meta.env.PROD && ['progressptmx.com', 'www.progressptmx.com'].includes(window.location.hostname) && import.meta.env.VITE_ANALYTICS_DISABLED !== 'true';
}
function safeReferrer() {
  try {
    const url = new URL(document.referrer);
    if (url.origin !== SITE_URL) return url.origin + '/';
    return indexablePaths.includes(basePath(url.pathname)) ? SITE_URL + getSeo(url.pathname, languageFromPath(url.pathname)).path : '';
  } catch { return ''; }
}
function initialize() {
  if (!enabled()) return false;
  if (initialized) return true;
  initialized = true;
  window.dataLayer ??= [];
  window.gtag ??= function () { window.dataLayer!.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    // Explicitly override defaults that can contain query strings or private values.
    page_location: SITE_URL + '/', page_referrer: '', page_title: 'Progress PT Medical Group',
  });
  if (!document.getElementById('google-analytics')) {
    const script = document.createElement('script');
    script.id = 'google-analytics'; script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
    document.head.append(script);
  }
  return true;
}
export function trackPageView(seo: ReturnType<typeof getSeo>) {
  if (!initialize() || lastPage === seo.path) return;
  const referrer = previousPage || safeReferrer();
  lastPage = seo.path;
  previousPage = seo.url;
  const params = { page_location: seo.url, page_title: seo.title, page_referrer: referrer };
  window.gtag!('set', params);
  window.gtag!('event', 'page_view', { ...params, send_to: MEASUREMENT_ID });
}
// Deliberately accepts no arbitrary parameters, link URLs, labels, or form data.
export function trackEvent(name: EventName) {
  if (!initialize()) return;
  const seo = getSeo(window.location.pathname, languageFromPath(window.location.pathname));
  window.gtag!('event', name, { send_to: MEASUREMENT_ID, page_location: seo.url, page_title: seo.title, page_referrer: '' });
}
