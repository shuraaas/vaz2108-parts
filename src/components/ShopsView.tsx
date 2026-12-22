import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ClockIcon, ExternalLinkIcon, LocateFixedIcon, MapPinIcon, NavigationIcon, PhoneIcon, TruckIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { ITEMS, SHOPS, SHOP_COLORS, fmt } from '../data';
import { useOnline } from '../pwa';
import { SHOP_INFO, distanceKm, gisUrl, openState, routeUrl, weekText, type Point } from '../shops';
import { ShopBadge } from './Card';

type Spot = Point & { shop: number; key: string };

const SPOTS: Spot[] = SHOP_INFO.flatMap(s => s.points.map((p, i) => ({ ...p, shop: s.shop, key: `${s.shop}-${i}` })));
const COUNTS = SHOPS.map((_, i) => ITEMS.filter(x => x.shop === i).length);
const tel = (p: string) => 'tel:' + p.replace(/[^\d+]/g, '');

function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function Hours({ p, now }: { p: Point; now: Date }) {
  if (p.week) {
    const s = openState(p.week, now);
    return (
      <span className="flex flex-wrap items-center gap-x-2">
        <b className={s.open ? 'text-good' : 'text-muted-foreground'}>{s.text}</b>
        <span className="text-muted-foreground">{weekText(p.week)}</span>
      </span>
    );
  }
  return <span className="text-muted-foreground">{p.hours ? `Часы: ${p.hours}` : 'Часы работы уточняйте на сайте'}</span>;
}

function ShopMap({ spots, active, onPick }: { spots: Spot[]; active: string | null; onPick: (k: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const marks = useRef(new Map<string, L.CircleMarker>());

  useEffect(() => {
    const m = L.map(box.current!, { scrollWheelZoom: false, attributionControl: true }).setView([55.16, 61.4], 11);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(m);
    m.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
    map.current = m;
    const ro = new ResizeObserver(() => m.invalidateSize());
    ro.observe(box.current!);
    return () => {
      ro.disconnect();
      m.remove();
      map.current = null;
      marks.current.clear();
    };
  }, []);

  useEffect(() => {
    const m = map.current!;
    marks.current.forEach(x => x.remove());
    marks.current.clear();
    for (const s of spots) {
      const mk = L.circleMarker([s.lat, s.lon], {
        radius: s.kind ? 7 : 10,
        color: '#fff',
        weight: 2,
        fillColor: SHOP_COLORS[s.shop],
        fillOpacity: 1,
      })
        .bindTooltip(`<b>${SHOPS[s.shop]}</b><br>${s.addr}`, { direction: 'top', offset: [0, -8] })
        .on('click', () => onPick(s.key))
        .on('tooltipopen', () => marks.current.forEach((o, k) => k !== s.key && o.closeTooltip()))
        .addTo(m);
      marks.current.set(s.key, mk);
    }
    if (spots.length) m.fitBounds(L.latLngBounds(spots.map(s => [s.lat, s.lon])), { padding: [30, 30], maxZoom: 14 });
  }, [spots, onPick]);

  useEffect(() => {
    marks.current.forEach((mk, k) => {
      mk.setStyle({ weight: k === active ? 4 : 2, color: k === active ? '#111' : '#fff' });
      if (k !== active) mk.closeTooltip();
    });
    const mk = active && marks.current.get(active);
    if (mk) {
      mk.bringToFront().openTooltip();
      map.current!.panTo(mk.getLatLng());
    }
  }, [active, spots]);

  return <div ref={box} className="shop-map h-[420px] w-full overflow-hidden rounded-xl border max-sm:h-[320px]" />;
}

export function ShopsView({ hidden }: { hidden: boolean }) {
  const now = useNow();
  const online = useOnline();
  const [off, setOff] = useState<Set<number>>(new Set());
  const [openOnly, setOpenOnly] = useState(false);
  const [me, setMe] = useState<{ lat: number; lon: number } | null>(null);
  const [geoErr, setGeoErr] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const rows = useRef(new Map<string, HTMLLIElement>());

  const spots = useMemo(
    () => SPOTS.filter(s => !off.has(s.shop) && (!openOnly || (s.week && openState(s.week, now).open))),
    [off, openOnly, now],
  );
  const listed = useMemo(
    () => (me ? [...spots].sort((a, b) => distanceKm(me, a) - distanceKm(me, b)) : spots),
    [spots, me],
  );

  const pick = useMemo(() => (k: string) => {
    setActive(k);
    rows.current.get(k)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, []);

  const toggle = (i: number) => setOff(prev => {
    const n = new Set(prev);
    if (n.has(i)) n.delete(i);
    else n.add(i);
    return n;
  });

  const locate = () => {
    setGeoErr(false);
    navigator.geolocation.getCurrentPosition(
      p => setMe({ lat: p.coords.latitude, lon: p.coords.longitude }),
      () => setGeoErr(true),
      { timeout: 10000 },
    );
  };

  if (hidden) return null;
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-8">
      <h2 className="mb-1 font-heading text-2xl font-bold">Магазины на карте</h2>
      <p className="mb-5 text-muted-foreground">Где забрать запчасти в Челябинске, часы работы и как доехать.</p>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {SHOP_INFO.filter(s => s.points.length).map(s => (
          <button
            key={s.shop}
            type="button"
            aria-pressed={!off.has(s.shop)}
            onClick={() => toggle(s.shop)}
            className={cn(
              'inline-flex min-h-9 items-center gap-2 rounded-full border px-3 text-sm transition-colors',
              off.has(s.shop) ? 'text-muted-foreground opacity-60' : 'bg-card',
            )}
          >
            <span className="size-3 rounded-full ring-2 ring-background" style={{ background: SHOP_COLORS[s.shop] }} />
            {SHOPS[s.shop]}
            <span className="text-muted-foreground tabular-nums">{s.points.length}</span>
          </button>
        ))}
        <label className="ml-1 inline-flex min-h-9 cursor-pointer items-center gap-2 text-sm">
          <input type="checkbox" className="size-4 accent-primary" checked={openOnly} onChange={e => setOpenOnly(e.target.checked)} />
          Открыто сейчас
        </label>
        <Button variant="outline" size="sm" className="ml-auto" onClick={locate}>
          <LocateFixedIcon />{me ? 'Обновить моё место' : 'Ближайшие ко мне'}
        </Button>
      </div>
      {geoErr && <p className="mb-3 text-sm text-destructive">Не удалось узнать ваше местоположение. Разрешите доступ к геопозиции в браузере.</p>}
      {!online && <p className="mb-3 text-sm text-warn">Без сети карта не загрузится, но адреса и часы работы ниже доступны.</p>}

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="lg:sticky lg:top-[calc(var(--th)+16px)] lg:self-start">
          <ShopMap spots={spots} active={active} onPick={pick} />
        </div>
        <ul className="flex max-h-[70vh] flex-col gap-2 overflow-y-auto pr-1 max-lg:max-h-none">
          {listed.length === 0 && <li className="py-6 text-center text-muted-foreground">Ничего не подходит под выбранные условия.</li>}
          {listed.map(s => (
            <li
              key={s.key}
              ref={el => { if (el) rows.current.set(s.key, el); else rows.current.delete(s.key); }}
              onClick={() => setActive(s.key)}
              className={cn('cursor-pointer rounded-xl border bg-card p-3 text-sm transition-colors hover:border-primary/40', active === s.key && 'border-primary ring-1 ring-primary')}
            >
              <div className="mb-1 flex items-center gap-2">
                <ShopBadge shop={s.shop} />
                {s.kind && <span className="text-xs text-muted-foreground">{s.kind}</span>}
                {me && <span className="ml-auto text-xs font-medium tabular-nums">{distanceKm(me, s).toFixed(1).replace('.', ',')} км</span>}
              </div>
              <p className="flex items-start gap-1.5 font-medium"><MapPinIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />{s.addr}</p>
              <p className="mt-1 flex items-start gap-1.5"><ClockIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" /><Hours p={s} now={now} /></p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                {(s.phone || SHOP_INFO[s.shop].phone) && (
                  <a className="inline-flex items-center gap-1 text-primary hover:underline" href={tel(s.phone || SHOP_INFO[s.shop].phone!)} onClick={e => e.stopPropagation()}>
                    <PhoneIcon className="size-3.5" />{s.phone || SHOP_INFO[s.shop].phone}
                  </a>
                )}
                <a className="inline-flex items-center gap-1 text-primary hover:underline" href={routeUrl(s)} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}>
                  <NavigationIcon className="size-3.5" />Маршрут
                </a>
                <a className="inline-flex items-center gap-1 text-primary hover:underline" href={gisUrl(s)} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}>
                  <ExternalLinkIcon className="size-3.5" />2ГИС
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <h3 className="mt-10 mb-3 font-heading text-lg font-semibold">Все магазины</h3>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SHOP_INFO.map(s => (
          <Card key={s.shop} size="sm">
            <CardContent className="flex flex-col gap-1.5 text-sm">
              <div className="flex items-center gap-2"><ShopBadge shop={s.shop} /><span className="text-muted-foreground">{fmt(COUNTS[s.shop])} товаров в каталоге</span></div>
              <p>{s.about}</p>
              <p className="text-muted-foreground">
                {s.remote ? <span className="inline-flex items-start gap-1.5"><TruckIcon className="mt-0.5 size-4 shrink-0" />{s.remote}</span> : `${s.points.length} ${s.points.length === 1 ? 'адрес' : s.points.length < 5 ? 'адреса' : 'адресов'} в Челябинске`}
              </p>
              <div className="flex flex-wrap gap-x-4">
                {s.phone && <a className="text-primary hover:underline" href={tel(s.phone)}>{s.phone}</a>}
                <a className="text-primary hover:underline" href={s.site} target="_blank" rel="noreferrer">Контакты на сайте</a>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
