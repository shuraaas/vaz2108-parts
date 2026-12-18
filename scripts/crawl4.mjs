import { writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';

const B = 'https://interkom-l.ru';
const dir = new URL('../data/interkom/', import.meta.url);
const curl = u => new Promise(r => execFile('curl', ['-s', '--max-time', '60', u], { maxBuffer: 64e6 }, (e, out) => r(e ? '' : out)));
async function get(u) { for (let i = 0; i < 3; i++) { const t = await curl(u); if (t.length > 5000) return t; await new Promise(r => setTimeout(r, 1500)); } return ''; }
const dec = s => s.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#039;/g, "'").replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();

const links = new Map();
for (const q of ['2108', '21083', '21082', '2108-09', '2108-099']) {
  const first = await get(`${B}/search/?q=${encodeURIComponent(q)}`);
  const pages = Math.max(1, ...[...first.matchAll(/PAGEN_1=(\d+)/g)].map(m => +m[1]));
  const parse = h => { for (const m of h.matchAll(/<a href="(\/catalog\/[^"?]+\.html)\?sphrase_id=\d+">([\s\S]*?)<\/a>\s*<p>([\s\S]*?)<\/p>/g)) if (!links.has(m[1])) links.set(m[1], { title: dec(m[2]), desc: dec(m[3]) }); };
  parse(first);
  for (let p = 2; p <= pages; p += 4) {
    const b = [];
    for (let k = p; k < p + 4 && k <= pages; k++) b.push(get(`${B}/search/?q=${encodeURIComponent(q)}&PAGEN_1=${k}`).then(parse));
    await Promise.all(b);
  }
  console.log(q, pages, links.size);
}

const items = [];
async function product([path, s]) {
  const h = await get(B + path);
  if (!h) return;
  const name = dec((h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || s.title);
  const pm = h.match(/class="item_current_price"[^>]*>\s*([\d\s]+)/);
  const price = pm ? +pm[1].replace(/\s/g, '') : 0;
  const stock = dec((h.match(/<div class="quantity">([\s\S]*?)<\/div>/) || [])[1] || '');
  const img = (h.match(/<meta property="og:image" content="([^"]+)"/) || [])[1] || '';
  const crumbs = [...h.matchAll(/<span itemprop="title">([^<]+)<\/span>/g)].map(m => dec(m[1])).slice(2);
  items.push({ path, name, price, stock, img: /no_photo|nophoto/.test(img) ? '' : img, crumbs, desc: s.desc });
}
const all = [...links];
for (let i = 0; i < all.length; i += 5) await Promise.all(all.slice(i, i + 5).map(product));
writeFileSync(new URL('items.json', dir), JSON.stringify(items));
console.log('items', items.length, 'with price', items.filter(x => x.price).length, 'with img', items.filter(x => x.img).length);
