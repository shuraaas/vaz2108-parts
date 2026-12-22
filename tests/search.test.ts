import { describe, expect, it } from 'vitest';
import catalog from '../src/catalog.json';
import { createSearch, normalize, stem, toRu } from '../src/search';

const names = (catalog.items as unknown[][]).map(r => normalize(`${r[0]} ${r[5]}`));
const parse = createSearch(names);
const find = (q: string) => {
  const p = parse(q);
  return p ? names.filter(p.test) : names;
};

describe('search', () => {
  it('normalizes ё and punctuation', () => {
    expect(normalize('Ёлка/2108-015')).toBe('елка 2108 015');
  });

  it('stems russian words', () => {
    expect(stem('колодки')).toBe(stem('колодка'));
    expect(stem('2108')).toBe('2108');
  });

  it('converts keyboard layout', () => {
    expect(toRu('ihec')).toBe('шрус');
    expect(find('ihec').length).toBe(find('шрус').length);
    expect(parse('ihec')?.fixed).toBe('шрус');
  });

  it('expands synonyms', () => {
    expect(find('гтц').some(n => n.includes('главный тормозной цилиндр'))).toBe(true);
    expect(find('колдун').some(n => n.includes('регулятор давления'))).toBe(true);
    expect(find('граната').length).toBeGreaterThan(find('граната шрус').length - 1);
    expect(find('граната').some(n => n.includes('шрус'))).toBe(true);
    expect(find('ладошка').some(n => n.includes('скоба суппорта'))).toBe(true);
  });

  it('fixes typos', () => {
    expect(find('амартизатор').length).toBeGreaterThan(20);
    expect(parse('амартизатор')?.fixed).toMatch(/^амортизатор/);
    expect(find('тармозные колотки').some(n => n.includes('тормозные колодки'))).toBe(true);
  });

  it('matches word forms', () => {
    expect(find('колодки').length).toBe(find('колодка').length);
  });

  it('ignores stop words', () => {
    expect(find('колодки для ваз').length).toBe(find('колодки').length);
  });

  it('keeps exact queries unfixed', () => {
    expect(parse('ремень')?.fixed).toBeNull();
    expect(find('ремень грм').length).toBeGreaterThan(0);
  });

  it('ranks names starting with the query first', () => {
    const p = parse('шрус')!;
    const a = 'шрус наружный 2108', b = 'пыльник шрус 2108';
    expect(p.score(a, a)).toBeGreaterThan(p.score(b, b));
  });
});

describe('search precision', () => {
  it('matches word starts only', () => {
    expect(find('граната').some(n => n.includes('гранатка'))).toBe(false);
  });

  it('suggests the closest word form', () => {
    expect(parse('тармозные колотки')?.fixed).toBe('тормозные колодки');
    expect(parse('стартр')?.fixed).toBe('стартер');
    expect(parse('fvfhnbpfnjh')?.fixed).toBe('амортизатор');
  });
});
