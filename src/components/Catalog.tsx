import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { byRank, fmt, plural, type Item } from '../data';
import { Link } from 'react-router';
import { ALL, catHref } from '../route';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetClose, SheetContent } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { ArrowUpDownIcon, ChevronRightIcon, LayoutListIcon, SlidersHorizontalIcon } from 'lucide-react';
import { CarScheme } from './CarScheme';
import { Card, Photo } from './Card';
import { Tree, type TreeGroup } from './Tree';
import { OTHER } from '../taxonomy';

export type Sort = 'n' | 'p' | 'pd' | 'drop';

type Props = {
  list: Item[];
  group: string | null;
  sub: string | null;
  sort: Sort;
  sorts: Record<Sort, string>;
  onSort: (s: Sort) => void;
  rank: Map<number, number> | null;
  nav: string;
  hidden: boolean;
  panel: ReactNode;
  chips: ReactNode;
  nFilters: number;
  scoped: number;
  onReset: () => void;
  info: ReactNode;
  intro: ReactNode;
};

const STEP = 240;

const comparators: Record<Sort, (a: Item, b: Item) => number> = {
  n: (a, b) => a.name.localeCompare(b.name, 'ru'),
  p: (a, b) => a.price - b.price,
  pd: (a, b) => b.price - a.price,
  drop: (a, b) => (b.prev ? b.prev - b.price : 0) - (a.prev ? a.prev - a.price : 0) || a.name.localeCompare(b.name, 'ru'),
};

type Groups = Map<string, Map<string, Item[]>>;

function groupItems(list: Item[]): Groups {
  const g: Groups = new Map();
  for (const x of list) {
    let subs = g.get(x.group);
    if (!subs) g.set(x.group, (subs = new Map()));
    let arr = subs.get(x.sub);
    if (!arr) subs.set(x.sub, (arr = []));
    arr.push(x);
  }
  return g;
}

const subsOf = (subs: Map<string, Item[]> | undefined) =>
  [...(subs ?? [])].sort((a, b) => +(a[0] === OTHER) - +(b[0] === OTHER) || b[1].length - a[1].length || a[0].localeCompare(b[0], 'ru'));

const count = (subs: Map<string, Item[]> | undefined) => {
  let n = 0;
  for (const a of subs?.values() ?? []) n += a.length;
  return n;
};

const cover = (subs: Map<string, Item[]> | undefined) => {
  for (const [, a] of subsOf(subs)) {
    const x = a.find(i => i.sheet >= 0);
    if (x) return x;
  }
  return null;
};

function Crumbs({ group, sub }: { group: string; sub: string | null }) {
  return (
    <nav aria-label="Путь" className="mb-1.5 flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
      <Link to="/" className="hover:text-foreground hover:underline">Каталог</Link>
      {group && (
        <>
          <ChevronRightIcon className="size-3.5" />
          {sub ? <Link to={catHref(group)} className="hover:text-foreground hover:underline">{group}</Link> : <span>{group}</span>}
        </>
      )}
    </nav>
  );
}

function Tiles({ grouped, names }: { grouped: Groups; names: string[] }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {names.map(k => {
        const s = grouped.get(k);
        const x = cover(s);
        return (
          <Link key={k} to={catHref(k)} className="group/t flex flex-col overflow-hidden rounded-xl border bg-card transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lg">
            <div className="grid h-28 place-items-center bg-photo">{x && <Photo item={x} scale={0.78} />}</div>
            <div className="flex flex-1 flex-col gap-0.5 p-3">
              <b className="leading-tight font-semibold group-hover/t:text-primary">{k}</b>
              <span className="text-xs text-muted-foreground">{fmt(count(s))} товаров · {s?.size ?? 0} разделов</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function Catalog({ list, group: routeGroup, sub, sort, sorts, onSort, rank, nav, hidden, panel, chips, nFilters, scoped, onReset, info, intro }: Props) {
  const grouped = useMemo(() => groupItems(list), [list]);
  const names = useMemo(() => [...grouped.keys()].sort(byRank), [grouped]);
  const home = routeGroup === null && !rank;
  const group = routeGroup ?? '';

  const [open, setOpen] = useState(() => new Set(group ? [group] : []));
  const [sheet, setSheet] = useState<'cats' | 'filters' | null>(null);
  const [more, setMore] = useState({ nav, lim: STEP });
  const lim = more.nav === nav ? more.lim : STEP;
  const catRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSheet(s => (s === 'cats' ? null : s));
    if (!nav || nav === 'default') return;
    if (routeGroup) setOpen(s => (s.has(routeGroup) ? s : new Set(s).add(routeGroup)));
    const tools = document.getElementById('tools');
    const el = catRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY - (tools?.offsetHeight ?? 0) - 8;
    if (scrollY > top) scrollTo({ top, behavior: 'auto' });
  }, [nav]);

  const tree: TreeGroup[] = useMemo(
    () => names.map(name => {
      const subs = grouped.get(name);
      return { name, total: count(subs), subs: subsOf(subs).map(([s, a]) => [s, a.length] as [string, number]) };
    }),
    [names, grouped],
  );

  const toggle = (name: string) =>
    setOpen(s => {
      const n = new Set(s);
      if (!n.delete(name)) n.add(name);
      return n;
    });

  const cmp = rank && sort === 'n' ? (a: Item, b: Item) => (rank.get(b.i) ?? 0) - (rank.get(a.i) ?? 0) || comparators.n(a, b) : comparators[sort];
  let left = lim;
  let total = 0;
  const grid = (items: Item[]) => {
    total += items.length;
    if (left <= 0) return null;
    const shown = [...items].sort(cmp).slice(0, left);
    left -= shown.length;
    return <div className="grid grid-cols-2 gap-2 sm:grid-cols-[repeat(auto-fill,minmax(190px,1fr))] sm:gap-2.5">{shown.map(x => <Card key={x.i} item={x} />)}</div>;
  };

  const treeNode = (
    <Tree groups={tree} total={list.length} group={home ? null : group} sub={sub} open={open} onToggle={toggle} onAll={on => setOpen(on ? new Set(names) : new Set())} />
  );

  const sortSelect = (
    <Select items={sorts} value={sort} onValueChange={v => v && onSort(v as Sort)}>
      <SelectTrigger className="min-w-0 data-[size=default]:h-10 max-sm:[&>svg:last-child]:hidden" aria-label="Сортировка"><ArrowUpDownIcon className="sm:hidden" /><span className="max-sm:hidden"><SelectValue /></span></SelectTrigger>
      <SelectContent>
        {Object.entries(sorts).map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}
      </SelectContent>
    </Select>
  );

  let title: ReactNode = null;
  let subNav: ReactNode = null;
  let body: ReactNode;
  const subs = grouped.get(group);

  if (home) {
    body = list.length ? <><CarScheme countOf={(g, s) => (s ? (grouped.get(g)?.get(s)?.length ?? 0) : count(grouped.get(g)))} /><Tiles grouped={grouped} names={names} /></> : <p className="py-10 text-muted-foreground">Ничего не нашлось. Снимите часть фильтров.</p>;
  } else if (!list.length) {
    title = rank ? 'Результаты поиска' : group || 'Все товары';
    body = <p className="py-10 text-muted-foreground">Ничего не нашлось. Попробуйте другое слово или снимите фильтры.</p>;
  } else if (group === '') {
    title = rank ? 'Результаты поиска' : 'Все товары';
    body = names.map(k => {
      const s = grouped.get(k);
      if (!(left > 0 || !total)) {
        total += count(s);
        return null;
      }
      return (
        <section key={k} className="group/sec">
          <h3 className="mt-7 mb-3 flex items-baseline gap-2 font-heading text-lg font-semibold group-first/sec:mt-1"><Link to={catHref(k)} className="hover:underline">{k}</Link> <small className="font-normal text-muted-foreground">{count(s)}</small></h3>
          {grid(subsOf(s).flatMap(e => e[1]))}
        </section>
      );
    });
  } else if (!subs) {
    title = group;
    body = <p className="py-10 text-muted-foreground">В этой категории ничего не нашлось при текущих фильтрах. <Link to={ALL} className="text-primary underline">Показать все товары</Link></p>;
  } else {
    const entries = subsOf(subs);
    title = sub ?? group;
    subNav = (
      <nav aria-label="Разделы" className="-mx-3 mb-3 flex gap-1.5 overflow-x-auto px-3 pb-1 [scrollbar-width:none] sm:-mx-5 sm:px-5 lg:mx-0 lg:flex-wrap lg:px-0">
        <Link to={catHref(group)} aria-current={!sub || undefined} className={cn('inline-flex h-9 flex-none items-center gap-1.5 rounded-full border bg-card px-3.5 text-sm transition-colors hover:border-primary/50', !sub && 'border-primary bg-primary text-primary-foreground hover:border-primary')}>
          Все <span className={cn('text-xs', sub ? 'text-muted-foreground' : 'text-primary-foreground/80')}>{fmt(count(subs))}</span>
        </Link>
        {entries.map(([name, a]) => {
          const cur = name === sub;
          return (
            <Link key={name} to={catHref(group, name)} aria-current={cur || undefined} className={cn('inline-flex h-9 flex-none items-center gap-1.5 rounded-full border bg-card px-3.5 text-sm transition-colors hover:border-primary/50', cur && 'border-primary bg-primary text-primary-foreground hover:border-primary')}>
              {name} <span className={cn('text-xs', cur ? 'text-primary-foreground/80' : 'text-muted-foreground')}>{a.length}</span>
            </Link>
          );
        })}
      </nav>
    );
    if (sub) {
      const items = subs.get(sub) ?? [];
      body = items.length ? grid(items) : <p className="py-10 text-muted-foreground">В этом разделе ничего не нашлось при текущих фильтрах.</p>;
    } else {
      body = entries.map(([name, a]) => {
        if (left <= 0) {
          total += a.length;
          return null;
        }
        return (
          <Fragment key={name}>
            <h3 className="mt-6 mb-2.5 flex items-baseline gap-2 text-[17px] font-semibold first:mt-1"><Link to={catHref(group, name)} className="hover:underline">{name}</Link> <small className="font-normal text-muted-foreground">{a.length}</small></h3>
            {grid(a)}
          </Fragment>
        );
      });
    }
  }

  const shownCount = home ? list.length : sub ? (subs?.get(sub)?.length ?? 0) : group ? count(subs) : list.length;

  return (
    <div className="mx-auto max-w-[1240px] px-3 pt-4 pb-24 sm:px-5 lg:grid lg:grid-cols-[272px_minmax(0,1fr)] lg:items-start lg:gap-7 lg:pb-16" id="cat" ref={catRef} hidden={hidden}>
      <aside className="max-lg:hidden lg:sticky lg:top-[calc(var(--th,64px)+12px)] lg:max-h-[calc(100vh-var(--th,64px)-24px)] lg:overflow-auto lg:overscroll-contain lg:pr-1">
        <div className="mb-4 rounded-xl border bg-card px-3 py-2">
          <div className="flex items-center justify-between pt-1 pb-2">
            <h2 className="text-sm font-semibold">Фильтры</h2>
            {nFilters > 0 && <button type="button" onClick={onReset} className="text-sm text-primary hover:underline">Сбросить</button>}
          </div>
          {panel}
        </div>
        <div className="rounded-xl border bg-card p-2">
          <h2 className="px-2 pt-1 pb-2 text-sm font-semibold">Категории</h2>
          {treeNode}
        </div>
      </aside>

      <main className="min-w-0">
        {home ? intro : (
          <>
            <Crumbs group={group} sub={sub} />
            <h1 className="mb-3 flex flex-wrap items-baseline gap-x-2 font-heading text-2xl leading-tight font-semibold md:text-[28px]">
              {title}<small className="text-base font-medium text-muted-foreground">{fmt(shownCount)}</small>
            </h1>
            {subNav}
          </>
        )}

        {!home && <div className="sticky top-[var(--th,56px)] z-20 -mx-3 mb-3 flex items-center gap-2 border-b bg-background/90 px-3 py-2 backdrop-blur-md sm:-mx-5 sm:px-5 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
          <Button variant="outline" className="h-10 lg:hidden" onClick={() => setSheet('cats')}><LayoutListIcon />Категории</Button>
          <Button variant="outline" className="h-10 lg:hidden" onClick={() => setSheet('filters')}>
            <SlidersHorizontalIcon />Фильтры
            {nFilters > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] text-primary-foreground">{nFilters}</span>}
          </Button>
          <span className="text-sm text-muted-foreground max-lg:hidden">{info}Найдено {fmt(shownCount)}</span>
          <div className="flex min-w-0 flex-1 justify-end lg:flex-none lg:ml-auto">{sortSelect}</div>
        </div>}
        {!home && <div className="mb-2 text-sm text-muted-foreground lg:hidden">{info}Найдено {fmt(shownCount)} · <span className="lowercase">{sorts[sort]}</span></div>}
        {home && (
          <div className="mb-3 flex gap-2 lg:hidden">
            <Button variant="outline" className="h-10 flex-1" onClick={() => setSheet('filters')}>
              <SlidersHorizontalIcon />Фильтры{nFilters > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] text-primary-foreground">{nFilters}</span>}
            </Button>
            <Button variant="outline" className="h-10 flex-1" render={<Link to={ALL} />} nativeButton={false}>Все товары</Button>
          </div>
        )}
        {chips && <div className="mb-3">{chips}</div>}

        {body}
        {!home && total > lim && (
          <Button variant="outline" size="lg" className="mx-auto mt-6 flex h-11 px-5" onClick={() => setMore({ nav, lim: lim + STEP })}>
            Показать ещё {fmt(Math.min(STEP, total - lim))} из оставшихся {fmt(total - lim)}
          </Button>
        )}
      </main>

      <Sheet open={sheet === 'cats'} onOpenChange={o => setSheet(o ? 'cats' : null)}>
        <SheetContent side="left" title="Категории">{treeNode}</SheetContent>
      </Sheet>
      <Sheet open={sheet === 'filters'} onOpenChange={o => setSheet(o ? 'filters' : null)}>
        <SheetContent
          title="Фильтры"
          footer={
            <>
              <Button variant="outline" className="h-11" disabled={!nFilters} onClick={onReset}>Сбросить</Button>
              <SheetClose render={<Button className="h-11 flex-1" />}>{scoped ? `Показать ${fmt(scoped)} ${plural(scoped, 'товар', 'товара', 'товаров')}` : 'Ничего не найдено'}</SheetClose>
            </>
          }
        >
          {panel}
        </SheetContent>
      </Sheet>
    </div>
  );
}
