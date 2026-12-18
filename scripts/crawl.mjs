import { writeFileSync } from 'node:fs';

const BASE = 'https://chelyab.baza-vaza.ru';
const SECTIONS = ['tyagovo-stsepnye-ustroystva-tsu','vaz-g-a-z-literatura','vaz-zapchasti','disk-kolesa','akkumulyatornye-batarei','vaz-kuzovnye-detali-okrashennye','bampery-okrashennye','inomarki-raskhodniki','instrument','aksessuary','avtomasla','avtoshiny','litye-diski','avtokhimiya','avtokosmetika','g-a-z-zapchasti'];
const dec = new TextDecoder('windows-1251');
const items = new Map();

async function get(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url);
      if (r.ok) return dec.decode(await r.arrayBuffer());
    } catch {}
    await new Promise(r => setTimeout(r, 1000));
  }
  return '';
}

function parse(html, section) {
  const re = /'PRODUCT':\{'ID':'(\d+)','NAME':'((?:[^'\\]|\\.)*)','DETAIL_PAGE_URL':'([^']+)'[\s\S]*?'CAN_BUY':(true|false)[\s\S]*?'PRICE':'([\d.]+)'/g;
  let m, ids = [];
  while ((m = re.exec(html))) {
    ids.push(m[1]);
    if (!items.has(m[1])) items.set(m[1], { id: m[1], name: m[2].replace(/\\'/g, "'").replace(/ в Челябинске$/, ''), url: BASE + m[3], canBuy: m[4] === 'true', price: +m[5], section });
  }
  return ids;
}

for (const s of SECTIONS) {
  const first = await get(`${BASE}/catalog/${s}/`);
  const pages = Math.max(1, ...[...first.matchAll(/PAGEN_1=(\d+)/g)].map(m => +m[1]));
  parse(first, s);
  for (let p = 2; p <= pages; p += 6) {
    const batch = [];
    for (let q = p; q < p + 6 && q <= pages; q++) batch.push(get(`${BASE}/catalog/${s}/?PAGEN_1=${q}`).then(h => parse(h, s)));
    await Promise.all(batch);
  }
  console.log(s, 'pages', pages, 'total items', items.size);
}
writeFileSync(new URL('../data/baza-vaza/all.json', import.meta.url), JSON.stringify([...items.values()], null, 1));
