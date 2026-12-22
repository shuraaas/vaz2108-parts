import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const p = f => new URL(f, import.meta.url);
const rd = (f, def) => existsSync(p(f)) ? JSON.parse(readFileSync(p(f), 'utf8')) : def;
const rows = rd('../data/combined.json'), sm = rd('../data/spritemap.json'), cmp = rd('../data/cmp.json');
const history = rd('../data/history.json', {});
const meta = rd('../data/meta.json', { updated: '2026-12-17', shops: [] });
const hist = {};
const items = rows.map((r, i) => {
  const [s, c] = sm[r.id] || [-1, -1];
  const h = history[r.id] || [];
  if (h.length > 1) hist[i] = h;
  const prev = h.length > 1 ? h[h.length - 2][1] : 0;
  return [r.name, r.price, r.buy ? 1 : 0, r.url, r.g, r.c, r.m, s, c, r.shop, prev, r.id];
});
const sprites = createHash('sha1').update(JSON.stringify(sm)).digest('hex').slice(0, 8);
writeFileSync(p('../src/catalog.json'), JSON.stringify({ items, cmp, meta: { ...meta, sprites }, hist }));
console.log(`src/catalog.json: ${items.length} товаров, ${cmp.length} совпадений, с историей цены ${Object.keys(hist).length}`);
