import { readFileSync, writeFileSync } from 'node:fs';

const dir = new URL('../data/dinamika74/', import.meta.url);
const rd = f => JSON.parse(readFileSync(new URL(f, dir), 'utf8'));
const all = rd('all.json'), submap = rd('submap.json');
const fam = /(^|[^0-9])(2109|21099|2113|2114|2115)([^0-9]|$)|самар/i;

const rows = [];
for (const x of all.items) {
  const subs = submap[x.id] || [];
  const m = /2108/.test(x.name) ? 1 : fam.test(x.name) || subs.some(s => /2108/.test(s)) ? 2 : 0;
  if (!m) continue;
  const top = x.url.split('/')[4];
  const sub = subs.find(s => /2108/.test(s)) || subs[0];
  const stock = x.stock.replace(/\s*&mdash;[\s\S]*$/, '').trim();
  rows.push({ id: 'd' + x.id, name: x.name, url: x.url, pic: x.img, price: x.price, canBuy: /^В наличии/.test(stock), stock, m, top: all.names[`/catalog/${top}/`], sub: sub ? all.names[sub] : '' });
}
writeFileSync(new URL('rows.json', dir), JSON.stringify(rows));
console.log('dinamika rows', rows.length);
