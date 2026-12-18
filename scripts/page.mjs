import { readFileSync, writeFileSync } from 'node:fs';
const p = f => new URL(f, import.meta.url);
const rd = f => JSON.parse(readFileSync(p(f), 'utf8'));
const rows = rd('../data/combined.json'), sm = rd('../data/spritemap.json'), cmp = rd('../data/cmp.json');
const D = rows.map(r => { const [s, i] = sm[r.id] || [-1, -1]; return [r.name, r.price, r.buy ? 1 : 0, r.url, r.g, r.c, r.m, s, i, r.shop]; });
const json = x => JSON.stringify(x).replace(/</g, '\\u003c');
const html = readFileSync(p('../src/template.html'), 'utf8').replace('%%DATA%%', () => json(D)).replace('%%CMP%%', () => json(cmp));
writeFileSync(p('../site/index.html'), html);
console.log(`site/index.html: ${D.length} товаров, ${cmp.length} совпадений`);
