import fs from 'node:fs/promises';
import path from 'node:path';
const ORIGIN = 'https://elannvision.org';
const OUT = path.resolve('site');
const urls = [
  '/draco/draco_decoder.js', '/draco/draco_decoder.wasm', '/draco/draco_wasm_wrapper.js',
  '/hdri/circus_arena_512.hdr',
  '/models/midway.glb', '/models/pronite-stage.glb', '/models/carousel.glb', '/models/props.glb',
  '/models/plaza-inlays.glb', '/models/audience.glb', '/models/campus-fest.glb',
  '/models/ornate_mirror.glb', '/models/rockingchair.glb',
];
let ok = 0, miss = 0;
for (const u of urls) {
  const dest = path.join(OUT, u.slice(1));
  const res = await fetch(ORIGIN + u);
  const ct = res.headers.get('content-type') || '';
  if (!res.ok || ct.includes('text/html')) { console.log('MISSING', res.status, ct, u); miss++; continue; }
  const buf = Buffer.from(await res.arrayBuffer());
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.writeFile(dest, buf);
  console.log('ok', u, buf.length, ct);
  ok++;
}
console.log(`saved ${ok}, missing ${miss}`);
