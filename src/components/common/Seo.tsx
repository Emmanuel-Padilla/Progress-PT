import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '@/hooks/useLanguage';
import { getSeo } from '@/data/seo';
import { trackPageView } from '@/utils/analytics';

export function Seo() {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  useEffect(() => {
    const seo = getSeo(pathname, language);
    document.title = seo.title;
    document.documentElement.lang = language;
    document.head.querySelectorAll('[data-seo]').forEach(el => el.remove());
    // The static template and prerender use the same metadata owner.
    const meta = (attribute: string, key: string, value: string) => {
      const node = document.createElement('meta');
      node.setAttribute(attribute, key); node.content = value; node.dataset.seo = ''; document.head.append(node);
    };
    const link = (rel: string, href: string, lang?: string) => {
      const node = document.createElement('link'); node.rel = rel; node.href = href;
      if (lang) node.hreflang = lang;
      node.dataset.seo = ''; document.head.append(node);
    };
    meta('name', 'description', seo.description);
    meta('name', 'robots', seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    if (!seo.noindex) link('canonical', seo.url);
    seo.alternates.forEach(a => link('alternate', a.url, a.lang));
    Object.entries({ title: seo.title, description: seo.description, type: seo.type, url: seo.url, image: seo.image, 'image:alt': seo.imageAlt, locale: language === 'en' ? 'en_US' : 'es_MX', site_name: 'Progress PT Medical Group' }).forEach(([key, value]) => meta('property', `og:${key}`, value));
    Object.entries({ card: 'summary_large_image', title: seo.title, description: seo.description, image: seo.image, 'image:alt': seo.imageAlt }).forEach(([key, value]) => meta('name', `twitter:${key}`, value));
    if (!seo.noindex) {
      const node = document.createElement('script'); node.type = 'application/ld+json'; node.dataset.seo = ''; node.textContent = JSON.stringify(seo.jsonLd); document.head.append(node);
    }
    trackPageView(seo);
  }, [pathname, language]);
  return null;
}
