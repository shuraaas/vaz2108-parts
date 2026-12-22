import catalogUrl from './catalog.json?url';
import { classify } from './taxonomy';

export type Item = {
  i: number;
  name: string;
  price: number;
  buy: boolean;
  url: string;
  group: string;
  sub: string;
  related: boolean;
  sheet: number;
  cell: number;
  shop: number;
  prev: number;
  id: string;
};

export type Meta = { updated: string; sprites?: string; shops: { name: string; updated?: string; error?: string; count?: number }[] };

type Row = [string, number, number, string, string, string, number, number, number, number, number, string];

type CatalogFile = { items: Row[]; cmp: number[][]; meta: Meta; hist: Record<string, [string, number][]> };

const catalog: CatalogFile = await fetch(catalogUrl).then(r => {
  if (!r.ok) throw new Error(`catalog ${r.status}`);
  return r.json();
});

export const ORIGINS = ['https://chelyab.baza-vaza.ru', 'https://xn----8sbbndaczvf9e5e.xn--p1ai', 'https://planetavto.ru', 'https://interkom-l.ru', 'https://avtoshop74.ru', 'https://cs20.ru'];

export const SHOPS = ['База Ваза', 'Динамика 74', 'Планета Авто', 'Интерком-Л', 'Автошоп 74', 'CS20'];
export const SHOP_COLORS = ['#c8102e', '#1f6f43', '#1f4fbf', '#7a3db8', '#b35c00', '#0e7c86'];

const ORDER = ['Двигатель', 'Система подачи топлива', 'Система охлаждения', 'Выхлопная система', 'Коробка передач', 'Трансмиссия', 'Ходовая часть', 'Рулевое управление', 'Тормозная система', 'Электрика', 'Фильтры', 'Кузов', 'ВАЗ кузовные детали окрашенные', 'Бамперы окрашенные', 'Оптика и лампы', 'Салон', 'Отопитель и омыватель', 'Мелкие детали и метизы', 'Диски и колёса', 'Аксессуары', 'Инструмент', 'Автохимия и масла', 'Г.А.З. запчасти', 'Прочее'];

export const ITEMS: Item[] = catalog.items.map(([name, price, buy, url, rawGroup, rawSub, m, sheet, cell, shop, prev, id], i) => {
  const [group, sub] = classify(rawGroup, rawSub, name);
  return { i, name, price, buy: buy === 1, url: url.startsWith('/') ? ORIGINS[shop] + url : url, group, sub, related: m === 2, sheet, cell, shop, prev: prev ?? 0, id };
});

export const BY_ID = new Map(ITEMS.map(x => [x.id, x]));

export const META = catalog.meta;

export const HISTORY = catalog.hist;

export const fmtDate = (d: string) => d.split('-').reverse().join('.');

export const cheaper = (x: Item) => x.prev > 0 && x.price < x.prev;

export const MATCHES: number[][] = catalog.cmp;

export const MATCH_OF = new Map<number, number[]>();
for (const g of MATCHES) for (const i of g) MATCH_OF.set(i, g);

export const rank = (g: string) => {
  const i = ORDER.indexOf(g);
  return i < 0 ? 99 : i;
};

export const byRank = (a: string, b: string) => rank(a) - rank(b);

export const fmt = (n: number) => n.toLocaleString('ru-RU');

export const plural = (n: number, one: string, few: string, many: string) => {
  const m = n % 10, k = n % 100;
  return m === 1 && k !== 11 ? one : m >= 2 && m <= 4 && (k < 10 || k >= 20) ? few : many;
};
