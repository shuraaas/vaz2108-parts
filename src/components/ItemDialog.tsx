import { useMemo } from 'react';
import { Link, useLocation, useNavigate, type Location } from 'react-router';
import { ExternalLinkIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { BY_ID, HISTORY, ITEMS, MATCH_OF, META, SHOPS, fmt, fmtDate, type Item } from '../data';
import { catHref } from '../route';
import { brandOf } from '../brands';
import { related } from '../related';
import { AddButton, Delta, Photo, ShopBadge } from './Card';
import { PriceChart, type Series } from './PriceChart';

export const ITEM_PARAM = 'item';

export function itemLink(location: Location, id: string) {
  const sp = new URLSearchParams(location.search);
  sp.set(ITEM_PARAM, id);
  return { to: { pathname: location.pathname, search: '?' + sp }, state: { item: true } };
}

export function ItemLink({ item, className, children, replace }: { item: Item; className?: string; children: React.ReactNode; replace?: boolean }) {
  const location = useLocation();
  const { to, state } = itemLink(location, item.id);
  return <Link to={to} state={replace ? location.state : state} replace={replace} className={className} preventScrollReset>{children}</Link>;
}

function History({ offers }: { offers: Item[] }) {
  const series: Series[] = offers
    .map((o, k) => ({ label: SHOPS[o.shop], color: `var(--viz-${k + 1})`, points: HISTORY[o.i] ?? [] }))
    .filter(s => s.points.length > 1);
  if (!series.length) {
    const first = META.shops.map(s => s.updated).filter(Boolean).sort()[0] ?? META.updated;
    return (
      <p className="rounded-lg bg-muted/60 px-3 py-2.5 text-sm text-muted-foreground">
        Цена не менялась с начала наблюдений ({fmtDate(first)}). График появится, как только она изменится в каком-нибудь магазине.
      </p>
    );
  }
  return <PriceChart series={series} />;
}

function Body({ item }: { item: Item }) {
  const offers = useMemo(() => (MATCH_OF.get(item.i) ?? [item.i]).map(j => ITEMS[j]).sort((a, b) => a.price - b.price), [item]);
  const near = useMemo(() => related(item), [item]);
  const brand = brandOf(item.name);
  const low = offers[0].price;
  const many = offers.length > 1;

  return (
    <>
      <DialogTitle>{item.name}</DialogTitle>
      <DialogDescription className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
        <Link to={catHref(item.group)} className="hover:underline">{item.group}</Link>
        <span aria-hidden>›</span>
        <Link to={catHref(item.group, item.sub)} className="hover:underline">{item.sub}</Link>
        {brand && <Badge variant="outline">{brand}</Badge>}
        {item.related && <Badge variant="outline" className="text-warn">родственная модель</Badge>}
      </DialogDescription>

      <div className="mt-5 grid gap-5 sm:grid-cols-[auto_1fr]">
        <div className="rounded-xl bg-photo p-3"><Photo item={item} scale={1.5} /></div>
        <div className="grid content-start gap-3">
          <h3 className="text-sm font-medium text-muted-foreground">
            {many ? `Предложения в ${offers.length} магазинах` : 'Предложение'}
          </h3>
          <ul className="grid gap-1.5">
            {offers.map((o, k) => (
              <li key={o.i} className={cn('flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg px-3 py-2 ring-1 ring-border', many && o.price === low && 'bg-good-bg ring-good/40')}>
                {many && <span className="size-2.5 shrink-0 rounded-full" style={{ background: `var(--viz-${k + 1})` }} aria-hidden />}
                <ShopBadge shop={o.shop} />
                <b className={cn('font-heading tabular-nums', many && o.price === low && 'text-good')}>
                  {o.price ? `${fmt(o.price)} ₽` : 'цена по запросу'}
                </b>
                <Delta item={o} />
                {!o.buy && <Badge variant="secondary">нет в наличии</Badge>}
                {many && o.price === low && <span className="text-xs text-good">дешевле всех</span>}
                <a href={o.url} target="_blank" rel="noopener" className="ml-auto inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground hover:underline">
                  в магазин <ExternalLinkIcon className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
          <div className="max-w-60"><AddButton item={offers[0]} /></div>
        </div>
      </div>

      <section className="mt-6">
        <h3 className="mb-2 text-sm font-medium text-muted-foreground">История цены</h3>
        <History offers={offers} />
      </section>

      {near.length > 0 && (
        <section className="mt-6">
          <h3 className="mb-2 text-sm font-medium text-muted-foreground">Похожие запчасти</h3>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {near.map(x => (
              <li key={x.i}>
                <ItemLink item={x} replace className="flex h-full gap-2.5 rounded-lg p-2 ring-1 ring-border transition hover:bg-muted">
                  <Photo item={x} scale={0.4} className="mx-0 shrink-0" />
                  <span className="grid content-start gap-1 text-xs leading-snug">
                    <span className="line-clamp-3">{x.name}</span>
                    <b className="text-sm tabular-nums">{fmt(x.price)} ₽</b>
                  </span>
                </ItemLink>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

export function ItemDialog() {
  const location = useLocation();
  const navigate = useNavigate();
  const id = new URLSearchParams(location.search).get(ITEM_PARAM);
  const item = id ? BY_ID.get(id) : undefined;

  const close = () => {
    if ((location.state as { item?: boolean } | null)?.item) {
      navigate(-1);
      return;
    }
    const sp = new URLSearchParams(location.search);
    sp.delete(ITEM_PARAM);
    const s = sp.toString();
    navigate({ pathname: location.pathname, search: s ? '?' + s : '' }, { replace: true, preventScrollReset: true });
  };

  return (
    <Dialog open={!!item} onOpenChange={open => !open && close()}>
      <DialogContent>{item && <Body key={item.id} item={item} />}</DialogContent>
    </Dialog>
  );
}
