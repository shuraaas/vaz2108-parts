import * as THREE from 'three';

export type P2 = [number, number];
export type P3 = [number, number, number];

const K = 0.005279;
const px = (x: number, y: number): P2 => [(x - 285) * K, (369 - y) * K];
const clamp = THREE.MathUtils.clamp;
const mix = THREE.MathUtils.lerp;

export const WHEELBASE = 2.46;
export const WHEEL_R = 0.29;
export const REAR = WHEELBASE;
export const BOTH = [-1, 1];

const WIDTH: [number, number, number, number][] = [
  [0, 0.715, 0.2, 0.2], [0.25, 0.76, 0.2, 0.2], [0.417, 0.796, 0.23, 0.05], [0.6, 0.806, 0.05, 0.05], [0.724, 0.812, 0.04, -0.2], [0.91, 0.755, -0.34, -0.4], [1.37, 0.56, -0.44, -0.44],
];

function halfWidth(x: number, y: number) {
  let i = 1;
  while (i < WIDTH.length - 1 && y > WIDTH[i][0]) i++;
  const [y0, w0, , m0] = WIDTH[i - 1], [y1, w1, m1] = WIDTH[i];
  const h = y1 - y0, k = clamp((y - y0) / h, 0, 1), k2 = k * k, k3 = k2 * k;
  let w = (2 * k3 - 3 * k2 + 1) * w0 + (k3 - 2 * k2 + k) * h * m0 + (3 * k2 - 2 * k3) * w1 + (k3 - k2) * h * m1;
  for (const c of [0, WHEELBASE]) w += 0.016 * Math.exp(-(((Math.hypot(x - c, y - WHEEL_R) - 0.345) / 0.042) ** 2));
  if (x < -0.2) w *= 1 - 0.14 * ((-0.2 - x) / 0.58) ** 2;
  if (x > 2.7) w *= 1 - 0.07 * ((x - 2.7) / 0.5) ** 2;
  return w;
}

const ease = (k: number) => k * k * (3 - 2 * k);
function warp(x: number, y: number, z: number, t: number, crown: number): THREE.Vector3 {
  const front = ease(clamp((-0.3 - x) / 0.45, 0, 1)), back = ease(clamp((x - 2.65) / 0.45, 0, 1));
  const fade = Math.min(ease(clamp((x + 0.62) / 0.4, 0, 1)), ease(clamp((3.08 - x) / 0.4, 0, 1)));
  return new THREE.Vector3(x + (0.08 * front - 0.055 * back) * t * t, y + crown * fade * (1 - t * t), z);
}

const CORNERS: [string, number, number, number][] = [
  ['N0', 152, 268, 0], ['N1', 152, 250, 0.03], ['N2', 158, 228, 0.03], ['N3', 176, 215, 0.032], ['SEAM', 196, 211, 0.03], ['H1', 260, 202, 0.15], ['COWL', 350, 188, 0.02],
  ['RF', 466, 113, 0.035], ['R1', 480, 111, 0.03], ['R2', 600, 109, 0.3], ['R3', 735, 118, 0.035], ['RB', 750, 126, 0.035], ['HB', 862, 196, 0.03], ['T1', 878, 213, 0.03], ['T2', 881, 235, 0.06], ['T3', 879, 268, 0],
];
const { line: LINE, len: LEN, at: AT } = (() => {
  const line: P2[] = [], marks: Record<string, number> = {};
  const pts = CORNERS.map(c => px(c[1], c[2]));
  CORNERS.forEach(([name, , , d], i) => {
    const p = pts[i];
    if (!d) {
      marks[name] = line.length;
      line.push(p);
      return;
    }
    const cut = (q: P2): P2 => {
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.min(d, l * 0.48) / l;
      return [mix(p[0], q[0], k), mix(p[1], q[1], k)];
    };
    const a = cut(pts[i - 1]), b = cut(pts[i + 1]);
    for (let j = 0; j <= 10; j++) {
      const k = j / 10;
      if (j === 5) marks[name] = line.length;
      line.push([0, 1].map(m => (1 - k) ** 2 * a[m] + 2 * k * (1 - k) * p[m] + k * k * b[m]) as P2);
    }
  });
  const len = [0];
  for (let i = 1; i < line.length; i++) len.push(len[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  return { line, len, at: Object.fromEntries(Object.entries(marks).map(([k, i]) => [k, len[i]])) as Record<string, number> };
})();

function profile(s: number): P2 {
  let lo = 1, hi = LINE.length - 1;
  while (lo < hi) {
    const m = (lo + hi) >> 1;
    if (LEN[m] < s) lo = m + 1;
    else hi = m;
  }
  const k = (s - LEN[lo - 1]) / (LEN[lo] - LEN[lo - 1]);
  return [mix(LINE[lo - 1][0], LINE[lo][0], k), mix(LINE[lo - 1][1], LINE[lo][1], k)];
}

const ROUND = 0.036;
function rib(s: number) {
  const p = profile(s), a = profile(s - 0.014), b = profile(s + 0.014);
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const n: P2 = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l];
  const w0 = halfWidth(p[0] + n[0] * 0.005, p[1] + n[1] * 0.005), w1 = halfWidth(p[0] + n[0] * 0.035, p[1] + n[1] * 0.035);
  const top = Math.PI / 2 - clamp(Math.atan((w1 - w0) / 0.03), 0, 0.9);
  const drop = ROUND * (1 - Math.cos(top));
  const edge: P2 = [p[0] + n[0] * drop, p[1] + n[1] * drop];
  return { p, n, sin: Math.sin(top), edge, width: halfWidth(...edge) };
}
type Rib = ReturnType<typeof rib>;

const CROWN = 0.03;
function topAt(r: Rib, t: number, out = 0) {
  const z = Math.min(Math.abs(t), 1) * r.width;
  const sin = clamp(r.sin - (r.width - z) / ROUND, 0, 1);
  const d = ROUND * (1 - Math.sqrt(1 - sin * sin)) - out;
  return warp(r.p[0] + r.n[0] * d, r.p[1] + r.n[1] * d, Math.sign(t) * z, clamp(t, -1, 1), CROWN);
}
const top = (s: number, t: number, out = 0) => topAt(rib(s), t, out);
const side = (x: number, y: number, k: number, out = 0) => warp(x, y, k * (halfWidth(x, y) + out), 1, 0);

function outward(n: THREE.Vector3, p: THREE.Vector3) {
  const v = new THREE.Vector3(p.x - clamp(p.x, 0, 2.5), p.y - 0.5, p.z);
  return n.dot(v) < 0 ? n.negate() : n;
}

function build(pos: THREE.Vector3[], nor: THREE.Vector3[] | null, tris: number[]) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos.flatMap(p => [p.x, p.y, p.z]), 3));
  if (nor) {
    const a = new THREE.Vector3(), b = new THREE.Vector3();
    for (let i = 0; i < tris.length; i += 3) {
      const [x, y, z] = [tris[i], tris[i + 1], tris[i + 2]];
      a.subVectors(pos[y], pos[x]).cross(b.subVectors(pos[z], pos[x]));
      if (a.dot(nor[x]) < 0) [tris[i + 1], tris[i + 2]] = [z, y];
    }
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor.flatMap(p => [p.x, p.y, p.z]), 3));
  }
  g.setIndex(tris);
  if (!nor) g.computeVertexNormals();
  return g;
}

const cells = (nu: number, nv: number) => {
  const idx: number[] = [], at = (i: number, j: number) => i * nv + j;
  for (let i = 0; i + 1 < nu; i++) for (let j = 0; j + 1 < nv; j++) idx.push(at(i, j), at(i + 1, j), at(i, j + 1), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1));
  return idx;
};

const steps = (a: number, b: number, d: number) => {
  const n = Math.max(1, Math.ceil(Math.abs(b - a) / d));
  return Array.from({ length: n + 1 }, (_, i) => mix(a, b, i / n));
};
const EDGE_T = [0.935, 0.945, 0.955, 0.962, 0.969, 0.976, 0.982, 0.988, 0.994];
const across = (a: number, b: number, d = 0.08) => {
  const [lo, hi] = a < b ? [a, b] : [b, a];
  return [...new Set([...steps(lo, hi, d), ...EDGE_T.flatMap(t => [t, -t]).filter(t => t > lo && t < hi)])].sort((x, y) => x - y);
};

type Relief = (s: number, t: number) => number;
function strip(s0: number, s1: number, t0 = -1, t1 = 1, out: number | Relief = 0, ds = 0.02, dt = 0.08) {
  const ss = steps(s0, s1, ds), ts = across(t0, t1, dt);
  const lift: Relief = typeof out === 'number' ? () => out : out;
  const pos: THREE.Vector3[] = [], nor: THREE.Vector3[] = [];
  for (const s of ss) {
    const [sa, sb] = [Math.max(s - 0.003, 0.0005), Math.min(s + 0.003, LEN[LEN.length - 1] - 0.0005)];
    const mid = rib(s), a = rib(sa), b = rib(sb);
    for (const t of ts) {
      const p = topAt(mid, t, lift(s, t));
      const [ta, tb] = [Math.max(t - 0.002, -1), Math.min(t + 0.002, 1)];
      const n = topAt(b, t, lift(sb, t)).sub(topAt(a, t, lift(sa, t))).cross(topAt(mid, tb, lift(s, tb)).sub(topAt(mid, ta, lift(s, ta)))).normalize();
      pos.push(p);
      nor.push(outward(n, p));
    }
  }
  return build(pos, nor, cells(ss.length, ts.length));
}

const sheet = (rows: THREE.Vector3[][]) => build(rows.flat(), null, cells(rows.length, rows[0].length));

const nose = (u: number) => mix(AT.N3, AT.N0, u);
const tail = (u: number) => mix(AT.HB, AT.T3, u);
const rim = (a: number, b: number) => steps(a, b, 0.02).map(s => rib(s).edge);

const arc = (cx: number, cy: number, r: number, n = 30): P2[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = Math.PI - (Math.PI * i) / n;
    return px(cx + r * Math.cos(a), cy - r * Math.sin(a));
  });

function rounded(pts: P2[], d: number): P2[] {
  return pts.flatMap((p, i) => {
    const cut = (q: P2): P2 => {
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.min(d, l * 0.45) / l;
      return [mix(p[0], q[0], k), mix(p[1], q[1], k)];
    };
    const a = cut(pts[(i + pts.length - 1) % pts.length]), b = cut(pts[(i + 1) % pts.length]);
    return Array.from({ length: 7 }, (_, j) => {
      const k = j / 6;
      return [0, 1].map(m => (1 - k) ** 2 * a[m] + 2 * k * (1 - k) * p[m] + k * k * b[m]) as P2;
    });
  });
}

const ARCH_F = arc(285, 314, 65).filter(([x, y]) => x > 0 || y > 0.47);
const ARCH_R = arc(751, 314, 65).filter(([x, y]) => x < WHEELBASE || y > 0.45);
const curve = (pts: P2[], n = 24): P2[] => new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p, 0)), false, 'centripetal').getPoints(n).map(p => [p.x, p.y]);
const HINGE = curve([px(378, 201), px(377, 235), px(378, 280), px(380.5, 304), px(383, 310), px(388, 312.5)]);
const LATCH = curve([px(600, 312.5), px(607, 310), px(611, 303), px(617, 270), px(618.5, 238), px(613, 200), px(608, 121)]);
const PILLAR_EDGE: P2[] = [px(470, 121), px(388, 187), px(381, 193.5)];
const FENDER: P2[] = [...rim(AT.SEAM, AT.COWL), px(367, 197), ...HINGE, px(388, 321), px(352, 321), ...[...ARCH_F].reverse(), px(196, 281)];
const DOOR: P2[] = [...HINGE, ...LATCH, ...PILLAR_EDGE];
const QUARTER: P2[] = [
  ...rim(AT.COWL, AT.T3), px(877, 284), ...[...ARCH_R].reverse(), px(684, 323), px(388, 321), px(388, 312.5),
  ...LATCH, ...PILLAR_EDGE, px(378, 201), px(367, 197),
];
const MASK: P2[] = [...rim(AT.N0, AT.SEAM), px(196, 268)];
const LIGHT = { s0: 0.2, s1: 0.8, t0: 0.47, t1: 0.86 };
const SIGNAL: P2[] = [...rim(nose(LIGHT.s1), nose(LIGHT.s0)), px(178, 221), px(166, 251)];
const PILLAR: P2[] = [px(609, 121), px(627, 122), px(638, 199), px(615, 200)];
const SILL: P2[] = [px(354, 313), px(684, 313), px(684, 323), px(352, 321)];
const CARD: P2[] = [px(392, 202), px(606, 202), px(610, 250), px(604, 300), px(390, 300)];
const DOOR_GLASS = rounded([px(415, 197), px(482, 129), px(601, 128), px(604, 198)], 0.02);
const REAR_GLASS = rounded([px(638, 197), px(628, 128), px(722, 131), px(806, 184), px(798, 194)], 0.02);
const FLAP = rounded([px(790, 212), px(820, 212), px(820, 240), px(790, 240)], 0.025);
const LEVELS = [...new Set([...WIDTH.map(w => w[0]), ...Array.from({ length: 41 }, (_, i) => +(i * 0.035).toFixed(3))])].sort((a, b) => a - b);

const COARSE = [0, 0.25, 0.417, 0.724, 0.91, 1.4];

function band(poly: P2[], y: number, above: boolean): P2[] {
  const out: P2[] = [];
  poly.forEach((a, i) => {
    const b = poly[(i + 1) % poly.length];
    const ia = above ? a[1] >= y : a[1] <= y, ib = above ? b[1] >= y : b[1] <= y;
    if (ia) out.push(a);
    if (ia !== ib) out.push([a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]), y]);
  });
  return out;
}

function sideMesh(outline: P2[], holes: P2[][], k: number, out = 0, levels = LEVELS) {
  const loops = [outline, ...holes];
  const edges = loops.flatMap(l => l.map((a, i) => [a, l[(i + 1) % l.length]] as const)).filter(([a, b]) => Math.abs(a[0] - b[0]) > 1e-9);
  const xs = loops.flat().map(p => p[0]);
  const min = Math.min(...xs), max = Math.max(...xs);
  for (let x = min; x < max; x += 0.045) xs.push(x);
  xs.sort((a, b) => a - b);
  const pos: THREE.Vector3[] = [], nor: THREE.Vector3[] = [], tris: number[] = [];
  const seen = new Map<string, number>();
  const put = ([x, y]: P2, mid: number) => {
    const id = `${Math.round(x * 1e5)}:${Math.round(y * 1e5)}:${mid < 0.417 ? 0 : mid < 0.724 ? 1 : 2}`;
    const old = seen.get(id);
    if (old !== undefined) return void tris.push(old);
    seen.set(id, pos.length);
    const e = 0.002, ya = y < mid ? y : y - e, yb = y < mid ? y + e : y;
    const p = side(x, y, k, out);
    const n = side(x + e, y, k, out).sub(side(x - e, y, k, out)).cross(side(x, yb, k, out).sub(side(x, ya, k, out))).normalize();
    tris.push(pos.length);
    pos.push(p);
    nor.push(n.z * k < 0 ? n.negate() : n);
  };
  const yAt = ([a, b]: (typeof edges)[number], x: number) => a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]);
  for (let i = 1; i < xs.length; i++) {
    const x0 = xs[i - 1], x1 = xs[i];
    if (x1 - x0 < 1e-6) continue;
    const mid = (x0 + x1) / 2;
    const cut = edges.filter(([a, b]) => (a[0] < mid) !== (b[0] < mid)).sort((a, b) => yAt(a, mid) - yAt(b, mid));
    for (let j = 0; j + 1 < cut.length; j += 2) {
      const cell: P2[] = [[x0, yAt(cut[j], x0)], [x1, yAt(cut[j], x1)], [x1, yAt(cut[j + 1], x1)], [x0, yAt(cut[j + 1], x0)]];
      for (let l = 1; l < levels.length; l++) {
        const c = band(band(cell, levels[l - 1], true), levels[l], false);
        const m0 = (levels[l - 1] + levels[l]) / 2;
        for (let m = 1; m + 1 < c.length; m++) [c[0], c[m], c[m + 1]].forEach(p => put(p, m0));
      }
    }
  }
  return build(pos, nor, tris);
}

const tube = (pts: THREE.Vector3[], r: number, closed = false) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed, 'centripetal'), pts.length, r, 5, closed);
const dense = (poly: P2[], closed: boolean) => {
  const src = closed ? [...poly, poly[0]] : poly;
  return src.slice(1).flatMap((b, i) => steps(0, 1, 0.02 / Math.max(Math.hypot(b[0] - src[i][0], b[1] - src[i][1]), 1e-4)).slice(0, -1).map(k => [mix(src[i][0], b[0], k), mix(src[i][1], b[1], k)] as P2));
};
const onSide = (poly: P2[], k: number, r: number, closed = true, out = 0) => tube(dense(poly, closed).map(p => side(...p, k, out)), r, closed);
const alongTop = (a: number, b: number, t: number, r: number, out = 0) => tube(steps(a, b, 0.02).map(s => top(s, t, out)), r);
const crossTop = (s: number, a: number, b: number, r: number, out = 0) => tube(across(a, b, 0.05).map(t => top(s, t, out)), r);
const ring = (s0: number, s1: number, t0: number, t1: number, r: number, out = 0) => {
  const path = dense(rounded([[s0, t0], [s0, t1], [s1, t1], [s1, t0]], 0.02), true);
  return tube(path.map(([s, t]) => top(s, t, out)), r, true);
};

const GAP = 0.0024;
const HOOD_T = 0.9, HATCH_SEAM = 0.945;
const GLASS_T = 0.905, HATCH_T = 0.86;
const LAMP = { s0: 0.53, s1: 0.92 };
const SCREEN = { a: mix(AT.COWL, AT.RF, 0.07), b: mix(AT.COWL, AT.RF, 0.95) };
const BACK = { a: mix(AT.RB, AT.HB, 0.08), b: mix(AT.RB, AT.HB, 0.86) };

const framed = (s0: number, a: number, b: number, s1: number, t: number) => [strip(s0, a), strip(b, s1), strip(a, b, -1, -t), strip(a, b, t, 1)];
const walls = (s0: number, s1: number, t0: number, t1: number, depth: number) => [
  ...[s0, s1].map(s => sheet([0, -depth].map(o => across(t0, t1).map(t => top(s, t, o))))),
  ...[t0, t1].map(t => sheet([0, -depth].map(o => steps(s0, s1, 0.02).map(s => top(s, t, o))))),
];
const slab = (s0: number, s1: number, t0: number, t1: number, out: Relief, depth: number) => {
  const ts = across(t0, t1, 0.03);
  return [
    strip(s0, s1, t0, t1, out, 0.006, 0.03),
    ...[s0, s1].map(s => sheet([1, 0].map(k => ts.map(t => top(s, t, mix(-depth, out(s, t), k)))))),
    ...[t0, t1].map(t => sheet([1, 0].map(k => steps(s0, s1, 0.01).map(s => top(s, t, mix(-depth, out(s, t), k)))))),
  ];
};

export const hood = () => [strip(AT.SEAM, AT.COWL, -HOOD_T, HOOD_T)];
export const fenders = () => BOTH.flatMap(k => [sideMesh(FENDER, [], k), strip(AT.SEAM, AT.COWL, k * HOOD_T, k)]);
export const doors = () => BOTH.map(k => sideMesh(DOOR, [DOOR_GLASS], k));
export const quarters = () => BOTH.map(k => sideMesh(QUARTER, [REAR_GLASS], k));
export const innerTrim = () => BOTH.flatMap(k => [sideMesh(DOOR, [DOOR_GLASS], k, -0.02, COARSE), sideMesh(QUARTER, [REAR_GLASS], k, -0.02, COARSE)]);
export const pillars = () => BOTH.map(k => sideMesh(PILLAR, [], k, 0.003));
export const sills = () => BOTH.map(k => sideMesh(SILL, [], k, 0.004));
export const doorCards = () => BOTH.map(k => sideMesh(CARD, [], k, -0.045));
export const roof = () => [strip(AT.RF, AT.RB), ...framed(AT.COWL, SCREEN.a, SCREEN.b, AT.RF, GLASS_T)];
export const headliner = () => [strip(AT.RF, AT.RB, -0.93, 0.93, -0.03, 0.05)];
export const hatch = () => [...framed(AT.RB, BACK.a, BACK.b, AT.HB, HATCH_T), strip(tail(0), tail(LAMP.s0))];
export const rearPanel = () => [strip(tail(LAMP.s1), tail(1)), strip(tail(LAMP.s0), tail(LAMP.s1), -0.46, 0.46)];

export const hoodGaps = () => [...BOTH.map(k => alongTop(AT.SEAM, AT.COWL, k * HOOD_T, GAP)), crossTop(AT.SEAM, -1, 1, GAP), crossTop(AT.COWL, -HOOD_T, HOOD_T, GAP * 1.6)];
export const doorGaps = () => BOTH.map(k => onSide(DOOR, k, GAP));
export const maskGaps = () => BOTH.map(k => onSide([rib(AT.SEAM).edge, px(196, 268)], k, GAP, false));
export const hatchGaps = () => [...BOTH.map(k => alongTop(AT.RB, tail(LAMP.s0 - 0.012), k * HATCH_SEAM, GAP)), crossTop(AT.RB, -HATCH_SEAM, HATCH_SEAM, GAP * 1.4), crossTop(tail(LAMP.s0 - 0.012), -HATCH_SEAM, HATCH_SEAM, GAP * 1.4)];
export const flapGap = () => [onSide(FLAP, -1, GAP)];
export const archLips = () => BOTH.flatMap(k => [ARCH_F, ARCH_R].map(a => onSide(a, k, 0.006, false, -0.004)));
export const gutters = () => BOTH.map(k => alongTop(mix(AT.COWL, AT.RF, 0.05), AT.RB, k * 0.985, 0.0045, 0.003));

const GRILLE_T = 0.4;
const beak = (by: number): Relief => (_, t) => by * ease(clamp((GRILLE_T + 0.02 - Math.abs(t)) / 0.12, 0, 1));
export const mask = () => [
  ...BOTH.map(k => sideMesh(MASK, [], k)),
  strip(nose(LIGHT.s0), AT.SEAM),
  strip(nose(1), nose(LIGHT.s1)),
  ...BOTH.map(k => strip(nose(LIGHT.s0), nose(LIGHT.s1), k * GRILLE_T, k * LIGHT.t0)),
  ...walls(nose(LIGHT.s0), nose(LIGHT.s1), -GRILLE_T, GRILLE_T, 0.05),
];
export const lightWalls = () => BOTH.flatMap(k => walls(nose(LIGHT.s0), nose(LIGHT.s1), k * LIGHT.t0, k * LIGHT.t1, 0.03));
export const grilleBack = () => [strip(nose(LIGHT.s0), nose(LIGHT.s1), -GRILLE_T, GRILLE_T, -0.05)];
export const grilleBars = () => [
  ...slab(nose(0.36), nose(0.6), -GRILLE_T, GRILLE_T, beak(0.012), 0.03),
  ...slab(nose(0.735), nose(0.8), -GRILLE_T, GRILLE_T, beak(0.004), 0.03),
  ...[-0.27, -0.135, 0, 0.135, 0.27].flatMap(t => slab(nose(0.2), nose(0.36), t - 0.007, t + 0.007, () => -0.008, 0.04)),
  ...[-0.2, 0, 0.2].flatMap(t => slab(nose(0.6), nose(0.735), t - 0.007, t + 0.007, () => -0.012, 0.04)),
];
export const nosePoint = (u: number, t: number) => top(nose(u), t);

const lensAt = (k: number, inset: number, out: Relief) => {
  const { s0, s1, t0, t1 } = LIGHT;
  return strip(nose(s0 + inset), nose(s1 - inset), k * (t0 + inset * 0.4), k * (t1 - inset * 0.4), out, 0.03, 0.0026);
};
export const headlights = () => BOTH.map(k => lensAt(k, 0.01, (_, t) => -0.002 + 0.0007 * Math.cos(t * 300)));
export const reflectors = () => BOTH.map(k => {
  const mid = (LIGHT.t0 + LIGHT.t1) / 2, half = (LIGHT.t1 - LIGHT.t0) / 2, sm = nose(0.5), sh = Math.abs(nose(LIGHT.s1) - nose(LIGHT.s0)) / 2;
  return strip(nose(LIGHT.s0), nose(LIGHT.s1), k * LIGHT.t0, k * LIGHT.t1, (s, t) => {
    const u = (Math.abs(t) - mid) / half, v = (s - sm) / sh;
    return -0.022 - 0.075 * Math.max(0, 1 - u * u * 0.8 - v * v * 0.55);
  }, 0.008, 0.012);
});
export const bulbPoint = (k: number) => top(nose(0.5), k * (LIGHT.t0 + LIGHT.t1) / 2, -0.06);
export const lightRims = () => BOTH.map(k => ring(nose(LIGHT.s1), nose(LIGHT.s0), k * LIGHT.t0, k * LIGHT.t1, 0.0045));
export const signals = () => BOTH.flatMap(k => [
  strip(nose(LIGHT.s1 - 0.01), nose(LIGHT.s0 + 0.01), k * (LIGHT.t1 + 0.008), k, s => 0.001 + 0.0006 * Math.cos(s * 700), 0.0025),
  sideMesh(SIGNAL, [], k, 0.001),
]);

const lamp = (s0: number, s1: number, t0: number, t1: number) => BOTH.map(k => strip(tail(s0), tail(s1), k * t0, k * t1, s => 0.004 + 0.0006 * Math.cos(s * 600), 0.0028));
const LAMP_MID = (LAMP.s0 + LAMP.s1) / 2;
export const tailRed = () => lamp(LAMP.s0, LAMP_MID, 0.62, 0.78);
export const tailDark = () => [...lamp(LAMP.s0, LAMP.s1, 0.46, 0.62), ...lamp(LAMP.s0, LAMP.s1, 0.78, 0.88)];
export const tailWhite = () => lamp(LAMP_MID, LAMP.s1, 0.62, 0.78);
export const tailAmber = () => [...lamp(LAMP.s0, LAMP.s1, 0.88, 1), ...BOTH.map(k => sideMesh([...rim(tail(LAMP.s0), tail(LAMP.s1)), px(862, 262), px(862, 232)], [], k, 0.004))];
export const tailRims = () => BOTH.flatMap(k => [
  ...[LAMP.s0, LAMP.s1].map(s => crossTop(tail(s), k * 0.46, k, 0.004, 0.002)),
  ...[0.46, 0.62, 0.78, 0.88].map(t => alongTop(tail(LAMP.s0), tail(LAMP.s1), k * t, t === 0.46 ? 0.004 : 0.0018, 0.004)),
]);

export const sideGlass = () => BOTH.flatMap(k => [sideMesh(DOOR_GLASS, [], k, -0.006), sideMesh(REAR_GLASS, [], k, -0.004)]);
export const windscreen = () => [strip(SCREEN.a, SCREEN.b, -GLASS_T, GLASS_T, -0.002, 0.03)];
export const rearGlass = () => [strip(BACK.a, BACK.b, -HATCH_T, HATCH_T, -0.002, 0.03)];
export const seals = () => [
  ...BOTH.flatMap(k => [DOOR_GLASS, REAR_GLASS].map(g => onSide(g, k, 0.0085, true, -0.002))),
  ring(SCREEN.a, SCREEN.b, -GLASS_T, GLASS_T, 0.0105),
  ring(BACK.a, BACK.b, -HATCH_T, HATCH_T, 0.0105),
];

function bumper(center: number, corner: number, dir: number, levels: [number, number, number][]) {
  const rows = levels.map(([y, inset, end]) => {
    const half = new THREE.CatmullRomCurve3([
      new THREE.Vector3(center, y, 0),
      new THREE.Vector3(center + dir * 0.012, y, 0.4),
      new THREE.Vector3(center + dir * 0.052, y, 0.68),
      new THREE.Vector3(corner, y, 0.803),
      new THREE.Vector3(mix(corner, end, 0.4), y, 0.828),
      new THREE.Vector3(end, y, 0.832),
    ], false, 'centripetal');
    return steps(-1, 1, 0.02).map(s => {
      const p = half.getPoint(Math.abs(s));
      return new THREE.Vector3(p.x + dir * inset * Math.min(1, (1 - Math.abs(s)) * 2.2), y, Math.sign(s) * (p.z - Math.min(inset, 0.045) * 0.7));
    });
  });
  return sheet(rows);
}

const FACE = (hi: number, step: number, low: number, end: number, dir: number, tuck: number): [number, number, number][] => [
  [hi - 0.002, 0.09, end], [hi, 0.02, end], [hi - 0.002, 0.012, end], [hi - 0.007, 0.004, end], [hi - 0.016, 0, end], [hi - 0.03, -0.001, end - dir * 0.005], [step + 0.03, -0.001, end - dir * 0.05],
  [step + 0.012, 0.001, end - dir * 0.054], [step + 0.004, 0.006, end - dir * 0.056], [step, 0.02, end - dir * 0.057], [step - 0.004, tuck * 0.8, end - dir * 0.058], [step - 0.014, tuck, end - dir * 0.06],
  [low + 0.02, tuck + 0.02, end - dir * 0.1], [low + 0.006, tuck + 0.026, end - dir * 0.105], [low, tuck + 0.04, end - dir * 0.106], [low + 0.002, tuck + 0.08, end - dir * 0.106],
];
export const frontBumper = () => bumper(-0.776, -0.645, 1, FACE(0.62, 0.46, 0.355, -0.23, 1, 0.09));
export const rearBumper = () => bumper(3.204, 3.1, -1, FACE(0.562, 0.405, 0.325, 2.69, -1, 0.03));

export const handlePoint = (k: number) => side(...px(587, 219), k, 0.012).toArray() as P3;
export const mirrorPoint = (k: number) => side(...px(404, 191), k, 0.07).toArray() as P3;
export const markerPoint = (k: number) => side(...px(341, 240), k, 0.003).toArray() as P3;
export const pillarPoint = (k: number) => side(...px(628, 190), k, 0.005).toArray() as P3;
export const screenPoint = (u: number, t: number) => top(mix(AT.COWL, AT.RF, u), t, 0.016);
export const hatchPoint = (u: number, t: number) => top(mix(AT.RB, AT.HB, u), t, 0.016);
export const tailPoint = (u: number, t: number) => top(tail(u), t);
