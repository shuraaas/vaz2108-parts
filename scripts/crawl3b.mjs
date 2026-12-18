import { readFileSync, writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
const f = new URL('../data/planetavto/items.json', import.meta.url);
const d = JSON.parse(readFileSync(f, 'utf8'));
const items = new Map(d.items.map(x => [x.id, x]));
const curl = u => new Promise(r => execFile('curl', ['-s', '--max-time', '60', u], { maxBuffer: 64e6 }, (e, out) => r(e ? '' : out)));
const freq = {};
for (const x of d.items) { const w = x.name.split(/[\s(/"]+/).filter(Boolean); const k = w[0].toLowerCase(); freq[k] = (freq[k] || 0) + 1; const k2 = (w[0] + ' ' + (w[1] || '')).toLowerCase(); freq[k2] = (freq[k2] || 0) + 1; }
const words = Object.entries(freq).filter(([k, n]) => n >= 3 && !/^\d/.test(k)).sort((a, b) => b[1] - a[1]).map(e => e[0]);
const qs = [];
for (const w of words) { qs.push(`ваз 2108 ${w}`); if (freq[w] >= 40) for (const v of ['21083', '2108-09', 'передний', 'задний', 'комплект']) qs.push(`ваз 2108 ${w} ${v}`); }
let sat = 0;
async function run(q) {
  let res = [];
  for (let i = 0; i < 3; i++) { try { res = Object.values(JSON.parse(await curl(`https://chelyabinsk.planetavto.ru/api/v1/autocomplete?q=${encodeURIComponent(q)}&size=100`)).products || {}); break; } catch { await new Promise(r => setTimeout(r, 1500)); } }
  let hit = 0;
  for (const p of res) if (/2108|(^|[^0-9])(2109|21099|2113|2114|2115)([^0-9]|$)|самар/i.test(p.name)) { hit++; if (!items.has(p.id)) items.set(p.id, p); }
  if (res.length >= 100 && hit >= 90) sat++;
}
console.log('queries', qs.length, 'before', items.size);
for (let i = 0; i < qs.length; i += 4) await Promise.all(qs.slice(i, i + 4).map(run));
d.items = [...items.values()];
writeFileSync(f, JSON.stringify(d));
console.log('after', items.size, 'saturated', sat);
