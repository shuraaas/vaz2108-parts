import { useMemo, useState, type ReactNode } from 'react';
import { ChevronDownIcon, SearchIcon, XIcon } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { SHOPS, SHOP_COLORS, fmt } from '../data';

export type Filters = {
  shops: number[];
  brands: string[];
  pmin: string;
  pmax: string;
  stock: boolean;
  photo: boolean;
  multi: boolean;
  drops: boolean;
  related: boolean;
};

export const NO_FILTERS: Filters = { shops: [], brands: [], pmin: '', pmax: '', stock: false, photo: false, multi: false, drops: false, related: true };

export const num = (s: string) => (s.trim() === '' ? null : Number(s.replace(/\s/g, '')) || 0);

export const activeCount = (f: Filters) =>
  f.shops.length + f.brands.length + +(num(f.pmin) !== null) + +(num(f.pmax) !== null) + +f.stock + +f.photo + +f.multi + +f.drops + +!f.related;

const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]);

type Set = (p: Partial<Filters>) => void;

function Section({ title, n = 0, children }: { title: string; n?: number; children: ReactNode }) {
  const [open, setOpen] = useState(n > 0);
  return (
    <section className="border-b last:border-0">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="group/sec -mx-1.5 my-0.5 flex min-h-10 w-[calc(100%+0.75rem)] cursor-pointer items-center gap-2 rounded-md px-1.5 py-2.5 text-left text-sm font-semibold transition-colors hover:bg-muted">
        <span className="flex-1">{title}</span>
        {n > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1.5 text-[11px] font-semibold text-primary-foreground tabular-nums">{n}</span>}
        <ChevronDownIcon className={cn('size-4 text-muted-foreground transition-transform duration-300 group-hover/sec:text-foreground', open && 'rotate-180')} />
      </button>
      <div className={cn('grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none', open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')} inert={!open}>
        <div className="-mx-1.5 min-h-0 overflow-hidden px-1.5">
          <div className="pt-2 pb-4">{children}</div>
        </div>
      </div>
    </section>
  );
}

function Row({ checked, onChange, n, children }: { checked: boolean; onChange: (v: boolean) => void; n?: number; children: ReactNode }) {
  const off = n === 0 && !checked;
  return (
    <label className={cn('flex min-h-9 cursor-pointer items-center gap-2.5 rounded-md px-1.5 py-1 text-sm transition-colors hover:bg-muted', off && 'opacity-45')}>
      <Checkbox checked={checked} onCheckedChange={v => onChange(!!v)} />
      <span className="flex min-w-0 flex-1 items-center gap-2">{children}</span>
      {n !== undefined && <em className="text-xs not-italic text-muted-foreground tabular-nums">{fmt(n)}</em>}
    </label>
  );
}

const TOP = 8;

export function FilterPanel({ f, set, shopCounts, brandCounts }: { f: Filters; set: Set; shopCounts: number[]; brandCounts: [string, number][] }) {
  const [bq, setBq] = useState('');
  const [all, setAll] = useState(false);
  const brands = useMemo(() => {
    const q = bq.trim().toLowerCase();
    const l = brandCounts.filter(([b]) => !q || b.toLowerCase().includes(q));
    return [...l.filter(([b]) => f.brands.includes(b)), ...l.filter(([b]) => !f.brands.includes(b))];
  }, [brandCounts, bq, f.brands]);
  const shown = all || bq ? brands : brands.slice(0, Math.max(TOP, f.brands.length));

  return (
    <div>
      <Section title="Цена, ₽" n={+(num(f.pmin) !== null) + +(num(f.pmax) !== null)}>
        <div className="flex items-center gap-2">
          <Input inputMode="numeric" value={f.pmin} onChange={e => set({ pmin: e.target.value.replace(/[^\d\s]/g, '') })} placeholder="от" aria-label="Цена от" className="h-9" />
          <span className="text-muted-foreground">–</span>
          <Input inputMode="numeric" value={f.pmax} onChange={e => set({ pmax: e.target.value.replace(/[^\d\s]/g, '') })} placeholder="до" aria-label="Цена до" className="h-9" />
        </div>
      </Section>
      <Section title="Магазин" n={f.shops.length}>
        {SHOPS.map((s, i) => (
          <Row key={s} checked={f.shops.includes(i)} onChange={() => set({ shops: toggle(f.shops, i) })} n={shopCounts[i]}>
            <span className="size-2.5 flex-none rounded-full" style={{ background: SHOP_COLORS[i] }} />
            <span className="truncate">{s}</span>
          </Row>
        ))}
      </Section>
      <Section title="Производитель" n={f.brands.length}>
        {brandCounts.length > TOP && (
          <div className="relative mb-1.5">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={bq} onChange={e => setBq(e.target.value)} placeholder="Найти производителя" aria-label="Найти производителя" className="h-9 pl-8" />
          </div>
        )}
        <div className={cn(shown.length > TOP && 'max-h-72 overflow-y-auto overscroll-contain pr-1 [scrollbar-width:thin]')}>
          {shown.map(([b, n]) => (
            <Row key={b} checked={f.brands.includes(b)} onChange={() => set({ brands: toggle(f.brands, b) })} n={n}>
              <span className="truncate">{b}</span>
            </Row>
          ))}
        </div>
        {!shown.length && <p className="px-1.5 py-1 text-sm text-muted-foreground">Не нашлось</p>}
        {!bq && brands.length > TOP && (
          <button type="button" onClick={() => setAll(!all)} className="mt-1 cursor-pointer px-1.5 text-sm text-primary hover:underline">
            {all ? 'Свернуть' : `Показать все (${brands.length})`}
          </button>
        )}
      </Section>
      <Section title="Дополнительно" n={+f.stock + +f.photo + +f.drops + +f.multi + +!f.related}>
        <Row checked={f.stock} onChange={v => set({ stock: v })}>В наличии</Row>
        <Row checked={f.photo} onChange={v => set({ photo: v })}>С фото</Row>
        <Row checked={f.drops} onChange={v => set({ drops: v })}>Подешевело</Row>
        <Row checked={f.multi} onChange={v => set({ multi: v })}>Есть в нескольких магазинах</Row>
        <Row checked={f.related} onChange={v => set({ related: v })}>
          <span>Родственные модели <span className="text-muted-foreground">2109, 21099, 2113–2115</span></span>
        </Row>
      </Section>
    </div>
  );
}

function Chip({ onRemove, children }: { onRemove: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onRemove} className="inline-flex h-8 flex-none cursor-pointer items-center gap-1.5 rounded-full border bg-card pr-2 pl-3 text-[13px] transition-colors hover:border-primary/50">
      {children}
      <XIcon className="size-3.5 text-muted-foreground" />
    </button>
  );
}

export function FilterChips({ f, set, reset }: { f: Filters; set: Set; reset: () => void }) {
  const lo = num(f.pmin), hi = num(f.pmax);
  const chips: ReactNode[] = [
    ...f.shops.map(i => <Chip key={'s' + i} onRemove={() => set({ shops: toggle(f.shops, i) })}><span className="size-2 rounded-full" style={{ background: SHOP_COLORS[i] }} />{SHOPS[i]}</Chip>),
    ...f.brands.map(b => <Chip key={'b' + b} onRemove={() => set({ brands: toggle(f.brands, b) })}>{b}</Chip>),
    lo !== null && <Chip key="lo" onRemove={() => set({ pmin: '' })}>от {fmt(lo)} ₽</Chip>,
    hi !== null && <Chip key="hi" onRemove={() => set({ pmax: '' })}>до {fmt(hi)} ₽</Chip>,
    f.stock && <Chip key="st" onRemove={() => set({ stock: false })}>В наличии</Chip>,
    f.photo && <Chip key="ph" onRemove={() => set({ photo: false })}>С фото</Chip>,
    f.drops && <Chip key="dr" onRemove={() => set({ drops: false })}>Подешевело</Chip>,
    f.multi && <Chip key="mu" onRemove={() => set({ multi: false })}>В нескольких магазинах</Chip>,
    !f.related && <Chip key="re" onRemove={() => set({ related: true })}>Без родственных моделей</Chip>,
  ].filter(Boolean);
  if (!chips.length) return null;
  return (
    <div className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-wrap">
      {chips}
      <button type="button" onClick={reset} className="h-8 flex-none cursor-pointer px-2 text-[13px] text-primary hover:underline">Сбросить всё</button>
    </div>
  );
}
