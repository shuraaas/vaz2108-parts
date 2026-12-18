import { readFileSync, writeFileSync } from 'node:fs';

const BASE = 'https://chelyab.baza-vaza.ru';
const dir = new URL('../data/baza-vaza/', import.meta.url);
const dec = new TextDecoder('windows-1251');
const all = JSON.parse(readFileSync(new URL('all.json', dir)));
const fam = /(^|[^0-9])(2109|21099|2113|2114|2115)([^0-9]|$)|самар/i;
const rows = all.map(x => ({ ...x, cat: x.url.split('/')[4], m: /2108/.test(x.name) ? 1 : fam.test(x.name) ? 2 : 0 })).filter(x => x.m);
const want = new Map(rows.map(x => [x.id, x]));
const cats = [...new Set(rows.map(x => x.cat))];

async function get(url) {
  for (let i = 0; i < 3; i++) {
    try { const r = await fetch(url); if (r.ok) return dec.decode(await r.arrayBuffer()); } catch {}
    await new Promise(r => setTimeout(r, 1000));
  }
  return '';
}

const catInfo = {};
function pics(html) {
  for (const m of html.matchAll(/'PRODUCT':\{'ID':'(\d+)'[\s\S]*?'PICT':\{'ID':'\d+','SRC':'([^']+)'/g)) {
    const r = want.get(m[1]);
    if (r && !r.pic) r.pic = BASE + m[2];
  }
}

async function doCat(c) {
  const html = await get(`${BASE}/catalog/${c}/`);
  const crumbs = [...html.matchAll(/itemprop="name">([^<]+)/g)].map(m => m[1].replace(/ в Челябинске$/, '').trim()).slice(2);
  const h1 = (html.match(/<h1 id="pagetitle">([^<]+)/) || [])[1]?.replace(/ в Челябинске$/, '').trim();
  catInfo[c] = { crumbs, h1 };
  pics(html);
  const pages = Math.max(1, ...[...html.matchAll(/PAGEN_1=(\d+)/g)].map(m => +m[1]));
  for (let p = 2; p <= pages; p++) pics(await get(`${BASE}/catalog/${c}/?PAGEN_1=${p}`));
}

for (let i = 0; i < cats.length; i += 8) await Promise.all(cats.slice(i, i + 8).map(doCat));
for (const r of rows) Object.assign(r, { catName: catInfo[r.cat]?.h1 || r.cat, crumbs: catInfo[r.cat]?.crumbs || [] });
writeFileSync(new URL('rows.json', dir), JSON.stringify(rows));
console.log('cats', cats.length, 'rows', rows.length, 'with pic', rows.filter(r => r.pic).length);
