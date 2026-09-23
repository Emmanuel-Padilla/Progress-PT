import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
const routes: string[] = JSON.parse(readFileSync('dist/routes.json', 'utf8'));
test('all canonical pages have crawlable content, metadata, schemas and valid local links without JavaScript', async ({ browser, request }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  const titles = new Set(), descriptions = new Set(), resources = new Set<string>();
  for (const route of routes) {
    const response = await page.goto('http://127.0.0.1:4173' + route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main')).toHaveCount(1);
    const title = await page.title();
    expect(titles.has(title), title).toBe(false); titles.add(title);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(descriptions.has(description), route).toBe(false); descriptions.add(description);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://progressptmx.com' + route);
    await expect(page.locator('link[hreflang]')).toHaveCount(3);
    await expect(page.locator('html')).toHaveAttribute('lang', route.startsWith('/en') ? 'en' : 'es');
    expect(await page.locator('main').innerText()).not.toHaveLength(0);
    const structured = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() || '{}');
    expect(structured['@context']).toBe('https://schema.org');
    expect(JSON.stringify(structured)).not.toMatch(/aggregateRating|"Review"|"GeoCoordinates"/);
    for (const href of await page.locator('a[href^="/"]').evaluateAll(elements => elements.map(el => el.getAttribute('href')!))) resources.add(href.split(/[?#]/)[0]);
    for (const src of await page.locator('img').evaluateAll(elements => elements.map(el => el.getAttribute('src')!))) if (src.startsWith('/')) resources.add(src);
    expect(await page.locator('img:not([alt]),img:not([width]),img:not([height])').count(), route).toBe(0);
    resources.add(new URL(await page.locator('meta[property="og:image"]').getAttribute('content') || '').pathname);
  }
  for (const resource of resources) expect((await request.get(resource)).status(), resource).toBe(200);
  await context.close();
});
test('404, canonical redirects, legacy routes and video ranges', async ({ request }) => {
  for (const path of ['/not-found', '/servicios/no-existe', '/blog/no-existe', '/en/blog/no-existe']) {
    const response = await request.get(path); expect(response.status()).toBe(404); expect(await response.text()).toContain('noindex, follow');
  }
  for (const [from,to] of [['/servicios/', '/servicios'], ['/en/index.html','/en'], ['/info/terapia-fisica/','/servicios/terapia-fisica'], ['/videos','/galeria#videos']]) {
    const response = await request.get(from, { maxRedirects: 0 }); expect(response.status()).toBe(301); expect(response.headers().location).toBe(to);
  }
  const video = await request.get('/videos/clinica-progress-pt-fondo.mp4', { headers: { Range: 'bytes=0-99' } });
  expect(video.status()).toBe(206); expect((await video.body()).length).toBe(100);
});
test('responsive pages hydrate without errors and pass automated accessibility checks', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const violations = [];
  for (const route of routes) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(route);
    await expect(page.locator('html')).toHaveAttribute('lang', route.startsWith('/en') ? 'en' : 'es');
    await page.locator('h1').waitFor();
    for (const width of [320,375,390,430,768,1024,1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${route} at ${width}`).toBe(true);
    }
    const results = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
    if (results.violations.length) violations.push({ route, violations: results.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) })) });
  }
  await test.info().attach('accessibility', { body: JSON.stringify(violations, null, 2), contentType: 'application/json' });
  expect(errors).toEqual([]); expect(violations).toEqual([]);
});
test('language navigation, theme persistence, modal keyboard focus and gallery', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.screenshot({ path: 'artifacts/home-mobile.png' });
  await page.getByRole('button', { name: /menú|menu/i }).click();
  const dialog = page.getByRole('dialog'); await expect(dialog).toBeVisible();
  await page.keyboard.press('Shift+Tab'); expect(await dialog.evaluate(el => el.contains(document.activeElement))).toBe(true);
  await page.keyboard.press('Escape'); await expect(dialog).toHaveCount(0);
  await page.getByRole('button', { name: /menú|menu/i }).click();
  await dialog.getByRole('link', { name: 'en', exact: true }).click();
  await expect(page).toHaveURL(/\/en$/); await expect(page.locator('html')).toHaveAttribute('lang','en');
  await page.getByRole('button', { name: /dark/i }).click(); await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.reload(); await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.screenshot({ path: 'artifacts/home-dark-mobile.png' });
  await page.goto('/en/galeria');
  await page.locator('button').filter({ has: page.locator('img') }).first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Tab'); expect(await page.getByRole('dialog').evaluate(el => el.contains(document.activeElement))).toBe(true);
  await page.keyboard.press('Escape'); await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  await page.screenshot({ path: 'artifacts/home-desktop.png' });
});
test('GA4 loads once, tracks SPA routes and generic events without private data', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  await context.addInitScript(() => {
    window.open = () => null;
    document.addEventListener('click', event => {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (link && new URL(link.href).origin !== location.origin) event.preventDefault();
    }, true);
  });
  let scriptRequests = 0;
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.hostname === 'progressptmx.com') {
      const response = await context.request.get('http://127.0.0.1:4173' + url.pathname + url.search);
      await route.fulfill({ response });
    } else if (url.hostname === 'www.googletagmanager.com') {
      scriptRequests++; await route.fulfill({ contentType: 'text/javascript', body: '/* GA transport stub: no test data sent to Google */' });
    } else await route.fulfill({ status: 200, body: '' });
  });
  const page = await context.newPage();
  await page.goto('https://progressptmx.com/?qa=QA_SAMPLE_QUERY#QA_SAMPLE_HASH');
  const events = () => page.evaluate(() => ((window as any).dataLayer || []).map((entry: IArguments) => Array.from(entry)));
  await expect.poll(async () => (await events()).filter((e: any[]) => e[0] === 'event' && e[1] === 'page_view').length).toBe(1);
  await page.locator('header nav').getByRole('link', { name: 'Servicios', exact: true }).click();
  await expect(page).toHaveURL('https://progressptmx.com/servicios');
  await expect.poll(async () => (await events()).filter((e: any[]) => e[1] === 'page_view').length).toBe(2);
  await page.goBack();
  await expect.poll(async () => (await events()).filter((e: any[]) => e[1] === 'page_view').length).toBe(3);
  await page.locator('#inicio a[href^="https://wa.me"]').click();
  await page.locator('#inicio a[href="#servicios"]').click();
  await page.locator('input[name="name"]').fill('QA_SAMPLE_ALPHA');
  await page.locator('input[name="phone"]').fill('0000000000');
  await page.locator('textarea').fill('QA_SAMPLE_MESSAGE');
  await page.locator('button[type="submit"]').click();
  await page.locator('a[href*="google.com/maps"]').first().click();
  await page.locator('#contacto a[aria-label="Facebook"]').click();
  await page.evaluate(() => { history.pushState({}, '', '/servicios/QA_SAMPLE_UNKNOWN?qa=QA_SAMPLE_QUERY'); window.dispatchEvent(new PopStateEvent('popstate')); });
  await expect.poll(async () => (await events()).filter((e: any[]) => e[1] === 'page_view').length).toBe(4);
  const data = await events();
  expect(data.filter((e: any[]) => e[0] === 'config')).toHaveLength(1);
  expect(data.find((e: any[]) => e[0] === 'config')[1]).toBe('G-T1RG0KN9XB');
  for (const name of ['whatsapp_click','cta_click','form_submit','location_click','social_click']) expect(data.filter((e: any[]) => e[1] === name)).toHaveLength(1);
  expect(JSON.stringify(data)).not.toMatch(/QA_SAMPLE|0000000000|qa=/);
  expect(scriptRequests).toBe(1); await expect(page.locator('#google-analytics')).toHaveCount(1);
  await context.close();
});

test('mobile hero text remains inside the smallest viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/');
  const box = await page.locator('h1').boundingBox();
  expect(box).not.toBeNull();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(320);
  expect(await page.locator('h1').evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  await page.screenshot({ path: 'artifacts/home-320.png' });
});
