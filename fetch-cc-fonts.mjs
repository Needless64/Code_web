// Download the latin woff2 files for the Code Club fonts into site/fonts/cc.
import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('site/fonts/cc');
const css = fs.readFileSync(path.join(dir, 'fonts.css'), 'utf8');
const blocks = css.split('/*').map((b) => '/*' + b).filter((b) => b.includes('@font-face'));
const out = [];
let i = 0;
for (const b of blocks) {
  if (!/\/\*\s*latin\s*\*\//.test(b)) continue;
  const family = (b.match(/font-family:\s*'([^']+)'/) || [])[1];
  const weight = (b.match(/font-weight:\s*(\d+)/) || [])[1];
  const url = (b.match(/url\((https:[^)]+\.woff2)\)/) || [])[1];
  if (!family || !weight || !url) continue;
  i++;
  const fname = family.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + weight + '.woff2';
  const res = await fetch(url);
  if (!res.ok) { console.error('fail', url, res.status); continue; }
  fs.writeFileSync(path.join(dir, fname), Buffer.from(await res.arrayBuffer()));
  const range = (b.match(/unicode-range:\s*([^;]+);/) || [])[1] || '';
  out.push(`@font-face{font-family:"${family}";font-style:normal;font-display:swap;font-weight:${weight};src:url("/fonts/cc/${fname}") format("woff2");unicode-range:${range};}`);
}
fs.writeFileSync(path.join(dir, 'cc-fonts.css'), out.join('\n') + '\n');
console.log('wrote', out.length, 'faces');
