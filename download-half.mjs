import fs from 'node:fs/promises';
import path from 'node:path';
const ORIGIN = 'https://elannvision.org';
const ROOT = path.resolve('site');
async function walk(d, out = []) {
  for (const e of await fs.readdir(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) await walk(p, out); else out.push(p);
  }
  return out;
}
const files = (await walk(path.join(ROOT, 'assets'))).filter(f => f.endsWith('.webp'));
const urls = files.map(f => '/' + path.relative(ROOT, f).replaceAll('\\', '/').replace(/\.webp$/, '-half.webp'));
let ok = 0, miss = 0;
for (const u of urls) {
  const dest = path.join(ROOT, u.slice(1));
  try { await fs.access(dest); continue; } catch {}
  const res = await fetch(ORIGIN + u);
  const ct = res.headers.get('content-type') || '';
  if (!res.ok || ct.includes('text/html')) { miss++; continue; }
  const buf = Buffer.from(await res.arrayBuffer());
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.writeFile(dest, buf);
  ok++;
}
console.log(`half variants: saved ${ok}, not on origin ${miss}, tried ${urls.length}`);
