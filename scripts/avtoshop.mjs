import { writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';

const API = 'https://avtoshop74.ru/wp-json/wc/store/v1/products?category=72&per_page=100&page=';
const curl = u => new Promise(r => execFile('curl', ['-s', '--max-time', '60', u], { maxBuffer: 64e6 }, (e, out) => r(e ? '' : out)));
const fam = /(^|[^0-9])(2109|21099|2113|2114|2115)([^0-9]|$)|самар/i;
const dec = s => s.replace(/&#8212;/g, '—').replace(/&amp;/g, '&').replace(/&#8211;/g, '–').replace(/&quot;/g, '"');

async function page(n) {
  for (let i = 0; i < 3; i++) {
    try { const j = JSON.parse(await curl(API + n)); if (Array.isArray(j)) return j; } catch {}
    await new Promise(r => setTimeout(r, 1500));
  }
  throw new Error('avtoshop page ' + n);
}

const raw = [];
for (let n = 1; n < 50; n++) {
  const p = await page(n);
  raw.push(...p);
  if (p.length < 100) break;
}
const items = raw.map(x => {
  const cats = x.categories.map(c => dec(c.name));
  const m = /2108/.test(x.name) ? 1 : fam.test(x.name) || cats.some(c => /2108/.test(c)) ? 2 : 0;
  return { id: x.id, name: x.name, url: x.permalink, price: +x.prices.price / 10 ** x.prices.currency_minor_unit, stock: x.is_in_stock, img: x.images[0]?.thumbnail || '', cats, m };
}).filter(x => x.m);
writeFileSync(new URL('../data/avtoshop74/items.json', import.meta.url), JSON.stringify(items));
console.log('avtoshop raw', raw.length, 'items', items.length);
