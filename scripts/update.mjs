import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const path = f => new URL(f, root);
const read = f => readFileSync(path(f), 'utf8');
const json = f => JSON.parse(read(f));
const today = process.env.UPDATE_DATE || new Date().toISOString().slice(0, 10);
const only = process.argv.slice(2).map(Number);

const SHOPS = [
  { name: 'База Ваза', steps: ['crawl.mjs', 'cats.mjs'], files: ['data/baza-vaza/all.json', 'data/baza-vaza/rows.json'], count: () => json('data/baza-vaza/rows.json').length },
  { name: 'Динамика 74', steps: ['crawl2.mjs', 'crawl2b.mjs', 'dinamika-rows.mjs'], files: ['data/dinamika74/all.json', 'data/dinamika74/submap.json', 'data/dinamika74/rows.json'], count: () => json('data/dinamika74/rows.json').length },
  { name: 'Планета Авто', steps: ['crawl3.mjs', 'crawl3b.mjs'], files: ['data/planetavto/items.json'], count: () => json('data/planetavto/items.json').items.length },
  { name: 'Интерком-Л', steps: ['crawl4.mjs'], files: ['data/interkom/items.json'], count: () => json('data/interkom/items.json').filter(x => x.price).length },
  { name: 'Автошоп 74', steps: ['avtoshop.mjs'], files: ['data/avtoshop74/items.json'], count: () => json('data/avtoshop74/items.json').length },
  { name: 'CS20', steps: ['crawl6.mjs'], files: ['data/cs20/items.json'], count: () => json('data/cs20/items.json').length },
];

const run = script => execFileSync(process.execPath, [fileURLToPath(new URL(script, import.meta.url))], { stdio: 'inherit', timeout: 3 * 3600e3 });

const meta = existsSync(path('data/meta.json')) ? json('data/meta.json') : { updated: '2026-12-17', shops: SHOPS.map(s => ({ name: s.name, updated: '2026-12-17' })) };
const oldCombined = json('data/combined.json');
let failed = 0;

for (const [i, shop] of SHOPS.entries()) {
  if (only.length && !only.includes(i)) continue;
  const backup = shop.files.map(f => [f, read(f)]);
  const before = shop.count();
  let after = 0, error = '';
  try {
    for (const s of shop.steps) run(s);
    after = shop.count();
    if (after < before * 0.8) error = `товаров стало ${after} вместо ${before}`;
  } catch (e) {
    error = String(e.message || e).split('\n')[0];
  }
  if (error) {
    for (const [f, text] of backup) writeFileSync(path(f), text);
    failed++;
    console.log(`::warning::${shop.name}: ${error}, данные не изменены`);
    meta.shops[i] = { ...meta.shops[i], name: shop.name, error, checked: today };
  } else {
    console.log(`${shop.name}: ${before} → ${after}`);
    meta.shops[i] = { name: shop.name, updated: today, count: after };
  }
}

run('build.mjs');
run('match2.mjs');

const fresh = json('data/combined.json');
const history = existsSync(path('data/history.json')) ? json('data/history.json') : {};
const oldById = new Map(oldCombined.map(x => [x.id, x]));
let changed = 0, added = 0;
for (const x of fresh) {
  const h = history[x.id];
  const prev = oldById.get(x.id);
  if (!h) {
    history[x.id] = prev ? [[meta.updated, prev.price], ...(prev.price !== x.price ? [[today, x.price]] : [])] : [[today, x.price]];
    if (!prev) added++;
    else if (prev.price !== x.price) changed++;
  } else if (h[h.length - 1][1] !== x.price) {
    h.push([today, x.price]);
    changed++;
  }
}
const ids = new Set(fresh.map(x => x.id));
const gone = oldCombined.filter(x => !ids.has(x.id)).length;

meta.updated = today;
writeFileSync(path('data/history.json'), JSON.stringify(history));
writeFileSync(path('data/meta.json'), JSON.stringify(meta, null, 1));
console.log(`Итог: ${fresh.length} товаров, цена изменилась у ${changed}, новых ${added}, пропало ${gone}, магазинов с ошибкой ${failed}`);
if (failed === SHOPS.length) process.exit(1);
