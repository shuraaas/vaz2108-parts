import { Suspense, lazy, useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowRightIcon, Rotate3dIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { fmt, plural } from '../data';
import { catHref } from '../route';
import { NODES, SIDES, type NodeId, type SchemeNode, type Side } from '../scheme';

const BODY = 'M76 285L62 268L60 232L66 190Q68 182 80 180L318 148L430 58Q440 50 460 48Q640 38 800 52Q815 54 824 64L908 148L930 156Q938 160 938 172L944 240L938 285L850 292A72 72 0 0 0 706 292L700 302L302 302L297 292A72 72 0 0 0 153 292Z';
const DOOR_GLASS = 'M346 147L440 67Q446 62 454 62L586 58L590 146Z';
const REAR_GLASS = 'M606 146L602 58L750 60Q764 61 770 72L802 146Z';

const line = { fill: 'none' } as const;

const ART: Record<NodeId, ReactNode> = {
  exhaust: (
    <>
      <path style={line} strokeWidth={7} strokeLinecap="round" d="M204 236C240 300 280 311 330 311H520M600 311H680C725 311 735 258 778 258S812 302 834 302M905 302H950" />
      <rect x={520} y={301} width={80} height={20} rx={10} />
      <rect x={832} y={290} width={76} height={25} rx={9} />
    </>
  ),
  fuel: (
    <>
      <path style={line} strokeWidth={3} d="M640 290H330L212 208" />
      <path d="M638 270H738L728 298H648Z" />
      <path style={line} strokeWidth={5} d="M734 274L830 214" />
    </>
  ),
  suspension: (
    <>
      <path d="M225 292L292 286V298L225 302ZM690 280L778 284V296L690 292Z" />
      <path style={line} strokeWidth={6} strokeLinecap="round" d="M240 162L226 288M800 160L780 288" />
      <path style={line} strokeWidth={4} strokeLinejoin="round" d="M224 172L256 178L222 188L254 196L220 206L251 214L218 224L249 232M782 172L816 180L780 190L813 200L778 210L811 220L776 230L808 238" />
    </>
  ),
  brakes: (
    <>
      <circle cx={225} cy={289} r={36} />
      <circle cx={225} cy={289} r={12} />
      <path d="M250 262A37 37 0 0 1 262 296L248 294A23 23 0 0 0 241 272Z" />
      <circle cx={778} cy={289} r={29} />
      <circle cx={778} cy={289} r={9} />
      <circle cx={306} cy={184} r={13} />
    </>
  ),
  cooling: (
    <>
      <rect x={92} y={194} width={18} height={74} rx={3} />
      <path style={line} strokeWidth={1.5} d="M92 206H110M92 218H110M92 230H110M92 242H110M92 254H110" />
      <path d="M116 206Q126 216 118 231Q126 246 116 256Z" />
      <path style={line} strokeWidth={5} d="M110 200H138" />
    </>
  ),
  engine: <path d="M138 190H206V204H212V240H200V250H146V240H138Z" />,
  gearbox: <path d="M142 254H188L194 262V280L184 290H152L140 280Z" />,
  filters: <rect x={140} y={172} width={62} height={14} rx={6} />,
  electric: (
    <>
      <rect x={259} y={174} width={30} height={26} rx={2} />
      <path d="M263 169H270V174H263ZM278 169H285V174H278Z" />
    </>
  ),
  heater: <path d="M326 162H356L368 176V206H334L326 196Z" />,
  steering: (
    <>
      <path style={line} strokeWidth={6} strokeLinecap="round" d="M426 172L338 246L300 262" />
      <ellipse cx={428} cy={170} rx={9} ry={35} transform="rotate(-32 428 170)" />
      <rect x={280} y={254} width={36} height={16} rx={8} />
    </>
  ),
  salon: (
    <>
      <path d="M470 238Q468 226 482 226H536L560 134Q564 120 578 124Q590 128 586 142L560 250Q557 260 546 260H484Q472 260 470 238Z" />
      <path d="M622 240Q620 228 634 228H696L722 148Q727 136 740 140Q752 145 748 158L722 250Q719 262 708 262H636Q624 262 622 240Z" />
    </>
  ),
  panels: (
    <>
      <path d={BODY} />
      <path style={line} strokeWidth={2} d="M330 149L326 206Q326 270 336 302M590 148L598 210Q600 260 590 302M84 194L318 160M905 150L898 244" />
    </>
  ),
  glass: (
    <>
      <path d={DOOR_GLASS} />
      <path d={REAR_GLASS} />
      <path d="M322 147L433 58L441 60L336 147ZM812 57L822 64L902 146L880 146Z" />
    </>
  ),
  molding: <path d="M288 232H592V241H292ZM602 232H716L710 241H602ZM846 241L840 232H892V241Z" />,
  bumpers: <path d="M52 240Q52 232 62 232H168L158 256Q153 270 153 284L74 280Q54 276 52 262ZM848 256L838 244H942Q952 244 952 254V268Q950 282 934 284L851 288Q852 270 848 256Z" />,
  headlight: <path d="M68 192L116 186V214L64 220Z" />,
  taillight: <path d="M906 166L936 168L940 218H908Z" />,
  mirror: <path d="M350 128Q352 122 360 122H376Q382 122 382 128V142Q382 148 376 148H350Z" />,
  locks: <path d="M546 172H580Q584 172 584 176V180Q584 184 580 184H546Q542 184 542 180V176Q542 172 546 172Z" />,
  wipers: <path style={line} strokeWidth={5} strokeLinecap="round" d="M322 140L384 90M898 138L862 102" />,
  wheels: (
    <>
      {[225, 778].map(x => (
        <g key={x}>
          <circle cx={x} cy={289} r={61} />
          <circle cx={x} cy={289} r={38} />
          <circle cx={x} cy={289} r={9} />
          <path style={line} strokeWidth={2} d={`M${x} 280V251M${x} 298V327M${x - 9} 289H${x - 38}M${x + 9} 289H${x + 38}`} />
        </g>
      ))}
    </>
  ),
};

const LAYERS: Record<Side, NodeId[]> = {
  units: ['exhaust', 'fuel', 'salon', 'suspension', 'brakes', 'steering', 'heater', 'electric', 'cooling', 'gearbox', 'engine', 'filters'],
  body: ['glass', 'molding', 'bumpers', 'wheels', 'headlight', 'taillight', 'wipers', 'mirror', 'locks'],
};

const BY_ID = Object.fromEntries(NODES.map(n => [n.id, n])) as Record<NodeId, SchemeNode>;
const hrefOf = (n: SchemeNode) => catHref(n.group, n.sub);

function Unavailable({ onFail }: { onFail: () => void }) {
  useEffect(onFail, []);
  return null;
}

const Car3D = lazy(() => import('./Car3D').catch(() => ({ default: Unavailable as unknown as typeof import('./Car3D').default })));

const KEY = 'vaz2108-3d';
const wants3d = () => {
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
};

export function CarScheme({ countOf }: { countOf: (group: string, sub?: string) => number }) {
  const [side, setSide] = useState<Side>('units');
  const [hot, setHot] = useState<NodeId | null>(null);
  const [deep, setDeep] = useState(wants3d);
  const [failed, setFailed] = useState(false);
  const [picked, setPicked] = useState<NodeId | null>(null);
  const solid = deep && !failed;
  const id = hot ?? picked;
  const cur = id ? BY_ID[id] : null;
  const toggle3d = () => {
    setDeep(!solid);
    setFailed(false);
    setPicked(null);
    setHot(null);
    try {
      localStorage.setItem(KEY, solid ? '0' : '1');
    } catch {}
  };
  const curCount = cur ? countOf(cur.group, cur.sub) : 0;
  const hover = (id: NodeId) => ({
    onPointerEnter: () => setHot(id),
    onPointerLeave: () => setHot(null),
    onFocus: () => setHot(id),
    onBlur: () => setHot(null),
  });
  const art = (id: NodeId) => {
    const n = BY_ID[id];
    return (
      <Link key={id} to={hrefOf(n)} tabIndex={-1} data-node={id} className="outline-none" {...hover(id)}>
        <g
          strokeWidth={2.5}
          strokeLinejoin="round"
          className={cn(
            'transition-[fill,stroke,opacity] duration-150',
            hot === id ? 'fill-foreground/25 stroke-foreground' : id === 'panels' ? 'fill-card stroke-muted-foreground' : 'fill-muted stroke-muted-foreground',
            !countOf(n.group, n.sub) && 'opacity-35',
          )}
        >
          {ART[id]}
        </g>
      </Link>
    );
  };

  const flat = (
    <svg viewBox="36 24 932 338" aria-hidden className="mx-auto my-2 block w-full max-w-[820px] select-none">
      <path d="M40 351H964" className="stroke-border" strokeWidth={2} />
      {side === 'units' && (
        <g className="fill-none stroke-muted-foreground/45" strokeWidth={2}>
          <path d={BODY} />
          <path d={DOOR_GLASS} />
          <path d={REAR_GLASS} />
          <circle cx={225} cy={289} r={61} />
          <circle cx={778} cy={289} r={61} />
        </g>
      )}
      {side === 'body' && art('panels')}
      {LAYERS[side].map(id => (
        <Link key={id} to={hrefOf(BY_ID[id])} tabIndex={-1} {...hover(id)}>
          <g className="fill-transparent stroke-transparent [&_*]:stroke-[14px] [&_*]:[vector-effect:non-scaling-stroke]">{ART[id]}</g>
        </Link>
      ))}
      {LAYERS[side].map(art)}
    </svg>
  );
  const open = picked ? BY_ID[picked] : null;

  return (
    <section aria-label="Схема машины" className="mb-4 rounded-xl border bg-card p-3 sm:p-4">
      <div className="flex min-h-9 items-center justify-between gap-3">
        <p className="min-w-0 truncate text-sm">
          {cur ? (
            <><b className="font-semibold">{cur.label}</b> <span className="text-muted-foreground">{fmt(curCount)}<span className="max-sm:hidden"> {plural(curCount, 'товар', 'товара', 'товаров')}</span></span></>
          ) : (
            <span className="text-muted-foreground">Выберите узел<span className="max-sm:hidden"> на {solid ? 'модели' : 'схеме'}</span></span>
          )}
        </p>
        <div className="flex flex-none items-center gap-1.5">
          <button type="button" aria-pressed={solid} onClick={toggle3d} className={cn('inline-flex h-[38px] cursor-pointer items-center gap-1.5 rounded-full border px-3 text-sm text-muted-foreground transition-colors hover:text-foreground', solid && 'bg-muted text-foreground')}>
            <Rotate3dIcon className="size-4" />3D
          </button>
          <div role="group" aria-label="Вид схемы" className="flex rounded-full border p-0.5">
            {(Object.keys(SIDES) as Side[]).map(s => (
              <button key={s} type="button" aria-pressed={side === s} onClick={() => { setSide(s); setHot(null); setPicked(null); }} className={cn('h-8 cursor-pointer rounded-full px-3.5 text-sm text-muted-foreground transition-colors hover:text-foreground', side === s && 'bg-muted text-foreground')}>
                {SIDES[s]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {solid ? (
        <div className="relative">
          <Suspense fallback={flat}>
            <Car3D
              side={side}
              hot={hot}
              picked={picked}
              empty={NODES.filter(n => !countOf(n.group, n.sub)).map(n => n.id)}
              onHover={setHot}
              onPick={setPicked}
              onFail={() => { setFailed(true); setPicked(null); }}
            />
          </Suspense>
          {open && (
            <Link to={hrefOf(open)} className="absolute bottom-3 left-1 inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground shadow-lg">
              Открыть: {open.label}<ArrowRightIcon className="size-4" />
            </Link>
          )}
        </div>
      ) : flat}
      {failed && <p role="status" className="mb-2 text-center text-xs text-muted-foreground">3D сейчас недоступно, показана плоская схема</p>}

      <nav aria-label="Узлы на схеме" className="-mx-3 flex gap-1.5 overflow-x-auto px-3 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
        {NODES.filter(n => n.side === side).map(n => {
          const cls = cn('inline-flex h-9 flex-none cursor-pointer items-center rounded-full border px-3 text-sm transition-colors', id === n.id && 'border-foreground bg-muted', !countOf(n.group, n.sub) && 'opacity-45');
          return solid ? (
            <button key={n.id} type="button" aria-pressed={picked === n.id} onClick={() => setPicked(picked === n.id ? null : n.id)} className={cls}>{n.label}</button>
          ) : (
            <Link key={n.id} to={hrefOf(n)} {...hover(n.id)} className={cls}>{n.label}</Link>
          );
        })}
      </nav>
    </section>
  );
}
