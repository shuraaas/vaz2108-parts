import { describe, expect, it } from 'vitest';
import catalog from '../src/catalog.json';
import { classify, OTHER } from '../src/taxonomy';

const rows = catalog.items as unknown[][];
const all = rows.map(r => classify(String(r[4]), String(r[5]), String(r[0])));

describe('taxonomy', () => {
  it('sorts parts by name', () => {
    expect(classify('Ходовая часть', 'x', 'Опора шаровая 2108 БЗАК')).toEqual(['Ходовая часть', 'Шаровые опоры']);
    expect(classify('Ходовая часть', 'x', 'Подшипник опоры стойки 2108')).toEqual(['Ходовая часть', 'Опоры стоек и подшипники опор']);
    expect(classify('Тормозная система', 'x', 'Болт суппорта 2108')).toEqual(['Тормозная система', 'Крепёж']);
    expect(classify('Тормозная система', 'x', 'Ремкомплект суппорта 2108')).toEqual(['Тормозная система', 'Суппорты']);
    expect(classify('Трансмиссия', 'x', 'Пыльник наружного ШРУС 2108')).toEqual(['Трансмиссия', 'Пыльники ШРУС']);
  });

  it('merges duplicate groups and moves misplaced parts', () => {
    expect(classify('Коробка передач', 'x', 'Подшипник КПП 2108')[0]).toBe('Трансмиссия');
    expect(classify('Двигатель', 'x', 'Генератор 2108 55А')[0]).toBe('Электрика');
    expect(classify('Двигатель', 'x', 'Карбюратор 21083 ДААЗ')[0]).toBe('Система подачи топлива');
  });

  it('keeps groups to a readable number of subgroups', () => {
    const subs = new Map<string, Set<string>>();
    for (const [g, s] of all) (subs.get(g) ?? subs.set(g, new Set()).get(g)!).add(s);
    for (const [, s] of subs) expect(s.size).toBeLessThanOrEqual(16);
    expect(subs.size).toBeLessThanOrEqual(20);
  });

  it('leaves few items unsorted', () => {
    expect(all.filter(([, s]) => s === OTHER).length / all.length).toBeLessThan(0.05);
  });
});
