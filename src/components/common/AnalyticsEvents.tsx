import { useEffect } from 'react';
import { trackEvent } from '@/utils/analytics';
export function AnalyticsEvents() {
  useEffect(() => {
    const click = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
      if (!target) return;
      let url: URL;
      try { url = new URL(target.href); } catch { return; }
      if (url.hostname === 'wa.me' || url.hostname === 'api.whatsapp.com') trackEvent('whatsapp_click');
      else if (url.protocol === 'tel:') trackEvent('phone_click');
      else if (url.protocol === 'mailto:') trackEvent('email_click');
      else if (url.hostname === 'www.google.com' && url.pathname.startsWith('/maps')) trackEvent('location_click');
      else if (['www.facebook.com', 'www.instagram.com', 'www.tiktok.com'].includes(url.hostname)) trackEvent('social_click');
      else if (target.dataset.analytics === 'cta') trackEvent('cta_click');
    };
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, []);
  return null;
}
