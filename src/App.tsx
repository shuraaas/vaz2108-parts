import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Catalog, type Sort } from './components/Catalog';
import { Compare } from './components/Compare';
import { ListView } from './components/ListView';
import { ScrollTop } from './components/ScrollTop';
import { ItemDialog } from './components/ItemDialog';
import { LogView, dueCount, useLogReminder } from './components/LogView';
import { useLog } from './service';
import { useList } from './list';
import { ShopBadge } from './components/Card';
import { ITEMS, MATCH_OF, META, SHOPS, byRank, cheaper, fmt, fmtDate, type Item } from './data';
import { Link } from 'react-router';
import { ALL, catHref, useMedia, useRoute } from './route';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { ThemeSwitch } from './theme';
import { InstallButton, OfflineBadge, OfflinePhotos } from './components/Offline';
import { createSearch, normalize } from './search';
import { brandOf } from './brands';

const ShopsView = lazy(() => import('./components/ShopsView').then(m => ({ default: m.ShopsView })));

const SORTS: Record<Sort, string> = { n: 'По названию', p: 'Сначала дешёвые', pd: 'Сначала дорогие', drop: 'Сильнее подешевело' };
const NAMES = ITEMS.map(x => normalize(x.name));
const HAY = ITEMS.map(x => NAMES[x.i] + ' ' + normalize(x.sub));
const search = createSearch(HAY);
const BRAND = ITEMS.map(x => brandOf(x.name));
const num = (s: string) => (s.trim() === '' ? null : Number(s.replace(/\s/g, '')) || 0);

const SHOP_LIST: [string, string][] = [['all', 'Все магазины'], ...SHOPS.map((s, i) => [String(i), s] as [string, string])];
const SHOP_ITEMS = Object.fromEntries(SHOP_LIST);

function Check({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: React.ReactNode }) {
  return (
    <label className="flex min-h-10 cursor-pointer items-center gap-2 text-sm">
      <Checkbox checked={checked} onCheckedChange={v => onChange(!!v)} />
      {children}
    </label>
  );
}

const SHOP_COUNTS = SHOPS.map((_, i) => ITEMS.filter(x => x.shop === i).length);

const SHOP_LINKS: [string, string][] = [
  ['База Ваза', 'https://chelyab.baza-vaza.ru/catalog/'],
  ['Динамика 74 (белые-детали.рф)', 'https://xn----8sbbndaczvf9e5e.xn--p1ai/catalog/'],
  ['Планета Авто', 'https://chelyabinsk.planetavto.ru/'],
  ['Интерком-Л', 'https://interkom-l.ru/'],
  ['Автошоп 74', 'https://avtoshop74.ru/'],
  ['CS20', 'https://cs20.ru/'],
];

function Updated({ onDrops }: { onDrops: () => void }) {
  const stale = META.shops.filter(s => s.updated && s.updated !== META.updated);
  const drops = ITEMS.filter(cheaper).length;
  return (
    <p className="-mt-3 mb-5 text-sm text-white/70 [&_b]:font-semibold [&_b]:text-white">
      Цены и наличие на <b>{fmtDate(META.updated)}</b>, обновляются каждый день
      {stale.length > 0 && <>; {stale.map(s => `${s.name} — на ${fmtDate(s.updated!)}`).join(', ')}</>}
      {drops > 0 && <>. Подешевело с прошлой проверки: <Link to={ALL} onClick={onDrops} className="text-white underline">{drops}</Link></>}
      .
    </p>
  );
}

const Ext = ({ i }: { i: number }) => <a href={SHOP_LINKS[i][1]} className="text-white underline underline-offset-2">{SHOP_LINKS[i][0]}</a>;

function Bars({ list }: { list: Item[] }) {
  const counts = new Map<string, number>();
  for (const x of list) counts.set(x.group, (counts.get(x.group) ?? 0) + 1);
  const max = Math.max(1, ...counts.values());
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-x-8 gap-y-1">
      {[...counts.keys()].sort(byRank).map(k => (
        <Link key={k} to={catHref(k)} className="group/bar grid min-h-7 grid-cols-[minmax(0,11em)_1fr_3.2em] items-center gap-2.5 rounded text-sm text-white/80 outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span className="truncate group-hover/bar:text-white group-hover/bar:underline">{k}</span>
          <i className="block h-2 rounded-full bg-gradient-to-r from-primary to-[oklch(0.72_0.18_45)] opacity-85 transition-opacity group-hover/bar:opacity-100" style={{ width: `${((counts.get(k) ?? 0) / max) * 100}%` }} />
          <em className="text-right not-italic text-white tabular-nums">{counts.get(k)}</em>
        </Link>
      ))}
    </div>
  );
}

export function App() {
  const { route, nav, replace } = useRoute();
  const compare = route.view === 'compare';
  const listView = route.view === 'list';
  const logView = route.view === 'log';
  const shopsView = route.view === 'shops';
  const away = compare || listView || logView || shopsView;
  const { log } = useLog();
  const due = useMemo(() => dueCount(log), [log]);
  useLogReminder();
  const { list: basket } = useList();
  const basketCount = Object.values(basket).reduce((s, q) => s + q, 0);
  const wide = useMedia('(min-width:901px)');

  const [q, setQ] = useState('');
  const [query, setQuery] = useState('');
  const [shop, setShop] = useState('');
  const [multi, setMulti] = useState(false);
  const [related, setRelated] = useState(true);
  const [drops, setDrops] = useState(false);
  const [stock, setStock] = useState(false);
  const [brand, setBrand] = useState('');
  const [pmin, setPmin] = useState('');
  const [pmax, setPmax] = useState('');
  const [sort, setSort] = useState<Sort>('n');
  const toolsRef = useRef<HTMLDivElement>(null);
  const shelf = useRef({ group: null as string | null, sub: null as string | null, nav: '', compared: false });
  if (route.view === 'catalog') shelf.current = { ...shelf.current, group: route.group, sub: route.sub, nav };
  else if (compare) shelf.current.compared = true;
  const cat = shelf.current;

  useEffect(() => {
    const t = setTimeout(() => {
      const s = q.trim();
      if (s && route.view === 'catalog' && route.group !== '') replace(ALL);
      setQuery(s);
    }, 200);
    return () => clearTimeout(t);
  }, [q]);

  useEffect(() => {
    const el = toolsRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => document.documentElement.style.setProperty('--th', el.offsetHeight + 'px'));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const parsed = useMemo(() => (query ? search(query) : null), [query]);

  const lo = num(pmin), hi = num(pmax);
  const filtered = shop !== '' || brand !== '' || lo !== null || hi !== null || stock || multi || drops;
  const reset = () => { setShop(''); setBrand(''); setPmin(''); setPmax(''); setStock(false); setMulti(false); setDrops(false); };
  const base = useMemo(
    () => ITEMS.filter(x =>
      (!stock || x.buy) &&
      (lo === null || x.price >= lo) &&
      (hi === null || x.price <= hi) &&
      (related || !x.related) &&
      (shop === '' || x.shop === +shop) &&
      (!multi || MATCH_OF.has(x.i)) &&
      (!drops || cheaper(x)) &&
      (!parsed || parsed.test(HAY[x.i]))),
    [parsed, shop, multi, related, drops, stock, lo, hi],
  );
  const list = useMemo(() => (brand ? base.filter(x => BRAND[x.i] === brand) : base), [base, brand]);
  const brands = useMemo(() => {
    const c = new Map<string, number>();
    for (const x of base) if (BRAND[x.i]) c.set(BRAND[x.i], (c.get(BRAND[x.i]) ?? 0) + 1);
    if (brand && !c.has(brand)) c.set(brand, 0);
    const l: [string, string][] = [['all', 'Все производители'], ...[...c].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([b, n]) => [b, `${b} · ${n}`] as [string, string])];
    return { list: l, items: Object.fromEntries(l) };
  }, [base, brand]);

  const rank = useMemo(() => (parsed ? new Map(list.map(x => [x.i, parsed.score(HAY[x.i], NAMES[x.i])])) : null), [parsed, list]);
  const sorts = parsed ? { ...SORTS, n: 'Сначала точные' } : SORTS;

  const tab = (href: string, cur: boolean, label: React.ReactNode) => (
    <Link
      to={href}
      aria-current={cur ? 'page' : undefined}
      className={cn(
        'inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 text-[15px] text-white/80 backdrop-blur transition-colors hover:border-white/35 hover:text-white',
        cur && 'border-primary bg-primary text-primary-foreground shadow-[0_4px_20px_-4px] shadow-primary/60 hover:border-primary',
      )}
    >
      {label}
    </Link>
  );

  return (
    <>
      <header className="hero no-print pt-8 pb-8 text-white">
        <div className="mx-auto max-w-[1240px] px-5">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <nav className="flex flex-wrap gap-1.5">
            {tab('/', !away, 'Каталог')}
            {tab('/compare', compare, 'Сравнение цен')}
            {tab('/log', logView, <>Журнал ТО{due > 0 && <Badge className="bg-warn text-white">{due}</Badge>}</>)}
            {tab('/shops', shopsView, 'Магазины')}
            {tab('/list', listView, <>Мой список{basketCount > 0 && <Badge className="bg-white text-primary">{basketCount}</Badge>}</>)}
          </nav>
          <div className="flex flex-wrap items-center gap-2">
            <OfflineBadge />
            <InstallButton />
            <ThemeSwitch />
          </div>
          </div>
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-white/50 uppercase">Каталог запчастей · Челябинск</p>
          <h1 className="mb-4 font-heading text-[clamp(28px,4.6vw,48px)] leading-[1.05] font-bold">
            {fmt(ITEMS.length)} товаров для{' '}
            <span className="bg-gradient-to-r from-primary to-[oklch(0.78_0.16_60)] bg-clip-text text-transparent">ВАЗ 2108</span>
          </h1>
          <p className="mb-6 max-w-[70ch] text-white/70">
            Собраны из шести магазинов: <Ext i={0} />, <Ext i={1} />, <Ext i={2} />, <Ext i={3} />, <Ext i={4} /> (у него
            только запчасти) и интернет-магазин производителя <Ext i={5} /> (патрубки, пыльники, втулки, коврики и
            другое). Отбор по названию товара. Нажмите на узел, чтобы перейти к нему.
          </p>
          <Updated onDrops={() => setDrops(true)} />
          <div className="mb-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/80">
            {SHOPS.map((s, i) => <span key={s} className="flex items-center gap-1.5"><ShopBadge shop={i} /><b className="text-white tabular-nums">{fmt(SHOP_COUNTS[i])}</b></span>)}
          </div>
          {!away && <Bars list={list} />}
        </div>
      </header>
      <div className="no-print sticky top-0 z-10 border-b bg-background/80 shadow-[0_8px_24px_-18px_rgb(0_0_0/0.5)] backdrop-blur-md backdrop-saturate-150" ref={toolsRef} id="tools" hidden={away}>
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3">
          <Input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Поиск: амортизатор, ШРУС, фара…" aria-label="Поиск по названию" className="h-10 flex-[1_1_240px] text-base md:text-base" />
          <Select items={SHOP_ITEMS} value={shop === '' ? 'all' : shop} onValueChange={v => setShop(!v || v === 'all' ? '' : String(v))}>
            <SelectTrigger className="data-[size=default]:h-10" aria-label="Магазин"><SelectValue /></SelectTrigger>
            <SelectContent>
              {SHOP_LIST.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select items={brands.items} value={brand === '' ? 'all' : brand} onValueChange={v => setBrand(!v || v === 'all' ? '' : String(v))}>
            <SelectTrigger className="data-[size=default]:h-10" aria-label="Производитель"><SelectValue /></SelectTrigger>
            <SelectContent className="max-h-80">
              {brands.list.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}
            </SelectContent>
          </Select>
          <div className="flex items-center gap-1.5" role="group" aria-label="Цена">
            <Input inputMode="numeric" value={pmin} onChange={e => setPmin(e.target.value.replace(/[^\d\s]/g, ''))} placeholder="Цена от" aria-label="Цена от" className="h-10 w-24" />
            <span className="text-muted-foreground">–</span>
            <Input inputMode="numeric" value={pmax} onChange={e => setPmax(e.target.value.replace(/[^\d\s]/g, ''))} placeholder="до, ₽" aria-label="Цена до" className="h-10 w-24" />
          </div>
          <Check checked={stock} onChange={setStock}>В наличии</Check>
          <Check checked={multi} onChange={setMulti}>Есть в нескольких магазинах</Check>
          <Check checked={drops} onChange={setDrops}>Подешевело</Check>
          <Check checked={related} onChange={setRelated}>Родственные модели (2109, 21099, 2113–2115)</Check>
          <Select items={sorts} value={sort} onValueChange={v => v && setSort(v as Sort)}>
            <SelectTrigger className="data-[size=default]:h-10" aria-label="Сортировка"><SelectValue /></SelectTrigger>
            <SelectContent>
              {Object.entries(sorts).map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}
            </SelectContent>
          </Select>
          {filtered && <Button variant="ghost" size="sm" onClick={reset}>Сбросить фильтры</Button>}
          <span className="ml-auto text-sm text-muted-foreground">
            {parsed?.fixed && <>Ищем «<b className="font-medium text-foreground">{parsed.fixed}</b>» · </>}
            Найдено {fmt(list.length)} из {fmt(ITEMS.length)}
          </span>
        </div>
      </div>
      {cat.compared && <Compare hidden={!compare} />}
      {route.view === 'list' && <ListView hidden={false} share={route.share} />}
      {logView && <LogView hidden={false} />}
      {shopsView && (
        <Suspense fallback={<p className="mx-auto max-w-[1240px] px-5 py-10 text-muted-foreground">Загружаю карту…</p>}>
          <ShopsView hidden={false} />
        </Suspense>
      )}
      <Catalog list={list} group={cat.group} sub={cat.sub} sort={sort} rank={rank} nav={cat.nav} wide={wide} hidden={away} />
      <footer className="no-print border-t">
        <div className="mx-auto max-w-[1240px] px-5 pt-5 pb-10 text-xs text-muted-foreground">
          <OfflinePhotos />
          Пометка «2108 в названии» — модель прямо указана в наименовании товара (у Интерком-Л — в названии или в
          применяемости). «Родственная модель» — в названии 2109, 21099, 2113–2115 или «Самара» без 2108: многие узлы
          подходят, но кузовные детали, двери и оптику проверяйте отдельно. Товары без модели в названии (масла, химия,
          универсальные аксессуары) сюда не попали.
        </div>
      </footer>
      <ScrollTop />
      <ItemDialog />
    </>
  );
}
