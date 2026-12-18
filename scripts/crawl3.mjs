import { readFileSync, writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';

const dir = new URL('../data/planetavto/', import.meta.url);
const curl = u => new Promise(r => execFile('curl', ['-s', '--max-time', '60', u], { maxBuffer: 64e6 }, (e, out) => r(e ? '' : out)));
const cats = JSON.parse(readFileSync(new URL('cats.json', dir), 'utf8'));
const list = [];
const walk = (arr, parent) => { for (const c of arr || []) { list.push({ ...c, parent_id: c.parent_id ?? parent }); walk(c.children, c.id); } };
walk(Array.isArray(cats) ? cats : Object.values(cats), null);
console.log('cats', list.length);
const byId = new Map(list.map(c => [String(c.id), c]));
const leafNames = [...new Set(list.filter(c => c.is_active !== false).map(c => c.name))];
const items = new Map();
const full = [];
const done = new Set();

async function ask(q) {
  for (let i = 0; i < 3; i++) {
    const t = await curl(`https://chelyabinsk.planetavto.ru/api/v1/autocomplete?q=${encodeURIComponent(q)}&size=100`);
    try { return Object.values(JSON.parse(t).products || {}); } catch {}
    await new Promise(r => setTimeout(r, 1500));
  }
  return [];
}

async function run(q) {
  if (done.has(q)) return; done.add(q);
  const res = await ask(q);
  let hit = 0;
  for (const p of res) {
    if (!/2108|(^|[^0-9])(2109|21099|2113|2114|2115)([^0-9]|$)|самар/i.test(p.name)) continue;
    hit++;
    if (!items.has(p.id)) items.set(p.id, p);
  }
  if (res.length >= 100 && hit >= 90) full.push(q);
}

const queries = leafNames.map(n => `2108 ${n}`);
for (let i = 0; i < queries.length; i += 4) await Promise.all(queries.slice(i, i + 4).map(run));
console.log('pass1', items.size, 'saturated', full.length);
const extra = [];
for (const q of full) for (const v of ['21083', '21082', '2108-09', '2108-099', 'передний', 'задний', 'левый', 'правый']) extra.push(`${q} ${v}`);
for (let i = 0; i < extra.length; i += 4) await Promise.all(extra.slice(i, i + 4).map(run));
console.log('pass2', items.size, 'still saturated', full.length);
writeFileSync(new URL('items.json', dir), JSON.stringify({ items: [...items.values()], full, cats: Object.fromEntries([...byId].map(([k, c]) => [k, { name: c.name, parent: c.parent_id ? String(c.parent_id) : null }])) }));
