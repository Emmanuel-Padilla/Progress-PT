import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { resolve, extname } from 'node:path';
import { legacyRedirects } from './redirects.mjs';
const root = resolve('dist');
const routes = new Set(JSON.parse(await readFile(resolve(root, 'routes.json'), 'utf8')));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp4': 'video/mp4' };
const server = createServer(async (req, res) => {
  if (!['GET', 'HEAD'].includes(req.method)) { res.writeHead(405, { Allow: 'GET, HEAD' }); res.end(); return; }
  let url, pathname;
  try { url = new URL(req.url, 'http://localhost'); pathname = decodeURIComponent(url.pathname); } catch { res.writeHead(400); res.end(); return; }
  if (pathname.includes('\0') || pathname.includes('\\')) { res.writeHead(400); res.end(); return; }
  const clean = pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/';
  const redirect = legacyRedirects[clean] || (clean !== pathname && routes.has(clean) ? clean : null);
  if (redirect) { const [target, hash] = redirect.split('#'); res.writeHead(301, { Location: target + url.search + (hash ? `#${hash}` : '') }); res.end(); return; }
  let file = resolve(root, '.' + (routes.has(pathname) ? (pathname === '/' ? '/index.html' : pathname + '/index.html') : pathname));
  let status = 200, info;
  try { if (!file.startsWith(root + '/')) throw new Error('Invalid path'); info = await stat(file); if (!info.isFile()) throw new Error('Not a file'); } catch {
    status = 404; file = resolve(root, pathname === '/en' || pathname.startsWith('/en/') ? 'en/404/index.html' : '404.html'); info = await stat(file);
  }
  const extension = extname(file);
  const headers = { 'Content-Type': types[extension] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'Cache-Control': status === 404 || extension === '.html' ? 'no-cache' : pathname.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'public, max-age=86400' };
  if (status === 404) headers['X-Robots-Tag'] = 'noindex';
  if (req.headers.range && status === 200 && extension === '.mp4') {
    const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
    const start = match?.[1] ? Number(match[1]) : match?.[2] ? Math.max(0, info.size - Number(match[2])) : NaN;
    const end = match?.[1] && match?.[2] ? Math.min(Number(match[2]), info.size - 1) : info.size - 1;
    if (!Number.isFinite(start) || start >= info.size || start > end) { res.writeHead(416, { 'Content-Range': `bytes */${info.size}` }); res.end(); return; }
    res.writeHead(206, { ...headers, 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${start}-${end}/${info.size}`, 'Content-Length': end - start + 1 });
    if (req.method === 'HEAD') res.end(); else createReadStream(file, { start, end }).pipe(res);
    return;
  }
  if (/\.(html|css|js|json|xml|svg)$/.test(file)) {
    headers.Vary = 'Accept-Encoding';
    const accepted = String(req.headers['accept-encoding'] || '').split(',').map(value => value.trim()).filter(value => !/;\s*q=0(?:\.0*)?$/.test(value)).map(value => value.split(';')[0]);
    const encoding = accepted.includes('br') ? 'br' : accepted.includes('gzip') ? 'gzip' : null;
    if (encoding) {
      const compressed = file + (encoding === 'br' ? '.br' : '.gz');
      try { const compressedInfo = await stat(compressed); file = compressed; info = compressedInfo; headers['Content-Encoding'] = encoding; } catch { /* Plain response when precompression is absent. */ }
    }
  }
  res.writeHead(status, { ...headers, 'Content-Length': info.size, ...(extension === '.mp4' ? { 'Accept-Ranges': 'bytes' } : {}) });
  if (req.method === 'HEAD') res.end(); else createReadStream(file).pipe(res);
});
server.listen(Number(process.env.PORT || 4173), process.env.HOST || '127.0.0.1', () => console.log('Serving prerendered site on http://127.0.0.1:' + (process.env.PORT || 4173)));
