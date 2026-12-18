import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { byRank, fmt, type Item } from '../data';
import { catHref } from '../route';
import { Card } from './Card';
import { Tree, type TreeGroup } from './Tree';

export type Sort = 'n' | 'p' | 'pd';

type Props = {
  list: Item[];
  group: string | null;
  sub: string | null;
  sort: Sort;
  searching: boolean;
  nav: number;
  wide: boolean;
  hidden: boolean;
};

const STEP = 240;

const comparators: Record<Sort, (a: Item, b: Item) => number> = {
  n: (a, b) => a.name.localeCompare(b.name, 'ru'),
  p: (a, b) => a.price - b.price,
  pd: (a, b) => b.price - a.price,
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
  [...(subs ?? [])].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0], 'ru'));

const count = (subs: Map<string, Item[]> | undefined) => {
  let n = 0;
  for (const a of subs?.values() ?? []) n += a.length;
  return n;
};

export function Catalog({ list, group: routeGroup, sub, sort, searching, nav, wide, hidden }: Props) {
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
    if (!nav) return;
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

  const cmp = comparators[sort];
  let left = lim;
  let total = 0;
  const grid = (items: Item[]) => {
    total += items.length;
    if (left <= 0) return null;
    const shown = [...items].sort(cmp).slice(0, left);
    left -= shown.length;
    return <div className="g">{shown.map(x => <Card key={x.i} item={x} />)}</div>;
  };

  let head: ReactNode = null;
  let body: ReactNode;
  const subs = grouped.get(group);

  if (!list.length) {
    body = <p className="empty">Ничего не нашлось. Попробуйте другое слово или снимите фильтры.</p>;
  } else if (group === '') {
    head = <h2 className="top">{searching ? 'Результаты поиска' : 'Все категории'}<small>{fmt(list.length)}</small></h2>;
    body = names.map(k => {
      const s = grouped.get(k);
      if (!(left > 0 || !total)) {
        total += count(s);
        return null;
      }
      return (
        <section key={k}>
          <h3 className="gh"><a href={catHref(k)}>{k}</a> <small>{count(s)}</small></h3>
          {grid(subsOf(s).flatMap(e => e[1]))}
        </section>
      );
    });
  } else if (!subs) {
    head = <h2 className="top">{group}</h2>;
    body = <p className="empty">В этой категории ничего не нашлось при текущих фильтрах. <a href="#all">Показать все категории</a></p>;
  } else if (sub) {
    const items = subs.get(sub) ?? [];
    head = (
      <>
        <p className="crumb"><a href={catHref(group)}>{group}</a> ›</p>
        <h2 className="top">{sub}<small>{items.length}</small></h2>
      </>
    );
    body = items.length ? grid(items) : <p className="empty">В этой подкатегории ничего не нашлось при текущих фильтрах.</p>;
  } else {
    const entries = subsOf(subs);
    head = (
      <>
        <h2 className="top">{group}<small>{fmt(count(subs))}</small></h2>
        <nav className="subs">
          {entries.map(([name, a]) => <a key={name} href={catHref(group, name)}>{name} <em>{a.length}</em></a>)}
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
          <h3><a href={catHref(group, name)}>{name}</a> <small>{a.length}</small></h3>
          {grid(a)}
        </Fragment>
      );
    });
  }

  return (
    <div className="w lay" id="cat" ref={catRef} hidden={hidden}>
      <aside id="side">
        <details open={sideOpen} onToggle={e => setSideOpen(e.currentTarget.open)}>
          <summary>Категории: {sub || group || 'все'}</summary>
          <Tree
            groups={tree}
            total={list.length}
            group={group}
            sub={sub}
            open={open}
            onToggle={toggle}
            onAll={on => setOpen(on ? new Set(names) : new Set())}
          />
        </details>
      </aside>
      <div id="out">
        {head}
        {body}
        {total > lim && (
          <button className="more" onClick={() => setMore({ nav, lim: lim + STEP })}>
            Показать ещё {fmt(Math.min(STEP, total - lim))} из оставшихся {fmt(total - lim)}
          </button>
        )}
      </div>
    </div>
  );
}
