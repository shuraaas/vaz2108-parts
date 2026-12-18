import { useEffect, useMemo, useRef, useState } from 'react';
import { Catalog, type Sort } from './components/Catalog';
import { Compare } from './components/Compare';
import { ShopBadge } from './components/Card';
import { ITEMS, MATCH_OF, SHOPS, byRank, fmt, type Item } from './data';
import { catHref, parseHash, useHash, useMedia } from './route';

const SHOP_COUNTS = SHOPS.map((_, i) => ITEMS.filter(x => x.shop === i).length);

const SHOP_LINKS: [string, string][] = [
  ['База Ваза', 'https://chelyab.baza-vaza.ru/catalog/'],
  ['Динамика 74 (белые-детали.рф)', 'https://xn----8sbbndaczvf9e5e.xn--p1ai/catalog/'],
  ['Планета Авто', 'https://chelyabinsk.planetavto.ru/'],
  ['Интерком-Л', 'https://interkom-l.ru/'],
  ['Автошоп 74', 'https://avtoshop74.ru/'],
  ['CS20', 'https://cs20.ru/'],
];

const Ext = ({ i }: { i: number }) => <a href={SHOP_LINKS[i][1]}>{SHOP_LINKS[i][0]}</a>;

function Bars({ list }: { list: Item[] }) {
  const counts = new Map<string, number>();
  for (const x of list) counts.set(x.group, (counts.get(x.group) ?? 0) + 1);
  const max = Math.max(1, ...counts.values());
  return (
    <div className="bars">
      {[...counts.keys()].sort(byRank).map(k => (
        <button key={k} onClick={() => { location.hash = catHref(k); }}>
          <span>{k}</span>
          <i style={{ width: `${((counts.get(k) ?? 0) / max) * 100}%` }} />
          <em>{counts.get(k)}</em>
        </button>
      ))}
    </div>
  );
}

export function App() {
  const { hash, nav, replace } = useHash();
  const route = parseHash(hash);
  const compare = route.view === 'compare';
  const wide = useMedia('(min-width:901px)');

  const [q, setQ] = useState('');
  const [query, setQuery] = useState('');
  const [shop, setShop] = useState('');
  const [multi, setMulti] = useState(false);
  const [related, setRelated] = useState(true);
  const [sort, setSort] = useState<Sort>('n');
  const toolsRef = useRef<HTMLDivElement>(null);
  const shelf = useRef({ group: null as string | null, sub: null as string | null, nav: 0, compared: false });
  if (route.view === 'catalog') shelf.current = { ...shelf.current, group: route.group, sub: route.sub, nav };
  else shelf.current.compared = true;
  const cat = shelf.current;

  useEffect(() => {
    const t = setTimeout(() => {
      const s = q.trim().toLowerCase();
      if (s && route.view === 'catalog' && route.group !== '') replace('#all');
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

  const list = useMemo(
    () => ITEMS.filter(x =>
      (related || !x.related) &&
      (shop === '' || x.shop === +shop) &&
      (!multi || MATCH_OF.has(x.i)) &&
      (!query || x.name.toLowerCase().includes(query) || x.sub.toLowerCase().includes(query))),
    [query, shop, multi, related],
  );

  return (
    <>
      <header>
        <div className="w">
          <nav className="tabs">
            <a href="#" aria-current={compare ? undefined : 'page'}>Каталог</a>
            <a href="#compare" aria-current={compare ? 'page' : undefined}>Сравнение цен</a>
          </nav>
          <h1>{fmt(ITEMS.length)} товаров для <b>ВАЗ 2108</b></h1>
          <p className="lead">
            Собраны из шести магазинов: <Ext i={0} />, <Ext i={1} />, <Ext i={2} />, <Ext i={3} />, <Ext i={4} /> (у него
            только запчасти) и интернет-магазин производителя <Ext i={5} /> (патрубки, пыльники, втулки, коврики и
            другое). Отбор по названию товара, цены и наличие на 17–18.12.2026. Нажмите на узел, чтобы перейти к нему.
          </p>
          <div className="shops">
            {SHOPS.map((s, i) => <span key={s}><ShopBadge shop={i} /><b>{fmt(SHOP_COUNTS[i])}</b></span>)}
          </div>
          {!compare && <Bars list={list} />}
        </div>
      </header>
      <div className="tools" id="tools" ref={toolsRef} hidden={compare}>
        <div className="w">
          <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Поиск: амортизатор, ШРУС, фара…" aria-label="Поиск по названию" />
          <select value={shop} onChange={e => setShop(e.target.value)} aria-label="Магазин">
            <option value="">Все магазины</option>
            {SHOPS.map((s, i) => <option key={s} value={i}>{s}</option>)}
          </select>
          <label><input type="checkbox" checked={multi} onChange={e => setMulti(e.target.checked)} /> Есть в нескольких магазинах</label>
          <label><input type="checkbox" checked={related} onChange={e => setRelated(e.target.checked)} /> Родственные модели (2109, 21099, 2113–2115)</label>
          <select value={sort} onChange={e => setSort(e.target.value as Sort)} aria-label="Сортировка">
            <option value="n">По названию</option>
            <option value="p">Сначала дешёвые</option>
            <option value="pd">Сначала дорогие</option>
          </select>
          <span className="cnt">Найдено {fmt(list.length)} из {fmt(ITEMS.length)}</span>
        </div>
      </div>
      {cat.compared && <Compare hidden={!compare} />}
      <Catalog list={list} group={cat.group} sub={cat.sub} sort={sort} searching={!!query} nav={cat.nav} wide={wide} hidden={compare} />
      <footer>
        <div className="w">
          Пометка «2108 в названии» — модель прямо указана в наименовании товара (у Интерком-Л — в названии или в
          применяемости). «Родственная модель» — в названии 2109, 21099, 2113–2115 или «Самара» без 2108: многие узлы
          подходят, но кузовные детали, двери и оптику проверяйте отдельно. Товары без модели в названии (масла, химия,
          универсальные аксессуары) сюда не попали.
        </div>
      </footer>
    </>
  );
}
