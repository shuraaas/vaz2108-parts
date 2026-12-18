import { readFileSync, writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
const curl = u => new Promise(r => execFile('curl', ['-s', '--max-time', '60', u], { maxBuffer: 64e6 }, (e, out) => r(e ? '' : out)));

const BASE = 'https://xn----8sbbndaczvf9e5e.xn--p1ai';
const dir = new URL('../data/dinamika74/', import.meta.url);
const menu = readFileSync(new URL('c.html', dir), 'utf8');
const names = {};
for (const m of menu.matchAll(/<a href="(\/catalog\/[a-z0-9_]+\/(?:[a-z0-9_]+\/)?)"\s*>([^<]+)</g)) names[m[1]] ??= m[2].replace(/&nbsp;.*$/, '').trim();
const tops = [...new Set(Object.keys(names).filter(h => /^\/catalog\/[a-z_][a-z0-9_]*\/$/.test(h) && !h.includes('nevygruzhat')))];
const items = new Map();
const unesc = s => s.replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#039;/g, "'").replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

async function get(url) {
  for (let i = 0; i < 3; i++) {
    const t = await curl(url); if (t.length > 5000) return t;
    await new Promise(r => setTimeout(r, 1500));
  }
  return '';
}

function parse(html) {
  const parts = html.split('<div class="catalog_item item_wrap ').slice(1);
  for (const p of parts) {
    const id = (p.match(/^"\s*id="bx_\d+_(\d+)"/) || [])[1];
    const url = (p.match(/class="item-title">\s*<a href="([^"]+)"/) || [])[1];
    const name = (p.match(/class="item-title">\s*<a href="[^"]+"><span>([^<]+)/) || [])[1];
    if (!id || !url || !name || items.has(id)) continue;
    const img = (p.match(/class="thumb"[\s\S]*?<img src="([^"]+)"/) || [])[1];
    const stock = (p.match(/<span class="value">([^<]+)/) || [])[1];
    const price = (p.match(/class="price_value">([^<]+)/) || [])[1];
    items.set(id, { id, name: unesc(name).trim(), url: BASE + url, img: img && !img.includes('noimage') ? BASE + img : null, stock: stock ? unesc(stock).trim() : '', price: price ? +price.replace(/&nbsp;|\s/g, '') : 0 });
  }
}

const seen = new Set(), queue = [...tops];
async function crawl(cat) {
  const first = await get(BASE + cat);
  const before = items.size;
  parse(first);
  const has = first.includes('<div class="catalog_item item_wrap ');
  if (!has) {
    for (const m of first.matchAll(/href="(\/catalog\/[a-z0-9_]+\/[a-z0-9_]*[a-z_][a-z0-9_]*\/(?:[a-z0-9_]*[a-z_][a-z0-9_]*\/)?)"[^>]*>\s*(?:<span>)?([^<]*)/g)) {
      if (m[1].startsWith(cat) && m[1] !== cat && !seen.has(m[1])) { seen.add(m[1]); names[m[1]] ??= m[2].replace(/&nbsp;.*$/, '').trim(); queue.push(m[1]); }
    }
    return;
  }
  const pages = Math.max(1, ...[...first.matchAll(/PAGEN_1=(\d+)/g)].map(m => +m[1]));
  for (let p = 2; p <= pages; p += 4) {
    const b = [];
    for (let q = p; q < p + 4 && q <= pages; q++) b.push(get(`${BASE}${cat}?PAGEN_1=${q}`).then(parse));
    await Promise.all(b);
  }
  console.log(cat, names[cat], pages, items.size - before);
}
tops.forEach(t => seen.add(t));
while (queue.length) await Promise.all(queue.splice(0, 4).map(crawl));
console.log('total', items.size);
writeFileSync(new URL('all.json', dir), JSON.stringify({ names, items: [...items.values()] }));
