import { readFileSync, writeFileSync } from 'node:fs';
const rd = p => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const d = rd('../data/combined.json');
const s3 = rd('../data/planetavto/items.json').items;
const lat = { 'а': 'a', 'в': 'b', 'е': 'e', 'к': 'k', 'м': 'm', 'н': 'h', 'о': 'o', 'р': 'p', 'с': 'c', 'т': 't', 'х': 'x', 'у': 'y' };
const norm = s => s.toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9.,/]+/g, ' ').trim();
const hom = s => s.toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]+/g, '').replace(/[авекмнорстху]/g, c => lat[c]);
const brands = new Set(s3.map(x => x.brand).filter(b => b && b.length > 1));
['Балаково', 'БРТ', 'СААЗ', 'Никон', 'DEMFI', 'SS20', 'ЭКРИС', 'СЭМЗ', 'ДСК', 'CORTECO', 'Резинотехника', 'Cargen', 'Zommer', 'CS20', 'Pekar', 'ДААЗ', 'Автовазагрегат', 'ВИС', 'АвтоВАЗ', 'Fenox', 'Kraft', 'Luzar', 'Gates', 'Elring', 'Rosteco', 'Bosch', 'Пекар', 'Солекс', 'ОСВАР', 'КЗАТЭ', 'Лузар', 'Lecar', 'СЭВИ', 'Трек', 'Грандриал', 'Гранд Риал', 'Автоприбор', 'Автоарматура', 'Автоэлектроника', 'Мотордеталь', 'ВолгаАвтоПром', 'Allied Nippon', 'Avtostandart', 'Lax', 'Лакс', 'Авар', 'Hola', 'Metaco', 'Belmag', 'Finwhale', 'Tsn', 'Маяк', 'Weber', 'Пенза', 'Кедр', 'Утес'].forEach(b => brands.add(b));
const ALIAS = { pekap: 'pekar', лyзap: 'luzar', lukc: 'lax', лakc: 'lax', lada: 'abtoba3', abtoba3: 'abtoba3', тoльяtth: 'abtoba3', гpahдpиaл: 'гpahдpиaл', cэbиэkctpиm: 'cэbи', cэbиэkcпept: 'cэbи', tpekчemпиoh: 'tpek', балаково: 'бpt' };
const BR = [...brands].map(b => hom(b)).filter(h => h.length >= 2).sort((a, b) => b.length - a.length);
const al = h => ALIAS[h] || h;
function brandOf(name, given) {
  if (given) { for (const m of name.matchAll(/["«]([^"»]+)["»]/g)) { const t = hom(m[1]); for (const h of BR) if (t === h || t.startsWith(h) && h.length >= 3) return al(h); } return al(hom(given)); }
  for (const m of name.matchAll(/["«]([^"»]+)["»]/g)) { const t = hom(m[1]); for (const h of BR) if (t === h || t.startsWith(h) && h.length >= 3) return al(h); }
  const w = norm(name).split(' ').map(hom).filter(Boolean);
  const toks = new Set(w);
  for (let i = 0; i < w.length - 1; i++) toks.add(w[i] + w[i + 1]);
  for (const h of BR) if (h.length >= 3 && toks.has(h)) return al(h);
  return '';
}
const STOP = new Set(['для', 'а/м', 'а', 'м', 'ваз', 'lada', 'на', 'с', 'в', 'и', 'шт', 'к', 'кт', 'к-т', 'комплект', 'компл']);
const TAGS = [[/(^| )передн/, 'перед'], [/(^| )задн/, 'зад'], [/(^| )лев/, 'лев'], [/(^| )прав/, 'прав'], [/(^| )верхн/, 'верх'], [/(^| )нижн/, 'низ'], [/(^| )внутр/, 'внутр'], [/(^| )наружн/, 'наруж'], [/(^| )мал(ый|ая|ое)/, 'мал'], [/(^| )больш/, 'бол'], [/16 ?кл/, '16кл'], [/(^| )8 ?кл/, '8кл'], [/(^| )н\/о|нов(ого|ый) образ/, 'но'], [/(^| )с\/о|стар(ого|ый) образ/, 'со'], [/усил/, 'усил'], [/инж/, 'инж'], [/карб/, 'карб'], [/спорт/, 'спорт'], [/антиблик/, 'антиблик'], [/без кол/, 'безкол'], [/минус|\(-\)/, 'минус'], [/плюс|\(\+\)| \+ /, 'плюс'], [/(^| )пар[аы]|2 ?шт|к-т=2/, 'пара'], [/4 ?шт/, '4шт'], [/5 ?пер|5-?й пер|5 перед/, '5пер'], [/3-4/, '34'], [/1-2 /, '12'], [/двер/, 'двер'], [/багажн/, 'багаж'], [/капот/, 'капот'], [/в сборе|с подш/, 'сборе'], [/без компл/, 'безкомпл'], [/с пальц|с кольц/, 'скольц'], [/с крепеж/, 'скреп'], [/с датчик|под датчик/, 'сдатч'], [/без датчик/, 'бездатч'], [/полиуретан/, 'пу'], [/омывател/, 'омыв'], [/(^| )свет/, 'свет'], [/поворот/, 'повор']];
function sig(name) {
  const n = norm(name);
  const w = n.replace(/[.,/]/g, ' ').split(' ').filter(t => !STOP.has(t) && !/^\d/.test(t) && t.length > 1);
  const tags = TAGS.filter(([r]) => r.test(n)).map(t => t[1]).sort().join(',');
  const codes = [...n.matchAll(/(?:^|[^0-9])((?:21|11)\d{2,3})(?![0-9])/g)].map(m => m[1]);
  const model = codes[0] === '21080' ? '2108' : codes[0] || '';
  const specs = [...n.matchAll(/(\d{2,3})[.,](\d)(?![0-9])/g)].map(m => m[1] + '.' + m[2]).sort().join(',');
  return { type: w.slice(0, 2).join(' '), tags, model, specs, words: w };
}
const s3b = new Map(s3.map(x => [x.name, x.brand]));
const rows = d.map((x, i) => ({ i, ...sig(x.name), b: brandOf(x.name, x.shop === 2 ? s3b.get(x.name) : x.shop === 5 ? 'CS20' : '') }));
const G = {};
for (const r of rows) if (r.type && r.b && r.model) (G[[r.type, r.tags, r.b, r.model, r.specs].join('|')] ??= []).push(r.i);
const groups = Object.values(G).filter(a => new Set(a.map(i => d[i].shop)).size >= 2);
const GEN = new Set(['оригинал', 'конвейерный', 'конвейерная', 'конвейерн', 'комплект', 'шт', 'пара', 'сборе', 'упак', 'эксперт', 'стандарт', 'проф', 'профи', 'новый', 'образца', 'ст', 'кл', 'хром']);
const desc = r => new Set(r.words.filter(w => !GEN.has(w) && !hom(w).includes(r.b) && !(r.b.includes(hom(w)) && hom(w).length > 2)));
const jac = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n || 1); };
const out = [];
for (const a of groups) {
  const items = a.filter(i => d[i].price > 0).sort((x, y) => d[x].price - d[y].price);
  const used = new Set();
  for (const i of items) {
    if (used.has(i)) continue;
    const di = desc(rows[i]);
    const cl = [i]; used.add(i);
    for (const j of items) if (!used.has(j) && !cl.some(k => d[k].shop === d[j].shop) && jac(di, desc(rows[j])) >= 0.34) { cl.push(j); used.add(j); }
    if (cl.length >= 2) out.push(cl);
  }
}
const MODEL = /^(19|21|11|20)\d{2,3}$/;
function arts(name) {
  const res = new Set();
  const n = name.replace(/&#\d+;/g, ' ');
  for (const m of n.matchAll(/(?<![0-9A-Za-z])(2\d{3})0?-(\d{7})(?:-\d{2})?(?![0-9])/g)) res.add('oem:' + m[1] + m[2]);
  for (const m of n.matchAll(/(?<![0-9A-Za-zА-Яа-яЁё])([A-Za-z]{1,6}[- .]?\d{3,}[A-Za-z0-9-]*|\d{3,}[A-Za-z]{1,4}\d*)(?![0-9A-Za-zА-Яа-яЁё])/g)) {
    const t = m[1].toUpperCase().replace(/[- .]/g, '');
    if (t.length < 5 || MODEL.test(t) || /^M\d/.test(t) || /^\d+(MM|ML|L|W|V|KG|G|SH)$/.test(t)) continue;
    res.add('art:' + t);
  }
  return [...res];
}
const KIT = /\+ ?ролик|ролик ?\+|комплект грм/i;
const parent = d.map((_, i) => i);
const shopsOf = d.map(x => new Set([x.shop]));
const find = i => (parent[i] === i ? i : (parent[i] = find(parent[i])));
const join = (a, b) => {
  a = find(a); b = find(b);
  if (a === b) return;
  for (const s of shopsOf[b]) if (shopsOf[a].has(s)) return;
  parent[b] = a;
  for (const s of shopsOf[b]) shopsOf[a].add(s);
};
for (const cl of out) for (const i of cl.slice(1)) join(cl[0], i);
const byArt = new Map();
d.forEach((x, i) => { if (x.price > 0) for (const k of arts(x.name)) (byArt.get(k) ?? byArt.set(k, []).get(k)).push(i); });
for (const list of byArt.values()) {
  if (new Set(list.map(i => d[i].shop)).size < 2) continue;
  list.sort((x, y) => d[x].price - d[y].price);
  for (const j of list.slice(1)) if (KIT.test(d[list[0]].name) === KIT.test(d[j].name)) join(list[0], j);
}
const comp = new Map();
d.forEach((_, i) => { const r = find(i); (comp.get(r) ?? comp.set(r, []).get(r)).push(i); });
const before = out.length;
out.length = 0;
for (const cl of comp.values()) if (cl.length >= 2) out.push(cl.sort((x, y) => d[x].price - d[y].price));
console.log('article matches added', out.length - before);
console.log('groups', out.length, 'items in brand+model', rows.filter(r => r.b && r.model).length);
writeFileSync(new URL('../data/cmp.json', import.meta.url), JSON.stringify(out));
