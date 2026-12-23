import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowRightIcon, ChevronRightIcon, EyeIcon, EyeOffIcon, GaugeIcon, MaximizeIcon, MinimizeIcon, MinusIcon, PlusIcon, Rotate3dIcon, RotateCcwIcon, TriangleAlertIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { fmt, plural } from '../data';
import { catHref } from '../route';
import bodyUrl from '../scene/body.bin?url';
import { buildCar, type LampId } from '../scene/car';
import { decodeShell } from '../scene/shell';
import { createStage, type Events, type OpenId, type Stage } from '../scene/stage';
import { LAYERS, NODES, layerOf, parsePick, type LayerId, type NodeId, type PickKey, type SchemeNode } from '../scheme';

type Props = { countOf: (group: string, sub?: string) => number; onClose: () => void; onFail: () => void };

const shell = await fetch(bodyUrl).then(r => {
  if (!r.ok) throw new Error(`body ${r.status}`);
  return r.arrayBuffer();
}).then(decodeShell);

const BY_ID = Object.fromEntries(NODES.map(n => [n.id, n])) as Record<NodeId, SchemeNode>;
const pill = 'inline-flex h-[38px] flex-none cursor-pointer items-center gap-1.5 rounded-full border px-3 text-sm text-muted-foreground transition-colors hover:text-foreground';

const Glyph = ({ d: path }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={path} />
  </svg>
);
const LAMPS: { id: LampId; label: string; icon: ReactNode }[] = [
  { id: 'hazard', label: 'Аварийка', icon: <TriangleAlertIcon /> },
  { id: 'position', label: 'Габариты', icon: <Glyph d="M10 7v10a5 5 0 0 1 0-10ZM14 7v10a5 5 0 0 0 0-10ZM1 12h1M2 5l1 1M2 19l1-1M23 12h-1M22 5l-1 1M22 19l-1-1" /> },
  { id: 'beam', label: 'Фары', icon: <Glyph d="M13 5v14c5 0 8-3 8-7s-3-7-8-7ZM9 6 3 8M9 10l-6 2M9 14l-6 2M9 18l-6 2" /> },
  { id: 'dash', label: 'Подсветка приборов', icon: <GaugeIcon /> },
];
const OPENS: { id: OpenId; label: string; icon: ReactNode }[] = [
  { id: 'doors', label: 'двери', icon: <Glyph d="m4 12 6-8h10v16H7a3 3 0 0 0-3-3ZM4 12h16M15 15.5h2" /> },
  { id: 'hood', label: 'капот', icon: <Glyph d="M2 18v-4h6l3-5h7l4 5v4ZM8 14 3 6" /> },
  { id: 'hatch', label: 'багажник', icon: <Glyph d="M22 18H2v-4l5-1 3-5h5l3 5h4ZM15 8l6-4" /> },
];

export default function Car3D({ countOf, onClose, onFail }: Props) {
  const [car] = useState(() => buildCar(shell));
  const [off, setOff] = useState<LayerId[]>([]);
  const [xray, setXray] = useState(false);
  const [solo, setSolo] = useState(false);
  const [lamps, setLamps] = useState<LampId[]>([]);
  const [opens, setOpens] = useState<OpenId[]>([]);
  const [hot, setHot] = useState<PickKey | null>(null);
  const [onModel, setOnModel] = useState(false);
  const [picked, setPicked] = useState<PickKey | null>(null);
  const [opened, setOpened] = useState<NodeId | null>(null);
  const [full, setFull] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const tree = useRef<HTMLDivElement>(null);
  const stage = useRef<Stage | null>(null);

  const infoOf = (key: PickKey) => {
    const { node, detail } = parsePick(key);
    const n = BY_ID[node], d = detail === null ? null : car[node][detail];
    const group = d?.group ?? n.group, sub = d?.sub ?? n.sub;
    return { node: n, name: d?.name ?? n.label, detail: d, href: catHref(group, sub), count: countOf(group, sub) };
  };

  const pick = (key: PickKey | null) => {
    setPicked(key);
    if (!key) return setSolo(false);
    const { node } = parsePick(key);
    setOpened(node);
    setOff(o => o.filter(x => x !== layerOf(node).id));
  };
  const choose = (key: PickKey) => {
    const next = picked === key ? null : key;
    pick(next);
    if (next) stage.current?.focus(next);
  };
  const toggleLayer = (id: LayerId) => {
    setOff(o => (o.includes(id) ? o.filter(x => x !== id) : [...o, id]));
    setSolo(false);
    if (picked && layerOf(parsePick(picked).node).id === id) setPicked(null);
  };
  const toggleLamp = (id: LampId) => {
    if (id === 'dash' && !lamps.includes(id)) {
      setOff(o => o.filter(x => x !== 'salon'));
      stage.current?.sit();
    }
    setLamps(on => {
      if (!on.includes(id)) return id === 'beam' && !on.includes('position') ? [...on, 'position', id] : [...on, id];
      return on.filter(x => x !== id && !(id === 'position' && x === 'beam'));
    });
  };
  const reset = () => {
    pick(null);
    setOff([]);
    setXray(false);
    stage.current?.focus(null);
  };

  const events = useRef<Events>(null!);
  events.current = {
    onHover: key => {
      setHot(key);
      setOnModel(!!key);
    },
    onPoint: (x, y) => {
      const r = host.current!.getBoundingClientRect();
      if (tip.current) tip.current.style.transform = `translate(${Math.min(x - r.left + 14, r.width - 230)}px, ${Math.max(y - r.top - 40, 0)}px)`;
    },
    onPick: pick,
    onFail,
  };

  useEffect(() => {
    try {
      stage.current = createStage(host.current!, car, () => events.current);
    } catch {
      host.current?.replaceChildren();
      onFail();
    }
    return () => {
      stage.current?.dispose();
      stage.current = null;
    };
  }, []);

  useEffect(() => stage.current?.show({ off, xray, solo, hot, picked, lamps, open: opens }), [off, xray, solo, hot, picked, lamps, opens]);

  useEffect(() => {
    if (!full) return;
    const el = root.current!;
    const before = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    el.requestFullscreen?.().catch(() => {});
    const onChange = () => {
      if (!document.fullscreenElement) setFull(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFull(false);
    };
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = before;
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
  }, [full]);

  useEffect(() => {
    if (full && picked) tree.current?.querySelector(`[data-key="${picked}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [full, picked, opened]);

  const key = hot ?? picked;
  const cur = key ? infoOf(key) : null;
  const open = picked ? infoOf(picked) : null;
  const row = (k: PickKey) => ({
    'data-key': k,
    'aria-pressed': picked === k,
    onClick: () => choose(k),
    onPointerEnter: () => setHot(k),
    onPointerLeave: () => setHot(null),
  });

  return (
    <div ref={root} className={cn(full && 'fixed inset-0 z-50 flex flex-col bg-card p-4')}>
      <div className="flex min-h-9 items-center justify-between gap-3">
        <p className="min-w-0 truncate text-sm">
          {cur ? (
            <>
              {cur.detail && <span className="text-muted-foreground">{cur.node.label} · </span>}
              <b className="font-semibold">{cur.name}</b> <span className="text-muted-foreground">{fmt(cur.count)} {plural(cur.count, 'товар', 'товара', 'товаров')}</span>
            </>
          ) : (
            <span className="text-muted-foreground">Выберите деталь на модели</span>
          )}
        </p>
        <div className="flex flex-none items-center gap-1.5">
          <button type="button" aria-pressed={xray} onClick={() => setXray(!xray)} className={cn(pill, xray && 'bg-muted text-foreground')}>Прозрачный кузов</button>
          <button type="button" onClick={() => setFull(!full)} className={pill}>
            {full ? <MinimizeIcon className="size-4" /> : <MaximizeIcon className="size-4" />}{full ? 'Свернуть' : 'На весь экран'}
          </button>
          {!full && (
            <button type="button" aria-pressed onClick={onClose} className={cn(pill, 'bg-muted text-foreground')}>
              <Rotate3dIcon className="size-4" />3D
            </button>
          )}
        </div>
      </div>

      <div className={cn(full && 'mt-3 flex min-h-0 flex-1 gap-4')}>
        {full && (
          <div ref={tree} role="group" aria-label="Слои и детали" className="w-72 flex-none overflow-y-auto border-r pr-3 text-sm">
            {LAYERS.map(l => {
              const hidden = off.includes(l.id);
              return (
                <div key={l.id} className="mb-3">
                  <button type="button" aria-pressed={!hidden} title={hidden ? 'Показать слой' : 'Скрыть слой'} onClick={() => toggleLayer(l.id)} className={cn('flex h-8 w-full cursor-pointer items-center justify-between rounded-md px-2 font-semibold hover:bg-muted', hidden && 'text-muted-foreground')}>
                    {l.label}{hidden ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4 text-muted-foreground" />}
                  </button>
                  {l.nodes.map(id => (
                    <div key={id}>
                      <div className={cn('flex items-center rounded-md hover:bg-muted', picked === id && 'bg-muted')}>
                        <button type="button" aria-expanded={opened === id} aria-label={`Детали: ${BY_ID[id].label}`} onClick={() => setOpened(opened === id ? null : id)} className="grid size-8 flex-none cursor-pointer place-items-center text-muted-foreground">
                          <ChevronRightIcon className={cn('size-4 transition-transform', opened === id && 'rotate-90')} />
                        </button>
                        <button type="button" {...row(id)} className="h-8 min-w-0 flex-1 cursor-pointer truncate pr-2 text-left">{BY_ID[id].label}</button>
                      </div>
                      {opened === id && car[id].map((d, i) => (
                        <button key={d.name} type="button" {...row(`${id}:${i}`)} className={cn('block min-h-8 w-full cursor-pointer rounded-md py-1 pr-2 pl-8 text-left text-muted-foreground hover:bg-muted hover:text-foreground', picked === `${id}:${i}` && 'bg-muted font-medium text-foreground')}>
                          {d.name}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}

        <div className={cn('relative', full ? 'min-w-0 flex-1' : 'my-2')}>
          <div ref={host} role="img" aria-label="Трёхмерная модель ВАЗ-2108. Список деталей доступен в полноэкранном режиме" className={cn('w-full cursor-grab overflow-hidden rounded-lg active:cursor-grabbing', full ? 'h-full' : 'h-[min(56vw,480px)]')} />
          <div ref={tip} aria-hidden className={cn('pointer-events-none absolute top-0 left-0 max-w-[220px] rounded-md bg-foreground px-2 py-1 text-xs text-background', !(hot && onModel) && 'invisible')}>
            {hot && infoOf(hot).name}
          </div>
          {open && (
            <div className="absolute bottom-3 left-1 flex flex-wrap items-center gap-2">
              <Link to={open.href} className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground shadow-lg">
                Открыть: {open.name}<ArrowRightIcon className="size-4" />
              </Link>
              <button type="button" aria-pressed={solo} onClick={() => { setSolo(!solo); if (!solo) stage.current?.focus(picked); }} className={cn(pill, 'h-10 bg-card/90', solo && 'bg-muted text-foreground')}>
                {solo ? 'Показать всё' : 'Только это'}
              </button>
            </div>
          )}
          <div role="group" aria-label="Открыть" className="absolute top-1 left-1 flex flex-col gap-1.5">
            {OPENS.map(o => {
              const on = opens.includes(o.id), label = `${on ? 'Закрыть' : 'Открыть'} ${o.label}`;
              return (
                <Button key={o.id} variant={on ? 'default' : 'outline'} size="icon" className={cn(!on && 'bg-card/80')} aria-label={label} title={label} onClick={() => setOpens(list => (list.includes(o.id) ? list.filter(x => x !== o.id) : [...list, o.id]))}>{o.icon}</Button>
              );
            })}
          </div>
          <div role="group" aria-label="Свет" className="absolute top-1 right-1 flex flex-col gap-1.5">
            {LAMPS.map(l => {
              const on = lamps.includes(l.id);
              return (
                <Button key={l.id} variant={on ? 'default' : 'outline'} size="icon" className={cn(!on && 'bg-card/80')} aria-label={l.label} title={l.label} aria-pressed={on} onClick={() => toggleLamp(l.id)}>{l.icon}</Button>
              );
            })}
          </div>
          <div className="absolute right-1 bottom-1 flex flex-col gap-1.5">
            <Button variant="outline" size="icon" className="bg-card/80" aria-label="Приблизить" onClick={() => stage.current?.zoom(0.75)}><PlusIcon /></Button>
            <Button variant="outline" size="icon" className="bg-card/80" aria-label="Отдалить" onClick={() => stage.current?.zoom(1.33)}><MinusIcon /></Button>
            <Button variant="outline" size="icon" className="bg-card/80" aria-label="Сбросить вид" onClick={reset}><RotateCcwIcon /></Button>
          </div>
        </div>
      </div>

      {!full && (
        <div role="group" aria-label="Слои модели" className="flex flex-wrap justify-center gap-1.5">
          {LAYERS.map(l => {
            const hidden = off.includes(l.id);
            return (
              <button key={l.id} type="button" aria-pressed={!hidden} title={hidden ? 'Показать слой' : 'Скрыть слой'} onClick={() => toggleLayer(l.id)} className={cn('inline-flex h-9 flex-none cursor-pointer items-center gap-1.5 rounded-full border px-3 text-sm transition-colors hover:bg-muted', hidden && 'border-dashed text-muted-foreground')}>
                {hidden ? <EyeOffIcon className="size-3.5" /> : <EyeIcon className="size-3.5" />}{l.label}
              </button>
            );
          })}
        </div>
      )}
      <p className={cn('text-xs text-muted-foreground', full ? 'mt-2 text-right' : 'mt-3 text-center')}>
        Модель кузова: <a href="https://zenodo.org/records/10299771" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-foreground">CristianMFQ</a>,{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/deed.ru" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-foreground">CC BY 4.0</a>, с изменениями
      </p>
    </div>
  );
}
