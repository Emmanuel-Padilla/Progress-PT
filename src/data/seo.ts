import { services } from './services';
import { blogArticles } from './blog';
import { contactInfo } from './contact';
import { es } from '@/translations/es';
import { en } from '@/translations/en';
import type { Language } from '@/types';
import { basePath, localizedPath, SITE_URL } from '@/utils/locale';

export const indexablePaths = ['/', '/servicios', '/acerca-de', '/instalaciones', '/galeria', '/testimonios', '/blog', '/contacto', ...services.map(s => `/servicios/${s.slug}`), ...blogArticles.map(a => `/blog/${a.slug}`)];
export const allRoutes = indexablePaths.flatMap(path => ['es', 'en'].map(lang => localizedPath(path, lang as Language)));
const clinicId = `${SITE_URL}/#clinic`;
export function getSeo(pathname: string, language: Language) {
  const path = basePath(pathname);
  const t = language === 'en' ? en : es;
  const english = language === 'en';
  const service = services.find(s => path === `/servicios/${s.slug}`);
  const article = blogArticles.find(a => path === `/blog/${a.slug}`);
  const pages: Record<string, [string, string]> = {
    '/': [t.meta.homeTitle, t.meta.homeDescription],
    '/servicios': [english ? 'Physical therapy and rehabilitation services' : 'Servicios de fisioterapia y rehabilitación', t.servicesPage.description],
    '/acerca-de': [english ? 'About our clinic in San Antonio Tlayacapan' : 'Nuestra clínica en San Antonio Tlayacapan', t.aboutPage.description],
    '/instalaciones': [english ? 'Clinic facilities: pool, rehabilitation and hyperbaric chamber' : 'Instalaciones: alberca, rehabilitación y cámara hiperbárica', t.facilities.description],
    '/galeria': [english ? 'Photo and video gallery of the clinic' : 'Galería de fotos y videos de la clínica', t.gallery.description],
    '/testimonios': [english ? 'Patient reviews' : 'Reseñas de pacientes', english ? 'Meet the patients featured on our site and find Progress PT Medical Group reviews on Google Maps.' : 'Conoce a los pacientes que aparecen en nuestro sitio y consulta las reseñas de Progress PT Medical Group en Google Maps.'],
    '/blog': [t.blog.title, english ? 'Read about physical therapy, mobility, strengthening and recovery in the Progress PT Medical Group blog.' : 'Lee sobre fisioterapia, movilidad, fortalecimiento y recuperación en el blog de Progress PT Medical Group.'],
    '/contacto': [english ? 'Contact, location and clinic hours' : 'Contacto, ubicación y horarios de la clínica', english ? 'Contact Progress PT Medical Group via WhatsApp. Find our hours and location at Hidalgo 126, Riberas del Pilar, San Antonio Tlayacapan.' : 'Contacta a Progress PT Medical Group por WhatsApp. Consulta horarios y ubicación en Hidalgo 126, Riberas del Pilar, San Antonio Tlayacapan.'],
  };
  const noindex = !indexablePaths.includes(path);
  const [title, description] = service ? [t.services.items[service.key].name, t.services.items[service.key].description] : article ? [article.title[language], article.description[language]] : pages[path] ?? [english ? 'Page not found' : 'Página no encontrada', t.notFound.description];
  const canonicalPath = localizedPath(noindex ? '/404' : path, language);
  const url = `${SITE_URL}${canonicalPath}`;
  const image = new URL(service?.image ?? article?.image ?? '/og-image.jpg', SITE_URL).href;
  const imageAlt = service?.imageAlt[language] ?? article?.imageAlt[language] ?? (english ? 'Progress PT Medical Group clinic' : 'Clínica Progress PT Medical Group');
  const breadcrumbs = noindex || path === '/' ? [] : [
    { name: t.nav.home, url: `${SITE_URL}${localizedPath('/', language)}` },
    ...(service || article ? [{ name: service ? t.nav.services : t.nav.blog, url: `${SITE_URL}${localizedPath(service ? '/servicios' : '/blog', language)}` }] : []),
    { name: title, url },
  ];
  const schema: Record<string, unknown>[] = [];
  if (path === '/' || path === '/contacto') schema.push({
    '@type': 'MedicalClinic', '@id': clinicId, name: 'Progress PT Medical Group', url: SITE_URL,
    image: `${SITE_URL}/og-image.jpg`, logo: `${SITE_URL}/images/logo-progress-pt.webp`, telephone: contactInfo.phone,
    address: { '@type': 'PostalAddress', streetAddress: 'Hidalgo 126, Riberas del Pilar', addressLocality: 'San Antonio Tlayacapan', addressRegion: 'Jalisco', postalCode: '45906', addressCountry: 'MX' },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '14:00' },
    ], sameAs: [contactInfo.social.facebook, contactInfo.social.instagram].filter(Boolean),
  });
  if (service) schema.push({ '@type': 'Service', '@id': `${url}#service`, name: title, description, url, image, provider: { '@id': clinicId, '@type': 'MedicalClinic', name: 'Progress PT Medical Group', url: SITE_URL } });
  if (article) schema.push({ '@type': 'Article', '@id': `${url}#article`, headline: title, description, image, datePublished: article.date, inLanguage: language, mainEntityOfPage: url, publisher: { '@id': clinicId, '@type': 'MedicalClinic', name: 'Progress PT Medical Group', url: SITE_URL } });
  if (breadcrumbs.length) schema.push({ '@type': 'BreadcrumbList', itemListElement: breadcrumbs.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, item: b.url })) });
  return { title: `${title} | Progress PT Medical Group`, description, path: canonicalPath, url, image, imageAlt, noindex, language, type: article ? 'article' : 'website', breadcrumbs, alternates: noindex ? [] : ['es', 'en', 'x-default'].map(lang => ({ lang, url: `${SITE_URL}${localizedPath(path, lang === 'en' ? 'en' : 'es')}` })), jsonLd: { '@context': 'https://schema.org', '@graph': schema } };
}
