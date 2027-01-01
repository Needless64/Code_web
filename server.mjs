// Local server for the CODE CLUB // MLRIT site.
// Existing files are served as-is; old ElanVision routes redirect to Home;
// any other path falls back to index.html with status 200 (SPA style).
import http from 'node:http';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve('site');
const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.HOST || '127.0.0.1';
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.glb': 'model/gltf-binary',
  '.wasm': 'application/wasm',
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Strict-Transport-Security': 'max-age=31536000',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Access-Control-Allow-Origin': '*',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'wasm-unsafe-eval' 'sha256-eGvieOsc8FdK+O7Zmip1IyQV0OZDAk/lInhPROoGaIk=' 'sha256-4v3RVwxknDhib1ptUxJs8ztor9YfU8x45fASAWmL1+M=' 'sha256-OUzSEgDHQKWIbAyHyxOhO61ZL17lx721Il4aJ8KWqzM='; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://i.ytimg.com; font-src 'self' data:; connect-src 'self' blob: data:; media-src 'self' blob: data:; worker-src 'self' blob:; frame-src https://www.google.com https://www.youtube-nocookie.com; frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests",
};

// Old ElanVision pages are removed for this use case. Send them to Home.
const OLD_ROUTES = new Set([
  '/competitions', '/workshops', '/accommodation', '/ca-program',
  '/contact', '/campus-map', '/about', '/zonals', '/faq',
]);

function cacheHeader(urlPath) {
  if (urlPath.startsWith('/_app/')) return 'no-cache';
  if (urlPath.startsWith('/campus-data/')) return 'public, max-age=3600, stale-while-revalidate=604800';
  if (urlPath.startsWith('/assets/') || urlPath.startsWith('/fonts/')) return 'public, max-age=86400';
  return 'public, max-age=0, must-revalidate';
}

function safeJoin(p) {
  const resolved = path.resolve(ROOT, '.' + p);
  if (resolved !== ROOT && !resolved.startsWith(ROOT + path.sep)) return null;
  return resolved;
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { 'Content-Type': 'text/plain' });
      res.end('Method Not Allowed');
      return;
    }
    const url = new URL(req.url, 'http://localhost');
    let urlPath = decodeURIComponent(url.pathname);
    if (urlPath.length > 1) urlPath = urlPath.replace(/\/+$/, '');
    if (OLD_ROUTES.has(urlPath.toLowerCase())) {
      res.writeHead(302, { Location: '/', 'Cache-Control': 'no-store', ...SECURITY_HEADERS });
      res.end();
      return;
    }
    if (urlPath === '/') urlPath = '/index.html';
    let file = safeJoin(urlPath);
    let stat = null;
    if (file) {
      try { stat = await fsp.stat(file); } catch {}
    }
    if (!stat || !stat.isFile()) {
      // SPA fallback: same as the origin, unknown paths return index.html with 200
      file = path.join(ROOT, 'index.html');
      stat = await fsp.stat(file);
      urlPath = '/index.html';
    }
    const ext = path.extname(file).toLowerCase();
    const headers = {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': cacheHeader(urlPath),
      ...SECURITY_HEADERS,
    };
    if (ext === '.html') headers['Clear-Site-Data'] = '"cache"';
    res.writeHead(200, headers);
    if (req.method === 'HEAD') { res.end(); return; }
    fs.createReadStream(file).pipe(res);
  } catch (e) {
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('Server error: ' + e.message);
  }
});

server.listen(PORT, HOST, () => console.log(`CODE CLUB // MLRIT site running at http://${HOST === '0.0.0.0' ? 'localhost' : HOST}:${PORT}`));
