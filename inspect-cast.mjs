import fs from 'node:fs';
const t = fs.readFileSync('site/_app/StageScene-BpUPYWQP.js', 'utf8');
const i = t.indexOf('iy={');
let depth = 0, j = t.indexOf('{', i), k = j, inStr = null, esc = false;
while (k < t.length) {
  const c = t[k];
  if (inStr) {
    if (esc) esc = false;
    else if (c === '\\') esc = true;
    else if (c === inStr) inStr = null;
  } else if (c === '"' || c === "'" || c === '`') inStr = c;
  else if (c === '{') depth++;
  else if (c === '}') { depth--; if (depth === 0) break; }
  k++;
}
const src = t.slice(j, k + 1);
const obj = Function('return (' + src + ')')();
for (const [id, meta] of Object.entries(obj)) {
  console.log(id, '| kind:', meta.kind, '| layers:', (meta.layers || []).map(l => l.name).join(','));
}
fs.writeFileSync('cast-meta.json', JSON.stringify(Object.fromEntries(Object.entries(obj).map(([id, m]) => [id, { kind: m.kind, layers: (m.layers || []).map(l => l.name) }])), null, 2));
