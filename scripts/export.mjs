import { readFileSync, writeFileSync } from 'node:fs';
const p = f => new URL(f, import.meta.url);
const rd = f => JSON.parse(readFileSync(p(f), 'utf8'));
const rows = rd('../data/combined.json'), sm = rd('../data/spritemap.json'), cmp = rd('../data/cmp.json');
const items = rows.map(r => { const [s, i] = sm[r.id] || [-1, -1]; return [r.name, r.price, r.buy ? 1 : 0, r.url, r.g, r.c, r.m, s, i, r.shop]; });
writeFileSync(p('../src/catalog.json'), JSON.stringify({ items, cmp }));
console.log(`src/catalog.json: ${items.length} товаров, ${cmp.length} совпадений`);
