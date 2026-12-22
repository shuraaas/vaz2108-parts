import { describe, expect, it } from 'vitest';
import catalog from '../src/catalog.json';
import { brandOf } from '../src/brands';

describe('brands', () => {
  it('finds brands in names', () => {
    expect(brandOf('Наконечник рулевой тяги 2108 комплект, VIS')).toBe('VIS');
    expect(brandOf('Сайлентблок краба 2108 Балаково')).toBe('Балаково');
    expect(brandOf('Пыльник наружнего ШРУС CS-20 2108')).toBe('CS20');
    expect(brandOf('Втулка SS20 2108')).toBe('SS20');
    expect(brandOf('Колодки тормозные задние 2109 Allied Nippon')).toBe('Allied Nippon');
  });

  it('does not match inside words', () => {
    expect(brandOf('Трековый болт 2108')).toBe('');
    expect(brandOf('Кривошип 2108')).toBe('');
  });

  it('covers a large part of the catalog', () => {
    const names = (catalog.items as unknown[][]).map(r => String(r[0]));
    const share = names.filter(n => brandOf(n)).length / names.length;
    expect(share).toBeGreaterThan(0.35);
  });
});
