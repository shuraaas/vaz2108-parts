import { useMemo, useState, type ReactNode } from 'react';
import { MinusIcon, PlusIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { BY_ID, ITEMS, MATCH_OF, SHOPS, fmt, plural, type Item } from '../data';
import { KITS, resolve, type Kit, type Tier } from '../kits';
import { decodeList, encodeList, useList } from '../list';
import { useHref, useNavigate } from 'react-router';
import { ShopBadge } from './Card';

const total = (picks: { units: number; item: Item | null }[]) => picks.reduce((s, p) => s + (p.item ? p.item.price * p.units : 0), 0);

function cheaperTwin(x: Item): Item | null {
  const g = MATCH_OF.get(x.i);
  if (!g) return null;
  const best = g.map(i => ITEMS[i]).filter(y => y.buy && y.price > 0 && y.price < x.price).sort((a, b) => a.price - b.price)[0];
  return best ?? null;
}

const H2 = ({ children, className }: { children: ReactNode; className?: string }) => (
  <h2 className={cn('mb-2.5 font-heading text-2xl font-semibold md:text-[28px]', className)}>{children}</h2>
);

function KitCard({ kit }: { kit: Kit }) {
  const { add } = useList();
  const [done, setDone] = useState<Tier | null>(null);
  const tiers = useMemo(() => ({ budget: resolve(kit, 'budget'), good: resolve(kit, 'good') }), [kit]);
  const missing = tiers.budget.filter(p => !p.item).length;
  const put = (t: Tier) => {
    add(tiers[t].filter(p => p.item).map(p => [p.item!.id, p.units]));
    setDone(t);
  };
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{kit.title}</CardTitle>
        <CardDescription>
          {kit.positions.length} {plural(kit.positions.length, 'позиция', 'позиции', 'позиций')}. {kit.note}
          {missing > 0 && ` Не нашлось в наличии: ${missing}.`}
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="lg" className="h-10" onClick={() => put('budget')}>Бюджетно · <b>{fmt(total(tiers.budget))} ₽</b></Button>
          <Button variant="outline" size="lg" className="h-10" onClick={() => put('good')}>Надёжные марки · <b>{fmt(total(tiers.good))} ₽</b></Button>
        </div>
        {done && <p className="text-sm text-good">Добавлено в список: {done === 'budget' ? 'бюджетный' : 'с надёжными марками'} вариант.</p>}
        <Collapsible>
          <CollapsibleTrigger render={<Button variant="link" className="h-auto px-0" />}>Показать состав</CollapsibleTrigger>
          <CollapsibleContent>
            <Table className="mt-2">
              <TableHeader>
                <TableRow><TableHead>Позиция</TableHead><TableHead>Бюджетно</TableHead><TableHead>Надёжные марки</TableHead></TableRow>
              </TableHeader>
              <TableBody>
                {kit.positions.map((p, i) => (
                  <TableRow key={p.title}>
                    <TableCell className="whitespace-normal">{p.title}{p.qty > 1 && <small className="text-muted-foreground"> × {p.qty}</small>}</TableCell>
                    {(['budget', 'good'] as Tier[]).map(t => {
                      const pick = tiers[t][i], x = pick.item;
                      return (
                        <TableCell key={t} className="min-w-56 whitespace-normal align-top">
                          {x ? (
                            <a href={x.url} target="_blank" rel="noopener" title={x.name} className="group/k">
                              <ShopBadge shop={x.shop} /> <b className="tabular-nums">{fmt(x.price)} ₽</b>{pick.units > 1 && ` × ${pick.units}`}
                              <small className="mt-0.5 block text-xs text-muted-foreground group-hover/k:underline">{x.name}</small>
                            </a>
                          ) : <span className="text-muted-foreground">нет в наличии</span>}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  );
}

export function ListView({ hidden, share }: { hidden: boolean; share: string | null }) {
  const { list, set, add, replace, clear } = useList();
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const shareHref = useHref('/list?share=' + encodeList(list));
  const rows = Object.entries(list).map(([id, qty]) => ({ item: BY_ID.get(id)!, qty })).filter(r => r.item);
  const sum = rows.reduce((s, r) => s + r.item.price * r.qty, 0);
  const byShop = SHOPS.map((_, i) => rows.filter(r => r.item.shop === i).reduce((s, r) => s + r.item.price * r.qty, 0));
  const swaps = rows.map(r => ({ r, twin: cheaperTwin(r.item) })).filter(s => s.twin);
  const saving = swaps.reduce((s, x) => s + (x.r.item.price - x.twin!.price) * x.r.qty, 0);
  const shared = share ? decodeList(share) : [];

  const copy = async () => {
    const url = new URL(shareHref, location.href).href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      prompt('Скопируйте ссылку', url);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-7 pb-16" hidden={hidden}>
      {shared.length > 0 && (
        <Card className="no-print mb-5 ring-primary">
          <CardContent className="flex flex-wrap items-center gap-2">
            <p className="mr-3">По ссылке пришёл список: {shared.length} {plural(shared.length, 'позиция', 'позиции', 'позиций')}.</p>
            <Button onClick={() => { add(shared); navigate('/list', { replace: true }); }}>Добавить к моему списку</Button>
            <Button variant="outline" onClick={() => { clear(); add(shared); navigate('/list', { replace: true }); }}>Заменить мой список</Button>
          </CardContent>
        </Card>
      )}
      <H2>Мой список</H2>
      {rows.length === 0 ? (
        <p className="mb-4 max-w-[75ch] text-muted-foreground">Список пуст. Добавляйте товары кнопкой «В список» на карточке или возьмите готовый набор ниже.</p>
      ) : (
        <>
          <div className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
            <Table>
              <TableHeader>
                <TableRow><TableHead>Товар</TableHead><TableHead>Цена</TableHead><TableHead>Кол-во</TableHead><TableHead>Сумма</TableHead><TableHead className="no-print" /></TableRow>
              </TableHeader>
              <TableBody>
                {rows.map(({ item, qty }) => {
                  const twin = cheaperTwin(item);
                  return (
                    <TableRow key={item.id} className={cn(!item.buy && 'opacity-70')}>
                      <TableCell className="min-w-72 whitespace-normal">
                        <ShopBadge shop={item.shop} /> <a href={item.url} target="_blank" rel="noopener" className="hover:underline">{item.name}</a>
                        {!item.buy && <small className="mt-1 block text-xs text-muted-foreground">сейчас нет в наличии</small>}
                        {twin && (
                          <small className="no-print mt-1 block text-xs text-good">
                            В «{SHOPS[twin.shop]}» дешевле на {fmt(item.price - twin.price)} ₽{' '}
                            <Button variant="link" size="xs" className="h-auto px-0" onClick={() => replace(item.id, twin.id)}>заменить</Button>
                          </small>
                        )}
                      </TableCell>
                      <TableCell className="tabular-nums">{fmt(item.price)} ₽</TableCell>
                      <TableCell>
                        <span className="inline-flex items-center rounded-lg border">
                          <Button variant="ghost" size="icon" className="no-print" onClick={() => set(item.id, qty - 1)} aria-label="Меньше"><MinusIcon /></Button>
                          <b className="min-w-6 text-center">{qty}</b>
                          <Button variant="ghost" size="icon" className="no-print" onClick={() => set(item.id, qty + 1)} aria-label="Больше"><PlusIcon /></Button>
                        </span>
                      </TableCell>
                      <TableCell className="tabular-nums"><b>{fmt(item.price * qty)} ₽</b></TableCell>
                      <TableCell className="no-print">
                        <Button variant="link" size="sm" className="px-0 text-muted-foreground" onClick={() => set(item.id, 0)} aria-label={`Убрать ${item.name}`}>убрать</Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
          <div className="mt-4 grid gap-3">
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {byShop.map((s, i) => s > 0 && <span key={i}><ShopBadge shop={i} /> {fmt(s)} ₽</span>)}
            </div>
            <p className="text-xl">Итого: <b className="font-heading text-3xl">{fmt(sum)} ₽</b></p>
            <div className="no-print flex flex-wrap gap-2">
              {swaps.length > 0 && <Button size="lg" className="h-10" onClick={() => swaps.forEach(s => replace(s.r.item.id, s.twin!.id))}>Заменить на более дешёвые · −{fmt(saving)} ₽</Button>}
              <Button variant="outline" size="lg" className="h-10" onClick={copy}>{copied ? 'Ссылка скопирована' : 'Поделиться ссылкой'}</Button>
              <Button variant="outline" size="lg" className="h-10" onClick={() => print()}>Распечатать</Button>
              <Button variant="outline" size="lg" className="h-10" onClick={() => confirm('Очистить список?') && clear()}>Очистить</Button>
            </div>
          </div>
        </>
      )}
      <div className="no-print">
        <H2 className="mt-10">Готовые наборы</H2>
        <p className="mb-4 max-w-[75ch] text-muted-foreground">
          Позиции подбираются по текущим ценам: в бюджетном варианте самое дешёвое в наличии, во втором — самое дешёвое из
          известных марок. Перед покупкой сверьте артикулы.
        </p>
        <div className="grid gap-3.5">{KITS.map(k => <KitCard key={k.id} kit={k} />)}</div>
      </div>
    </section>
  );
}
