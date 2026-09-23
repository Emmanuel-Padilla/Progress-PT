import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { render, allRoutes } from '../.prerender/entry-server.js';
const template = await readFile('dist/index.html', 'utf8');
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const meta = (attr, key, value) => `<meta data-seo ${attr}="${key}" content="${escape(value)}">`;
for (const path of [...allRoutes, '/404', '/en/404']) {
  const { html, seo } = render(path);
  const head = [
    `<title>${escape(seo.title)}</title>`, meta('name', 'description', seo.description),
    meta('name', 'robots', seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'),
    ...(!seo.noindex ? [`<link data-seo rel="canonical" href="${seo.url}">`] : []),
    ...seo.alternates.map(a => `<link data-seo rel="alternate" hreflang="${a.lang}" href="${a.url}">`),
    ...Object.entries({ title: seo.title, description: seo.description, type: seo.type, url: seo.url, image: seo.image, 'image:alt': seo.imageAlt, locale: seo.language === 'en' ? 'en_US' : 'es_MX', site_name: 'Progress PT Medical Group' }).map(([k,v]) => meta('property', `og:${k}`, v)),
    ...Object.entries({ card: 'summary_large_image', title: seo.title, description: seo.description, image: seo.image, 'image:alt': seo.imageAlt }).map(([k,v]) => meta('name', `twitter:${k}`, v)),
    ...(!seo.noindex ? [`<script data-seo type="application/ld+json">${JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')}</script>`] : []),
  ].join('\n');
  const result = template.replace('<html lang="es">', `<html lang="${seo.language}">`).replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta\s+data-seo\s+name="description"[\s\S]*?\/>/, '').replace('<!--seo-head-->', head).replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  const file = path === '/' ? 'dist/index.html' : `dist${path}/index.html`;
  await mkdir(dirname(file), { recursive: true }); await writeFile(file, result);
  if (path === '/404') await writeFile('dist/404.html', result);
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${allRoutes.map(path => { const { seo } = render(path); return `  <url><loc>${seo.url}</loc>${seo.alternates.map(a => `<xhtml:link rel="alternate" hreflang="${a.lang}" href="${a.url}"/>`).join('')}</url>`; }).join('\n')}\n</urlset>\n`;
await writeFile('dist/sitemap.xml', sitemap);
await writeFile('public/sitemap.xml', sitemap);
await writeFile('dist/routes.json', JSON.stringify(allRoutes));
console.log(`Prerendered ${allRoutes.length} indexable pages and localized 404 pages.`);
