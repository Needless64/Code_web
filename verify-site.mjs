import fs from 'node:fs/promises';
import path from 'node:path';
const ROOT = path.resolve('site');
async function walk(d, out = []) {
  for (const e of await fs.readdir(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) await walk(p, out); else out.push(p);
  }
  return out;
}
const files = await walk(ROOT);
const fileSet = new Set(files.map(f => '/' + path.relative(ROOT, f).replaceAll('\\', '/')));
const missing = new Map();
function check(ref, from) {
  let p = ref.split('#')[0].split('?')[0];
  if (p === '/') p = '/index.html';
  if (!p.startsWith('/')) return;
  if (!fileSet.has(p)) {
    if (!missing.has(p)) missing.set(p, from);
  }
}
for (const f of files.filter(f => /\.(html|css|js)$/.test(f))) {
  const text = await fs.readFile(f, 'utf8');
  const rel = '/' + path.relative(ROOT, f).replaceAll('\\', '/');
  // literal refs
  for (const m of text.matchAll(/["'`(](\/(?:_app|assets|fonts|campus-data)\/[^"'`)\s]+)["'`)]/g)) check(m[1], rel);
  if (rel === '/index.html') for (const m of text.matchAll(/(?:href|src|content)="(\/[^"#?]+)"/g)) check(m[1], rel);
  if (rel.endsWith('.css')) for (const m of text.matchAll(/url\(["']?(\/[^"')]+)["']?\)/g)) check(m[1], rel);
  if (rel.startsWith('/_app/') && rel.endsWith('.js')) {
    for (const m of text.matchAll(/["'`(]\.\/([A-Za-z0-9_.-]+\.(?:js|css|woff2?|png|jpe?g|svg|webp))["'`)]/g)) check('/_app/' + m[1], rel);
    for (const m of text.matchAll(/["'`(](_app\/[A-Za-z0-9_.-]+\.(?:js|css|woff2?))["'`)]/g)) check('/' + m[1], rel);
  }
}
console.log('files:', files.length);
console.log('missing literal refs:', missing.size);
for (const [p, from] of missing) console.log('  ', p, '<-', from);
console.log('fonts:', files.filter(f => f.includes(`${path.sep}fonts${path.sep}`)).length);
