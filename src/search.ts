export const normalize = (s: string) =>
  s.toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]+/g, ' ').trim();

const EN = "qwertyuiop[]asdfghjkl;'zxcvbnm,.`";
const RU = 'йцукенгшщзхъфывапролджэячсмитьбюё';
const EN_RU = new Map([...EN].map((c, i) => [c, RU[i]]));
const RU_EN = new Map([...RU].map((c, i) => [c, EN[i]]));

export const toRu = (s: string) => [...s.toLowerCase()].map(c => EN_RU.get(c) ?? c).join('');
export const toEn = (s: string) => [...s.toLowerCase()].map(c => RU_EN.get(c) ?? c).join('');

const ENDINGS = ['иями', 'ями', 'ами', 'ого', 'его', 'ому', 'ему', 'ыми', 'ими', 'ых', 'их', 'ой', 'ей', 'ий', 'ый', 'ая', 'яя', 'ое', 'ее', 'ые', 'ие', 'ую', 'юю', 'ов', 'ев', 'ам', 'ям', 'ах', 'ях', 'ом', 'ем', 'а', 'я', 'ы', 'и', 'у', 'ю', 'е', 'о', 'ь', 'й'];

export function stem(w: string) {
  if (w.length < 5 || !/^[а-я]+$/.test(w)) return w;
  for (const e of ENDINGS) if (w.endsWith(e) && w.length - e.length >= 4) return w.slice(0, -e.length);
  return w;
}

const SYNONYMS = [
  ['гтц', 'главн тормозн цилиндр'],
  ['ртц', 'рабоч цилиндр', 'тормозн цилиндр задн', 'цилиндр колесн'],
  ['колдун', 'регулятор давлен'],
  ['граната', 'шрус'],
  ['ладошка', 'скоба суппорт'],
  ['трамблер', 'распределител зажиган'],
  ['бендикс', 'привод стартер'],
  ['помпа', 'насос водян'],
  ['дмрв', 'датчик массов расход'],
  ['дпдз', 'датчик положен дроссел'],
  ['дпкв', 'датчик положен коленчат', 'датчик коленвал'],
  ['рхх', 'регулятор холост'],
  ['лямбда', 'лямбдазонд', 'датчик кислород'],
  ['дтож', 'датчик температур охлажд'],
  ['бензонасос', 'насос топлив'],
  ['корзина', 'диск нажимн'],
  ['печка', 'отопител'],
  ['дворник', 'стеклоочистител'],
  ['поворотник', 'повторител поворот', 'указател поворот'],
  ['глушак', 'глушител'],
  ['сайлент', 'сайлик', 'сайлентблок'],
  ['краб', 'кронштейн растяжк'],
  ['кпп', 'коробк передач'],
  ['грм', 'газораспредел'],
];

const SYN = new Map<string, string[][]>();
for (const group of SYNONYMS) {
  const alts = group.map(p => (p.includes(' ') ? p.split(' ').map(stem) : [stem(p) + '$']));
  for (const p of group) if (!p.includes(' ')) SYN.set(stem(p), alts);
}

const WHOLE = new Map<string, RegExp>();
const whole = (s: string) => {
  let re = WHOLE.get(s);
  if (!re) WHOLE.set(s, (re = new RegExp(`(^| )${s}(${ENDINGS.join('|')})?( |$)`)));
  return re;
};

const hit = (hay: string, alt: string[]) =>
  alt.every(s => (s.endsWith('$') ? whole(s.slice(0, -1)).test(hay) : (' ' + hay).includes(' ' + s)));

const STOP = new Set(['ваз', 'vaz', 'лада', 'lada', 'для', 'на', 'и', 'в', 'с', 'а', 'м']);

function distance(a: string, b: string) {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

export type Query = {
  test: (hay: string) => boolean;
  score: (hay: string, name: string) => number;
  fixed: string | null;
};

export function createSearch(texts: string[]) {
  const freq = new Map<string, number>();
  for (const t of texts) for (const w of t.split(' ')) if (w.length > 2) freq.set(w, (freq.get(w) ?? 0) + 1);
  const words = [...freq.keys()];
  const stems = words.map(stem);
  const all = ' ' + words.join(' ') + ' ';
  const known = (s: string) => all.includes(' ' + s);

  function fix(raw: string): string | null {
    const s = stem(raw);
    if (s.length < 4 || !/^[а-я]+$/.test(s)) return null;
    const max = s.length < 6 ? 1 : 2;
    let best: string | null = null, bestD = max + 1, bestR = Infinity, bestF = 0;
    words.forEach((w, i) => {
      if (w.length < s.length - max) return;
      const st = stems[i];
      const d = Math.min(Math.abs(st.length - s.length) <= max ? distance(s, st) : max + 1, distance(s, w.slice(0, s.length)));
      if (d > bestD) return;
      const r = distance(raw, w), f = freq.get(w) ?? 0;
      if (d < bestD || r < bestR || (r === bestR && f > bestF)) { best = w; bestD = d; bestR = r; bestF = f; }
    });
    return bestD <= max ? best : null;
  }

  function term(raw: string): { alts: string[][]; shown: string; fixed: boolean } | null {
    if (STOP.has(raw)) return null;
    const tries = [raw];
    if (/[a-z]/.test(raw)) tries.push(normalize(toRu(raw)));
    if (/[а-я]/.test(raw)) tries.push(normalize(toEn(raw)));
    for (const [n, w] of tries.entries()) {
      const s = stem(w);
      const syn = SYN.get(s);
      if (syn) return { alts: syn, shown: w, fixed: n > 0 };
      if (known(s)) return { alts: [[s]], shown: w, fixed: n > 0 };
    }
    for (const w of tries) {
      const near = fix(w);
      if (!near) continue;
      const ns = stem(near);
      return { alts: SYN.get(ns) ?? [[ns]], shown: near, fixed: true };
    }
    return { alts: [[stem(raw)]], shown: raw, fixed: false };
  }

  return function parse(q: string): Query | null {
    const raw = normalize(q).split(' ').filter(Boolean);
    const terms = raw.map(term).filter(t => t !== null);
    if (!terms.length) return null;
    const fixed = terms.some(t => t.fixed) ? terms.map(t => t.shown).join(' ') : null;
    return {
      fixed,
      test: hay => terms.every(t => t.alts.some(a => hit(hay, a))),
      score: (hay, name) => {
        let sc = 0;
        for (const t of terms)
          for (const a of t.alts) {
            if (!hit(hay, a)) continue;
            const s = a[0].replace('$', '');
            sc += name.startsWith(s) ? 3 : name.includes(' ' + s) ? 2 : name.includes(s) ? 1 : 0;
            break;
          }
        return sc;
      },
    };
  };
}
