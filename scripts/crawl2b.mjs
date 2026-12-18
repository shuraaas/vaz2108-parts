import { readFileSync, writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
const BASE = 'https://xn----8sbbndaczvf9e5e.xn--p1ai';
const dir = new URL('../data/dinamika74/', import.meta.url);
const curl = u => new Promise(r => execFile('curl', ['-s', '--max-time', '60', u], { maxBuffer: 64e6 }, (e, out) => r(e ? '' : out)));
async function get(u) { for (let i = 0; i < 3; i++) { const t = await curl(u); if (t.length > 5000) return t; await new Promise(r => setTimeout(r, 1500)); } return ''; }
const data = JSON.parse(readFileSync(new URL('all.json', dir), 'utf8'));
const subs = Object.keys(data.names).filter(h => /^\/catalog\/[a-z_][a-z0-9_]*\/[a-z0-9_]+\/$/.test(h) && !/^\/catalog\/[^/]+\/\d+\/$/.test(h) && !h.includes('nevygruzhat'));
const map = {};
const ids = html => [...html.matchAll(/<div class="catalog_item item_wrap "\s*id="bx_\d+_(\d+)"/g)].map(m => m[1]);
async function crawl(s) {
  const first = await get(BASE + s);
  const pages = Math.max(1, ...[...first.matchAll(/PAGEN_1=(\d+)/g)].map(m => +m[1]));
  const all = ids(first);
  for (let q = 2; q <= pages; q++) all.push(...ids(await get(`${BASE}${s}?PAGEN_1=${q}`)));
  for (const id of all) (map[id] ??= []).push(s);
}
for (let i = 0; i < subs.length; i += 5) await Promise.all(subs.slice(i, i + 5).map(crawl));
writeFileSync(new URL('submap.json', dir), JSON.stringify(map));
console.log('subs', subs.length, 'mapped', Object.keys(map).length, 'of', data.items.length);
