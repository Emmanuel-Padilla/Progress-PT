import { test, expect } from '@playwright/test';

test('contact fields stay usable within the form on phones, tablets and desktops', async ({ page }) => {
  for (const route of ['/', '/en', '/contacto', '/en/contacto']) {
    await page.goto(route);
    const form = page.locator('#contacto form');
    await form.locator('input[name="name"]').fill('María de los Ángeles García');
    await form.locator('input[name="phone"]').fill('+52 331 774 3647');
    await form.locator('select').selectOption({ index: 4 });
    for (const width of [320, 360, 390, 430, 640, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      // Wait for viewport and container queries to settle before measuring.
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const geometry = await form.evaluate(element => {
        const bounds = element.getBoundingClientRect();
        return {
          left: bounds.left, right: bounds.right,
          pageFits: document.documentElement.scrollWidth <= innerWidth,
          fields: [...element.querySelectorAll('input, select, textarea, button[type="submit"]')].map(field => {
            const box = field.getBoundingClientRect();
            return { left: box.left, right: box.right, width: box.width, height: box.height, fontSize: parseFloat(getComputedStyle(field).fontSize) };
          }),
        };
      });
      expect(geometry.pageFits, `${route} at ${width}`).toBe(true);
      expect(geometry.left).toBeGreaterThanOrEqual(0);
      expect(geometry.right).toBeLessThanOrEqual(width);
      for (const field of geometry.fields) {
        expect(field.left).toBeGreaterThanOrEqual(geometry.left);
        expect(field.right).toBeLessThanOrEqual(geometry.right);
        expect(field.width).toBeGreaterThanOrEqual(200);
        expect(field.height).toBeGreaterThanOrEqual(48);
      }
      for (const field of geometry.fields.slice(0, 4)) expect(field.fontSize).toBeGreaterThanOrEqual(16);
    }
  }
});

test('clinic videos load on request, play inline and pause when leaving the viewport', async ({ page, request }) => {
  const mediaRequests: string[] = [];
  page.on('request', req => { if (req.url().includes('/videos/optimized/')) mediaRequests.push(req.url()); });
  await page.goto('/galeria');
  const players = page.locator('#videos video');
  await expect(players).toHaveCount(5);
  expect(mediaRequests).toEqual([]);

  for (const player of await players.all()) {
    const src = await player.getAttribute('src');
    const response = await request.get(src!, { headers: { Range: 'bytes=0-99' } });
    expect(response.status()).toBe(206);
    expect((await response.body()).length).toBe(100);
    await player.locator('..').getByRole('button').click();
    await expect.poll(() => player.evaluate(video => (video as HTMLVideoElement).currentTime), { timeout: 15000 }).toBeGreaterThan(0);
    expect(await player.evaluate(video => (video as HTMLVideoElement).controls)).toBe(true);
    const size = await player.evaluate(video => ({ width: (video as HTMLVideoElement).videoWidth, height: (video as HTMLVideoElement).videoHeight }));
    expect(size.width).toBe(Number(await player.getAttribute('width')));
    expect(size.height).toBe(Number(await player.getAttribute('height')));
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect.poll(() => player.evaluate(video => (video as HTMLVideoElement).paused)).toBe(true);
  }
});
