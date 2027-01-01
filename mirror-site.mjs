// Crawl https://elannvision.org and save every static asset the site references into ./site
import fs from 'node:fs/promises';
import path from 'node:path';

const ORIGIN = 'https://elannvision.org';
const OUT = path.resolve('site');
const seen = new Set();
const queue = [];

function add(urlPath) {
  if (!urlPath) return;
  // strip query/hash, keep path only
  let p = urlPath.split('#')[0].split('?')[0];
  if (!p.startsWith('/')) return;
  if (p === '/') p = '/index.html';
  if (seen.has(p)) return;
  seen.add(p);
  queue.push(p);
}

async function saveFile(p, buf) {
  const dest = path.join(OUT, p === '/index.html' ? 'index.html' : p.slice(1));
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.writeFile(dest, buf);
}

function extractRefs(p, text) {
  const refs = new Set();
  // absolute root paths in JS/CSS/HTML strings
  for (const m of text.matchAll(/["'`(](\/(?:_app|assets|fonts|campus-data)\/[^"'`)\s]+)["'`)]/g)) refs.add(m[1]);
  // root files in html
  if (p === '/index.html') {
    for (const m of text.matchAll(/(?:href|src|content)="(\/[^"#?]+)"/g)) refs.add(m[1]);
  }
  // relative imports between chunks (./Name-hash.js, ./Name-hash.css) resolved against /_app/
  if (p.startsWith('/_app/') && /\.(js|css)$/.test(p)) {
    for (const m of text.matchAll(/["'`(]\.\/([A-Za-z0-9_.-]+\.(?:js|css|woff2?|png|jpe?g|svg|webp))["'`)]/g)) {
      refs.add('/_app/' + m[1]);
    }
    for (const m of text.matchAll(/["'`(](_app\/[A-Za-z0-9_.-]+\.(?:js|css|woff2?))["'`)]/g)) {
      refs.add('/' + m[1]);
    }
  }
  // CSS url(...)
  if (/\.css$/.test(p)) {
    for (const m of text.matchAll(/url\(["']?(\/[^"')]+)["']?\)/g)) refs.add(m[1]);
  }
  // campus-data file names used by fetch
  if (/\.js$/.test(p)) {
    for (const m of text.matchAll(/`([A-Za-z0-9_.-]+\.json)`/g)) refs.add('/campus-data/' + m[1]);
  }
  return [...refs];
}

add('/index.html');

let ok = 0, fail = 0;
while (queue.length) {
  const p = queue.shift();
  try {
    const res = await fetch(ORIGIN + p, { redirect: 'follow' });
    if (!res.ok) { console.error('FAIL', res.status, p); fail++; continue; }
    const buf = Buffer.from(await res.arrayBuffer());
    // don't save SPA fallback HTML for missing asset paths
    const ct = res.headers.get('content-type') || '';
    if (p.startsWith('/_app/') || p.startsWith('/assets/') || p.startsWith('/fonts/')) {
      if (ct.includes('text/html')) { console.error('SKIP (html fallback)', p); fail++; continue; }
    }
    await saveFile(p, buf);
    ok++;
    if (/\.(html|js|css)$/.test(p)) {
      const text = buf.toString('utf8');
      for (const r of extractRefs(p, text)) add(r);
    }
    if (p.startsWith('/campus-data/') && p.endsWith('.json')) {
      // nothing more to crawl
    }
  } catch (e) {
    console.error('ERR', p, e.message); fail++;
  }
}
console.log(`saved ${ok}, failed ${fail}, total refs ${seen.size}`);
