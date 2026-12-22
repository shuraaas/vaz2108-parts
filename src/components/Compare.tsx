import { useMemo, useState } from 'react';
import { ITEMS, MATCHES, SHOPS, SHOP_COLORS, fmt, plural, rank, type Item } from '../data';
import { ShopBadge } from './Card';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { createSearch, normalize } from '../search';

const SORTS = { d: 'Самая большая разница, ₽', pc: 'Самая большая разница, %', g: 'По узлам', n: 'По названию' };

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
  const hay = useMemo(() => new Map(rows.map(r => [r.key, normalize(r.name + ' ' + r.group)])), [rows]);
  const search = useMemo(() => createSearch([...hay.values()]), [hay]);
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
    const p = q.trim() ? search(q) : null;
    return rows.filter(r => !p || p.test(hay.get(r.key)!)).sort(sorters[sort]);
  }, [rows, q, sort, hay, search]);

  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-7 pb-16" hidden={hidden}>
      <h2 className="mb-1.5 font-heading text-2xl font-semibold md:text-[28px]">Одинаковые товары: где дешевле</h2>
      <p className="mb-5 max-w-[75ch] text-muted-foreground">
        Нашлось {rows.length} {plural(rows.length, 'товар', 'товара', 'товаров')}, которые продаются сразу в нескольких
        магазинах: та же деталь, тот же производитель, тот же вариант. Совпадения найдены по названиям и артикулам, поэтому
        перед покупкой сверьте артикул на странице товара. В среднем самый дорогой магазин просит на {stats.avg}% больше
        самого дешёвого.
      </p>
      <div className="mb-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-3">
        {SHOPS.map((_, i) => {
          const w = stats.wins[i], n = stats.seen[i];
          return (
            <Card key={i} size="sm" className="px-(--card-spacing)">
              <ShopBadge shop={i} />
              <b className="font-heading text-4xl leading-none">{w}</b>
              <span className="text-xs text-muted-foreground">
                {plural(w, 'раз', 'раза', 'раз')} дешевле всех из {n} {plural(n, 'совпадения', 'совпадений', 'совпадений')}
              </span>
              <i className="block h-1.5 rounded-full bg-muted">
                <em className="block h-full rounded-full" style={{ width: `${n ? (w / n) * 100 : 0}%`, background: SHOP_COLORS[i] }} />
              </i>
            </Card>
          );
        })}
      </div>
      <div className="mb-3 flex flex-wrap items-center gap-2.5">
        <Input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Найти в сравнении" aria-label="Поиск в сравнении" className="h-10 max-w-sm flex-1 basis-60" />
        <Select items={SORTS} value={sort} onValueChange={v => v && setSort(v as Sort)}>
          <SelectTrigger className="data-[size=default]:h-10" aria-label="Сортировка сравнения"><SelectValue /></SelectTrigger>
          <SelectContent>
            {Object.entries(SORTS).map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="rounded-xl bg-card ring-1 ring-foreground/10 max-lg:overflow-hidden">
        <Table containerClassName="max-lg:max-h-[80vh] lg:overflow-visible">
          <TableHeader className="sticky top-0 z-10 lg:top-(--th) bg-card shadow-[0_1px_0_var(--border),0_8px_16px_-12px_rgb(0_0_0/0.4)] [&_tr]:border-b-0 lg:[&_th:first-child]:rounded-tl-xl lg:[&_th:last-child]:rounded-tr-xl">
            <TableRow>
              <TableHead>Товар</TableHead>
              {SHOPS.map(s => <TableHead key={s}>{s}</TableHead>)}
              <TableHead>Разница</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shown.length ? shown.map(r => (
              <TableRow key={r.key}>
                <TableCell className="min-w-64 whitespace-normal">{r.name}<small className="block text-xs text-muted-foreground">{r.group}</small></TableCell>
                {r.by.map((x, s) => x ? (
                  <TableCell key={s} className={cn('tabular-nums', x.price === r.min && 'bg-good-bg font-semibold text-good')}>
                    <a href={x.url} target="_blank" rel="noopener" title={x.name} className="hover:underline">{fmt(x.price)} ₽</a>
                    {!x.buy && <span className="ml-1 text-xs text-muted-foreground">нет</span>}
                  </TableCell>
                ) : (
                  <TableCell key={s} className="text-muted-foreground">—</TableCell>
                ))}
                <TableCell className="tabular-nums"><b>{fmt(r.diff)} ₽</b> · {r.pct}%</TableCell>
              </TableRow>
            )) : (
              <TableRow><TableCell colSpan={SHOPS.length + 2}>Ничего не нашлось.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
