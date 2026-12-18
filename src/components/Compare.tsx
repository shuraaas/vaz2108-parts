import { useMemo, useState } from 'react';
import { ITEMS, MATCHES, SHOPS, SHOP_COLORS, fmt, plural, rank, type Item } from '../data';
import { ShopBadge } from './Card';

type Row = { key: number; by: (Item | null)[]; min: number; diff: number; pct: number; name: string; group: string };
type Sort = 'd' | 'pc' | 'g' | 'n';

const byName = (a: Row, b: Row) => a.name.localeCompare(b.name, 'ru');
const sorters: Record<Sort, (a: Row, b: Row) => number> = {
  d: (a, b) => b.diff - a.diff,
  pc: (a, b) => b.pct - a.pct,
  g: (a, b) => rank(a.group) - rank(b.group) || byName(a, b),
  n: byName,
};

function buildRows(): Row[] {
  return MATCHES.map((g, key) => {
    const items = g.map(i => ITEMS[i]);
    const by: (Item | null)[] = SHOPS.map(() => null);
    for (const x of items) by[x.shop] = x;
    const prices = items.map(x => x.price);
    const min = Math.min(...prices), max = Math.max(...prices);
    const name = (by[2] ?? [...items].sort((a, b) => a.name.length - b.name.length)[0]).name;
    return { key, by, min, diff: max - min, pct: Math.round(((max - min) / min) * 100), name, group: items[0].group };
  });
}

export function Compare({ hidden }: { hidden: boolean }) {
  const rows = useMemo(buildRows, []);
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<Sort>('d');

  const stats = useMemo(() => {
    const wins = SHOPS.map(() => 0), seen = SHOPS.map(() => 0);
    for (const r of rows) r.by.forEach((x, s) => {
      if (!x) return;
      seen[s]++;
      if (x.price === r.min) wins[s]++;
    });
    const avg = Math.round(rows.reduce((a, r) => a + r.pct, 0) / rows.length);
    return { wins, seen, avg };
  }, [rows]);

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter(r => !s || r.name.toLowerCase().includes(s) || r.group.toLowerCase().includes(s)).sort(sorters[sort]);
  }, [rows, q, sort]);

  return (
    <section className="w" id="cmpv" hidden={hidden}>
      <h2>Одинаковые товары: где дешевле</h2>
      <p className="sub">
        Нашлось {rows.length} {plural(rows.length, 'товар', 'товара', 'товаров')}, которые продаются сразу в нескольких
        магазинах: та же деталь, тот же производитель, тот же вариант. Совпадения найдены по названиям, поэтому перед
        покупкой сверьте артикул на странице товара. В среднем самый дорогой магазин просит на {stats.avg}% больше самого
        дешёвого.
      </p>
      <div className="wins">
        {SHOPS.map((_, i) => {
          const w = stats.wins[i], n = stats.seen[i];
          return (
            <div className="win" key={i}>
              <ShopBadge shop={i} />
              <b>{w}</b>
              <span>
                {plural(w, 'раз', 'раза', 'раз')} дешевле всех из {n} {plural(n, 'совпадения', 'совпадений', 'совпадений')}
              </span>
              <i><em style={{ width: `${n ? (w / n) * 100 : 0}%`, background: SHOP_COLORS[i] }} /></i>
            </div>
          );
        })}
      </div>
      <div className="ctl">
        <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Найти в сравнении" aria-label="Поиск в сравнении" />
        <select value={sort} onChange={e => setSort(e.target.value as Sort)} aria-label="Сортировка сравнения">
          <option value="d">Самая большая разница, ₽</option>
          <option value="pc">Самая большая разница, %</option>
          <option value="g">По узлам</option>
          <option value="n">По названию</option>
        </select>
      </div>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th>Товар</th>
              {SHOPS.map(s => <th key={s}>{s}</th>)}
              <th>Разница</th>
            </tr>
          </thead>
          <tbody>
            {shown.length ? shown.map(r => (
              <tr key={r.key}>
                <td className="nm">{r.name}<small>{r.group}</small></td>
                {r.by.map((x, s) => x ? (
                  <td key={s} className={x.price === r.min ? 'pr best' : 'pr'}>
                    <a href={x.url} target="_blank" rel="noopener" title={x.name}>{fmt(x.price)} ₽</a>
                    {!x.buy && <> <span className="na">нет</span></>}
                  </td>
                ) : (
                  <td key={s} className="pr na">—</td>
                ))}
                <td className="dif"><b>{fmt(r.diff)} ₽</b> · {r.pct}%</td>
              </tr>
            )) : (
              <tr><td colSpan={SHOPS.length + 2}>Ничего не нашлось.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
