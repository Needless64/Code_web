import fs from 'node:fs/promises';
import path from 'node:path';
const ORIGIN = 'https://elannvision.org';
const OUT = path.resolve('site');
const cast = JSON.parse(await fs.readFile('cast-meta.json', 'utf8'));
const cards = ['amar-krishna','ansika-savireddy','anushka-gupta','charan-rongali','dhruv-goyal','g-srihaas','gouresh-dusa','k-akhil','karthika-boddupally','krati-mandovra','p-sai-manogna','pavan-dev','prashant-kumar','preetham','sai-midhun','sai-tejeswar','shresth-kumar'];
const teams = ['overall','competitions','creatives','events','finance-logistics','public-relations','production-pronites','sponsorship','web','hospitality-transport','infra-security'];
const urls = [];
// cast layers
for (const [id, meta] of Object.entries(cast)) {
  urls.push(`/assets/cast/layers/${id}/silhouette.webp`);
  for (const l of meta.layers) for (const size of [1024, 2048]) urls.push(`/assets/cast/layers/${id}/${l}-${size}.webp`);
}
// ground
for (const g of ['plaza','path','medallion']) for (const m of ['albedo','normal','orm']) for (const suf of ['','_1k']) urls.push(`/assets/ground/${g}_${m}${suf}.webp`);
// loader
for (const l of ['tl','top','tr','bl','br']) urls.push(`/assets/loader/${l}.webp`);
// contact heads + banners
for (const c of cards) for (const s of [360, 640]) urls.push(`/assets/contact/heads/${c}-${s}.webp`);
for (const s of [360, 640]) urls.push(`/assets/contact/heads/back-${s}.webp`);
for (const id of teams) for (const v of ['gold','red']) urls.push(`/assets/contact/banners/${id}-${v}.webp`);

let ok = 0, missing = 0;
for (const u of urls) {
  const dest = path.join(OUT, u.slice(1));
  try { await fs.access(dest); continue; } catch {}
  const res = await fetch(ORIGIN + u);
  const ct = res.headers.get('content-type') || '';
  if (!res.ok || ct.includes('text/html')) { console.log('MISSING', res.status, ct, u); missing++; continue; }
  const buf = Buffer.from(await res.arrayBuffer());
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.writeFile(dest, buf);
  ok++;
}
console.log(`extra: saved ${ok}, missing ${missing}, tried ${urls.length}`);
