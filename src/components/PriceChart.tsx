import { useEffect, useRef, useState } from 'react';
import { fmt, fmtDate } from '../data';

export type Series = { label: string; color: string; points: [string, number][] };

const H = 190, L = 56, R = 92, T = 14, B = 26;

const day = (d: string) => Date.parse(d + 'T00:00:00Z');

export function PriceChart({ series }: { series: Series[] }) {
  const [hover, setHover] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(560);
  useEffect(() => {
    const el = box.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => setW(Math.max(300, Math.round(el.clientWidth))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const dates = [...new Set(series.flatMap(s => s.points.map(p => p[0])))].sort();
  const prices = series.flatMap(s => s.points.map(p => p[1]));
  let lo = Math.min(...prices), hi = Math.max(...prices);
  const pad = Math.max((hi - lo) * 0.15, hi * 0.03, 1);
  lo = Math.max(0, lo - pad);
  hi += pad;
  const t0 = day(dates[0]), t1 = day(dates[dates.length - 1]);
  const x = (d: string) => L + (t1 === t0 ? (W - L - R) / 2 : ((day(d) - t0) / (t1 - t0)) * (W - L - R));
  const y = (p: number) => T + (1 - (p - lo) / (hi - lo)) * (H - T - B);
  const ticks = [lo, (lo + hi) / 2, hi].map(v => Math.round(v));
  const at = (s: Series, d: string) => {
    let v: number | null = null;
    for (const [pd, pp] of s.points) if (pd <= d) v = pp;
    return v;
  };
  const step = (s: Series) =>
    s.points.map(([d, p], k) => (k === 0 ? `M${x(d)},${y(p)}` : `H${x(d)}V${y(p)}`)).join('') + `H${x(dates[dates.length - 1])}`;
  const ends = series
    .map(s => ({ s, y: y(at(s, dates[dates.length - 1]) ?? s.points[s.points.length - 1][1]) }))
    .sort((a, b) => a.y - b.y);
  for (let k = 1; k < ends.length; k++) ends[k].y = Math.max(ends[k].y, ends[k - 1].y + 14);

  const move = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    let best = dates[0];
    for (const d of dates) if (Math.abs(x(d) - px) < Math.abs(x(best) - px)) best = d;
    setHover(best);
  };

  return (
    <div className="relative" ref={box}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full touch-none select-none"
        role="img"
        aria-label="График цены по магазинам"
        onPointerMove={move}
        onPointerDown={move}
        onPointerLeave={() => setHover(null)}
      >
        {ticks.map(v => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} className="stroke-border" strokeWidth={1} />
            <text x={L - 8} y={y(v)} dy="0.32em" textAnchor="end" className="fill-muted-foreground text-[11px] tabular-nums">{fmt(v)} ₽</text>
          </g>
        ))}
        {[dates[0], dates[dates.length - 1]].filter((d, k, a) => a.indexOf(d) === k).map(d => (
          <text key={d} x={x(d)} y={H - 6} textAnchor={d === dates[0] && dates.length > 1 ? 'start' : 'end'} className="fill-muted-foreground text-[11px] tabular-nums">{fmtDate(d)}</text>
        ))}
        {hover && <line x1={x(hover)} x2={x(hover)} y1={T} y2={H - B} className="stroke-muted-foreground/60" strokeWidth={1} strokeDasharray="3 3" />}
        {series.map(s => (
          <g key={s.label}>
            <path d={step(s)} fill="none" stroke={s.color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
            {s.points.map(([d, p]) => (
              <circle key={d} cx={x(d)} cy={y(p)} r={hover === d ? 5 : 4} fill={s.color} className="stroke-popover" strokeWidth={2} />
            ))}
          </g>
        ))}
        {ends.map(({ s, y: ly }) => (
          <text key={s.label} x={W - R + 8} y={ly} dy="0.32em" className="fill-foreground text-[11px] font-medium">{s.label}</text>
        ))}
      </svg>
      {hover && (
        <div
          className="pointer-events-none absolute top-1 rounded-lg bg-popover px-2.5 py-1.5 text-xs shadow-lg ring-1 ring-foreground/10"
          style={x(hover) > W / 2 ? { right: `${((W - x(hover)) / W) * 100 + 2}%` } : { left: `${(x(hover) / W) * 100 + 2}%` }}
        >
          <div className="mb-1 font-medium tabular-nums">{fmtDate(hover)}</div>
          {series.map(s => {
            const v = at(s, hover);
            return v == null ? null : (
              <div key={s.label} className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="size-2 rounded-full" style={{ background: s.color }} />
                <span className="text-muted-foreground">{s.label}</span>
                <b className="ml-auto pl-2 tabular-nums">{fmt(v)} ₽</b>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
