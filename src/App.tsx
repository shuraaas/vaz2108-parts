import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Catalog, type Sort } from './components/Catalog';
import { Compare } from './components/Compare';
import { ListView } from './components/ListView';
import { ScrollTop } from './components/ScrollTop';
import { ItemDialog } from './components/ItemDialog';
import { LogView, dueCount, useLogReminder } from './components/LogView';
import { BottomNav, Header, type Page } from './components/Header';
import { FilterChips, FilterPanel, NO_FILTERS, activeCount, num, type Filters } from './components/Filters';
import { OfflinePhotos } from './components/Offline';
import { useLog } from './service';
import { useList } from './list';
import { ITEMS, MATCH_OF, META, SHOPS, cheaper, fmt, fmtDate } from './data';
import { ALL, useRoute } from './route';
import { ThemeSwitch } from './theme';
import { createSearch, normalize } from './search';
import { brandOf } from './brands';

const ShopsView = lazy(() => import('./components/ShopsView').then(m => ({ default: m.ShopsView })));

const SORTS: Record<Sort, string> = { n: 'По названию', p: 'Сначала дешёвые', pd: 'Сначала дорогие', drop: 'Сильнее подешевело' };
const NAMES = ITEMS.map(x => normalize(x.name));
const HAY = ITEMS.map(x => NAMES[x.i] + ' ' + normalize(x.sub));
const search = createSearch(HAY);
const BRAND = ITEMS.map(x => brandOf(x.name));

const SHOP_LINKS: [string, string][] = [
  ['База Ваза', 'https://chelyab.baza-vaza.ru/catalog/'],
  ['Динамика 74 (белые-детали.рф)', 'https://xn----8sbbndaczvf9e5e.xn--p1ai/catalog/'],
  ['Планета Авто', 'https://chelyabinsk.planetavto.ru/'],
  ['Интерком-Л', 'https://interkom-l.ru/'],
  ['Автошоп 74', 'https://avtoshop74.ru/'],
  ['CS20', 'https://cs20.ru/'],
];

const Ext = ({ i }: { i: number }) => <a href={SHOP_LINKS[i][1]} className="underline underline-offset-2 hover:text-foreground">{SHOP_LINKS[i][0]}</a>;

function Intro({ onDrops }: { onDrops: () => void }) {
  const stale = META.shops.filter(s => s.updated && s.updated !== META.updated);
  const drops = ITEMS.filter(cheaper).length;
  return (
    <div className="mb-4">
      <h1 className="font-heading text-2xl leading-tight font-bold md:text-[28px]">Запчасти для ВАЗ 2108</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {fmt(ITEMS.length)} товаров из {SHOPS.length} магазинов Челябинска · цены на {fmtDate(META.updated)}
        {stale.length > 0 && <> ({stale.map(s => `${s.name} — на ${fmtDate(s.updated!)}`).join(', ')})</>}
        {drops > 0 && <> · <Link to={ALL} onClick={onDrops} className="font-medium text-good hover:underline">подешевело {fmt(drops)}</Link></>}
      </p>
    </div>
  );
}

export function App() {
  const { route, nav, replace } = useRoute();
  const navigate = useNavigate();
  const page: Page = route.view;
  const away = page !== 'catalog';
  const { log } = useLog();
  const due = useMemo(() => dueCount(log), [log]);
  useLogReminder();
  const { list: basket } = useList();
  const basketCount = Object.values(basket).reduce((s, q) => s + q, 0);

  const [q, setQ] = useState('');
  const [query, setQuery] = useState('');
  const [f, setF] = useState<Filters>(NO_FILTERS);
  const set = (p: Partial<Filters>) => setF(s => ({ ...s, ...p }));
  const reset = () => setF(NO_FILTERS);
  const [sort, setSort] = useState<Sort>('n');
  const headRef = useRef<HTMLElement>(null);
  const shelf = useRef({ group: null as string | null, sub: null as string | null, nav: '', compared: false });
  if (route.view === 'catalog') shelf.current = { ...shelf.current, group: route.group, sub: route.sub, nav };
  else if (route.view === 'compare') shelf.current.compared = true;
  const cat = shelf.current;

  useEffect(() => {
    const t = setTimeout(() => {
      const s = q.trim();
      if (s && !(route.view === 'catalog' && route.group === '')) {
        if (route.view === 'catalog') replace(ALL);
        else navigate(ALL);
      }
      setQuery(s);
    }, 200);
    return () => clearTimeout(t);
  }, [q]);

  useEffect(() => {
    const el = headRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => document.documentElement.style.setProperty('--th', el.offsetHeight + 'px'));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const parsed = useMemo(() => (query ? search(query) : null), [query]);

  const lo = num(f.pmin), hi = num(f.pmax);
  const core = useMemo(
    () => ITEMS.filter(x =>
      (!f.stock || x.buy) &&
      (!f.photo || x.sheet >= 0) &&
      (lo === null || x.price >= lo) &&
      (hi === null || x.price <= hi) &&
      (f.related || !x.related) &&
      (!f.multi || MATCH_OF.has(x.i)) &&
      (!f.drops || cheaper(x)) &&
      (!parsed || parsed.test(HAY[x.i]))),
    [parsed, f.stock, f.photo, f.related, f.multi, f.drops, lo, hi],
  );
  const g = cat.group, sg = cat.sub;
  const inScope = (i: number) => !g || (ITEMS[i].group === g && (!sg || ITEMS[i].sub === sg));
  const byShop = (i: number) => !f.shops.length || f.shops.includes(ITEMS[i].shop);
  const byBrand = (i: number) => !f.brands.length || f.brands.includes(BRAND[i]);
  const list = useMemo(() => core.filter(x => byShop(x.i) && byBrand(x.i)), [core, f.shops, f.brands]);
  const shopCounts = useMemo(() => {
    const c = SHOPS.map(() => 0);
    for (const x of core) if (inScope(x.i) && byBrand(x.i)) c[x.shop]++;
    return c;
  }, [core, f.brands, g, sg]);
  const brandCounts = useMemo(() => {
    const c = new Map<string, number>();
    for (const x of core) if (BRAND[x.i] && inScope(x.i) && byShop(x.i)) c.set(BRAND[x.i], (c.get(BRAND[x.i]) ?? 0) + 1);
    for (const b of f.brands) if (!c.has(b)) c.set(b, 0);
    return [...c].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [core, f.shops, f.brands, g, sg]);
  const scoped = useMemo(() => (g ? list.filter(x => inScope(x.i)).length : list.length), [list, g, sg]);

  const rank = useMemo(() => (parsed ? new Map(list.map(x => [x.i, parsed.score(HAY[x.i], NAMES[x.i])])) : null), [parsed, list]);
  const sorts = parsed ? { ...SORTS, n: 'Сначала точные' } : SORTS;
  const nFilters = activeCount(f);

  const info = parsed?.fixed ? <>Ищем «<b className="font-medium text-foreground">{parsed.fixed}</b>» · </> : null;

  return (
    <>
      <Header ref={headRef} page={page} q={q} setQ={setQ} due={due} basket={basketCount} />
      {cat.compared && <Compare hidden={route.view !== 'compare'} />}
      {route.view === 'list' && <ListView hidden={false} share={route.share} />}
      {route.view === 'log' && <LogView hidden={false} />}
      {route.view === 'shops' && (
        <Suspense fallback={<p className="mx-auto max-w-[1240px] px-5 py-10 text-muted-foreground">Загружаю карту…</p>}>
          <ShopsView hidden={false} />
        </Suspense>
      )}
      <Catalog
        list={list}
        group={cat.group}
        sub={cat.sub}
        sort={sort}
        sorts={sorts}
        onSort={setSort}
        rank={rank}
        nav={cat.nav}
        hidden={away}
        panel={<FilterPanel f={f} set={set} shopCounts={shopCounts} brandCounts={brandCounts} />}
        chips={nFilters > 0 ? <FilterChips f={f} set={set} reset={reset} /> : null}
        nFilters={nFilters}
        scoped={scoped}
        onReset={reset}
        info={info}
        intro={<Intro onDrops={() => set({ drops: true })} />}
      />
      <footer className="no-print border-t pb-20 lg:pb-0">
        <div className="mx-auto grid max-w-[1240px] gap-3 px-5 pt-5 pb-10 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-medium text-foreground">Запчасти для ВАЗ 2108 · Челябинск</span>
            <ThemeSwitch tone="light" className="xl:hidden" />
          </div>
          <p>
            Собраны из шести магазинов: <Ext i={0} />, <Ext i={1} />, <Ext i={2} />, <Ext i={3} />, <Ext i={4} /> (у него только
            запчасти) и интернет-магазин производителя <Ext i={5} /> (патрубки, пыльники, втулки, коврики и другое). Цены и
            наличие обновляются каждый день.
          </p>
          <OfflinePhotos />
          <p>
            Пометка «2108 в названии» — модель прямо указана в наименовании товара (у Интерком-Л — в названии или в
            применяемости). «Родственная модель» — в названии 2109, 21099, 2113–2115 или «Самара» без 2108: многие узлы
            подходят, но кузовные детали, двери и оптику проверяйте отдельно. Товары без модели в названии (масла, химия,
            универсальные аксессуары) сюда не попали.
          </p>
        </div>
      </footer>
      <BottomNav page={page} due={due} basket={basketCount} />
      <ScrollTop />
      <ItemDialog />
    </>
  );
}
