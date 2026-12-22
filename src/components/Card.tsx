import { memo } from 'react';
import { MinusIcon, PlusIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card as UiCard } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { ITEMS, MATCH_OF, SHOPS, SHOP_COLORS, fmt, type Item } from '../data';
import { Link } from 'react-router';
import { photoUrl } from '../pwa';
import { useList } from '../list';
import { ItemLink } from './ItemDialog';

const T = 128;

export const ShopBadge = ({ shop, className }: { shop: number; className?: string }) => (
  <Badge variant="outline" className={cn('gap-1.5 bg-card font-normal text-muted-foreground', className)}>
    <span className="size-1.5 rounded-full" style={{ background: SHOP_COLORS[shop] }} />
    {SHOPS[shop]}
  </Badge>
);

export function Photo({ item, scale = 1, className }: { item: Item; scale?: number; className?: string }) {
  const size = { width: T * scale, height: T * scale };
  if (item.sheet < 0) {
    return <div className={cn("mx-auto grid place-items-center rounded-md text-xs text-muted-foreground", className)} style={size}>нет фото</div>;
  }
  return (
    <div className={cn("mx-auto overflow-hidden rounded-md bg-white", className)} style={size}>
      <div
        className="bg-no-repeat"
        style={{
          width: T,
          height: T,
          transform: scale === 1 ? undefined : `scale(${scale})`,
          transformOrigin: "0 0",
          backgroundImage: `url(${photoUrl(item.sheet)})`,
          backgroundPosition: `${-(item.cell % 10) * T}px ${-Math.floor(item.cell / 10) * T}px`,
        }}
      />
    </div>
  );
}

export function Delta({ item }: { item: Item }) {
  if (!item.prev || item.prev === item.price) return null;
  const down = item.price < item.prev;
  return (
    <span className={cn('text-xs font-semibold whitespace-nowrap tabular-nums', down ? 'text-good' : 'text-destructive')} title={`Было ${fmt(item.prev)} ₽`}>
      {down ? '↓' : '↑'} {fmt(Math.abs(item.price - item.prev))} ₽
    </span>
  );
}

function Tag({ item }: { item: Item }) {
  if (!item.related && item.buy) return null;
  return (
    <span className="flex flex-wrap gap-1">
      {item.related && <Badge variant="outline" className="text-warn">родственная</Badge>}
      {!item.buy && <Badge variant="secondary">нет в наличии</Badge>}
    </span>
  );
}

function Prices({ item, group }: { item: Item; group: number[] }) {
  const offers = group.map(j => ITEMS[j]).sort((a, b) => a.price - b.price);
  const low = offers[0].price;
  return (
    <ul className="grid gap-1 border-t border-dashed pt-2">
      {offers.map(o => (
        <li key={o.i} className="grid grid-cols-[1fr_auto] items-center gap-1">
          <a
            className={cn(
              'flex min-h-8 items-center justify-between gap-1.5 rounded-md px-1.5 py-1 text-xs hover:bg-muted',
              o.price === low && 'bg-good-bg',
              o.i === item.i && 'ring-1 ring-border',
            )}
            href={o.url}
            target="_blank"
            rel="noopener"
            title={o.name}
          >
            <ShopBadge shop={o.shop} className="h-4 px-1.5 text-[10px]" />
            <b className={cn('text-sm tabular-nums', o.price === low && 'text-good')}>
              {fmt(o.price)} ₽{o.price === low && <span className="text-[11px]"> дешевле</span>}
            </b>
          </a>
          <Delta item={o} />
        </li>
      ))}
    </ul>
  );
}

export function AddButton({ item }: { item: Item }) {
  const { list, set } = useList();
  const q = list[item.id] ?? 0;
  if (!q) {
    return <Button variant="outline" size="sm" className="mt-auto w-full" onClick={() => set(item.id, 1)}>В список</Button>;
  }
  return (
    <div className="mt-auto flex items-center justify-between rounded-lg border bg-muted">
      <Button variant="ghost" size="icon" onClick={() => set(item.id, q - 1)} aria-label="Меньше"><MinusIcon /></Button>
      <Link to="/list" className="text-xs font-medium hover:underline">в списке: {q}</Link>
      <Button variant="ghost" size="icon" onClick={() => set(item.id, q + 1)} aria-label="Больше"><PlusIcon /></Button>
    </div>
  );
}

export const Card = memo(function Card({ item }: { item: Item }) {
  const group = MATCH_OF.get(item.i);
  return (
    <UiCard size="sm" className={cn('px-(--card-spacing) shadow-xs transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:ring-primary/50', group && 'ring-good/40')}>
      <ItemLink item={item} className="group/link flex flex-1 flex-col gap-2">
        <ShopBadge shop={item.shop} />
        <div className="rounded-lg bg-photo p-2"><Photo item={item} /></div>
        <span className="flex-1 leading-snug group-hover/link:underline">{item.name}</span>
      </ItemLink>
      {group ? (
        <>
          <Tag item={item} />
          <Prices item={item} group={group} />
        </>
      ) : (
        <div className="flex flex-wrap items-baseline justify-between gap-1.5">
          <a href={item.url} target="_blank" rel="noopener" className="hover:underline">
            <b className="font-heading text-[15px] font-semibold tabular-nums">{item.price ? `${fmt(item.price)} ₽` : 'цена по запросу'}</b>
          </a>
          <Delta item={item} />
          <Tag item={item} />
        </div>
      )}
      <AddButton item={item} />
    </UiCard>
  );
});
