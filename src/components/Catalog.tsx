import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { byRank, fmt, type Item } from '../data';
import { Link } from 'react-router';
import { ALL, catHref } from '../route';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDownIcon } from 'lucide-react';
import { Card } from './Card';
import { Tree, type TreeGroup } from './Tree';
import { OTHER } from '../taxonomy';

export type Sort = 'n' | 'p' | 'pd' | 'drop';

type Props = {
  list: Item[];
  group: string | null;
  sub: string | null;
  sort: Sort;
  rank: Map<number, number> | null;
  nav: string;
  wide: boolean;
  hidden: boolean;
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

const H2 = ({ children, n }: { children: ReactNode; n?: number }) => (
  <h2 className="mb-3 font-heading text-2xl font-semibold md:text-[28px]">
    {children}
    {n !== undefined && <small className="ml-2 text-base font-medium text-muted-foreground">{fmt(n)}</small>}
  </h2>
);

export function Catalog({ list, group: routeGroup, sub, sort, rank, nav, wide, hidden }: Props) {
  const grouped = useMemo(() => groupItems(list), [list]);
  const names = useMemo(() => [...grouped.keys()].sort(byRank), [grouped]);
  const group = routeGroup === null ? names[0] ?? '' : routeGroup;

  const [open, setOpen] = useState(() => new Set(group ? [group] : []));
  const [sideOpen, setSideOpen] = useState(wide);
  const [more, setMore] = useState({ nav, lim: STEP });
  const lim = more.nav === nav ? more.lim : STEP;
  const catRef = useRef<HTMLDivElement>(null);

  useEffect(() => setSideOpen(wide), [wide]);

  useEffect(() => {
    if (!nav || nav === 'default') return;
    if (routeGroup) setOpen(s => (s.has(routeGroup) ? s : new Set(s).add(routeGroup)));
    if (!wide) setSideOpen(false);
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
    return <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-2.5">{shown.map(x => <Card key={x.i} item={x} />)}</div>;
  };

  let head: ReactNode = null;
  let body: ReactNode;
  const subs = grouped.get(group);

  if (!list.length) {
    body = <p className="py-10 text-muted-foreground">Ничего не нашлось. Попробуйте другое слово или снимите фильтры.</p>;
  } else if (group === '') {
    head = <H2 n={list.length}>{rank ? 'Результаты поиска' : 'Все категории'}</H2>;
    body = names.map(k => {
      const s = grouped.get(k);
      if (!(left > 0 || !total)) {
        total += count(s);
        return null;
      }
      return (
        <section key={k} className="group/sec">
          <h3 className="mt-7 mb-3 border-t-[3px] border-primary pt-2.5 font-heading text-lg font-semibold group-first/sec:mt-2"><Link to={catHref(k)} className="hover:underline">{k}</Link> <small className="font-normal text-muted-foreground">{count(s)}</small></h3>
          {grid(subsOf(s).flatMap(e => e[1]))}
        </section>
      );
    });
  } else if (!subs) {
    head = <H2>{group}</H2>;
    body = <p className="py-10 text-muted-foreground">В этой категории ничего не нашлось при текущих фильтрах. <Link to={ALL} className="text-primary underline">Показать все категории</Link></p>;
  } else if (sub) {
    const items = subs.get(sub) ?? [];
    head = (
      <>
        <p className="mb-1 text-sm text-muted-foreground"><Link to={catHref(group)} className="hover:underline">{group}</Link> ›</p>
        <H2 n={items.length}>{sub}</H2>
      </>
    );
    body = items.length ? grid(items) : <p className="py-10 text-muted-foreground">В этой подкатегории ничего не нашлось при текущих фильтрах.</p>;
  } else {
    const entries = subsOf(subs);
    head = (
      <>
        <H2 n={count(subs)}>{group}</H2>
        <nav className="mb-2 flex flex-wrap gap-1.5">
          {entries.map(([name, a]) => (
            <Badge key={name} variant="outline" className="h-8 px-3 text-[13px] transition-colors hover:border-primary/60 hover:bg-accent" render={<Link to={catHref(group, name)} />}>
              {name} <span className="text-muted-foreground">{a.length}</span>
            </Badge>
          ))}
        </nav>
      </>
    );
    body = entries.map(([name, a]) => {
      if (left <= 0) {
        total += a.length;
        return null;
      }
      return (
        <Fragment key={name}>
          <h3 className="mt-6 mb-2.5 text-[17px] font-semibold"><Link to={catHref(group, name)} className="hover:underline">{name}</Link> <small className="font-normal text-muted-foreground">{a.length}</small></h3>
          {grid(a)}
        </Fragment>
      );
    });
  }

  return (
    <div className="mx-auto grid max-w-[1240px] items-start gap-3 px-5 pt-4 pb-16 min-[901px]:grid-cols-[300px_minmax(0,1fr)] min-[901px]:gap-6" id="cat" ref={catRef} hidden={hidden}>
      <aside className="rounded-xl bg-card shadow-xs ring-1 ring-foreground/10 min-[901px]:sticky min-[901px]:top-[calc(var(--th,72px)+12px)] min-[901px]:max-h-[calc(100vh-var(--th,72px)-24px)] min-[901px]:overflow-auto min-[901px]:overscroll-contain min-[901px]:p-2">
        <Collapsible open={sideOpen} onOpenChange={setSideOpen}>
          <CollapsibleTrigger className="group/side flex min-h-12 w-full items-center justify-between px-3.5 font-semibold min-[901px]:hidden">
            Категории: {sub || group || 'все'}
            <ChevronDownIcon className="size-4 transition-transform group-data-panel-open/side:rotate-180" />
          </CollapsibleTrigger>
          <CollapsibleContent className="max-[900px]:max-h-[60vh] max-[900px]:overflow-auto max-[900px]:px-2 max-[900px]:pb-2">
          <Tree
            groups={tree}
            total={list.length}
            group={group}
            sub={sub}
            open={open}
            onToggle={toggle}
            onAll={on => setOpen(on ? new Set(names) : new Set())}
          />
          </CollapsibleContent>
        </Collapsible>
      </aside>
      <div>
        {head}
        {body}
        {total > lim && (
          <Button variant="outline" size="lg" className="mx-auto mt-6 flex h-11 px-5" onClick={() => setMore({ nav, lim: lim + STEP })}>
            Показать ещё {fmt(Math.min(STEP, total - lim))} из оставшихся {fmt(total - lim)}
          </Button>
        )}
      </div>
    </div>
  );
}
