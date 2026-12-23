import * as THREE from 'three';

export type P2 = [number, number];
export type P3 = [number, number, number];

const K = 0.005279;
const px = (x: number, y: number): P2 => [(x - 285) * K, (369 - y) * K];
const clamp = THREE.MathUtils.clamp;

export const WHEELBASE = 2.46;
export const WHEEL_R = 0.29;
export const REAR = WHEELBASE;

const WIDTH: P2[] = [[0, 0.72], [0.25, 0.766], [0.417, 0.798], [0.55, 0.806], [0.715, 0.808], [0.735, 0.803], [0.91, 0.755], [1.37, 0.56]];

function halfWidth(x: number, y: number) {
  let w = WIDTH[WIDTH.length - 1][1];
  for (let i = 1; i < WIDTH.length; i++) {
    const [y0, w0] = WIDTH[i - 1], [y1, w1] = WIDTH[i];
    if (y <= y1) {
      w = w0 + ((w1 - w0) * (y - y0)) / (y1 - y0);
      break;
    }
  }
  for (const c of [0, WHEELBASE]) w += 0.013 * Math.exp(-(((Math.hypot(x - c, y - WHEEL_R) - 0.345) / 0.045) ** 2));
  if (x < -0.2) w *= 1 - 0.14 * ((-0.2 - x) / 0.58) ** 2;
  if (x > 2.7) w *= 1 - 0.07 * ((x - 2.7) / 0.5) ** 2;
  return w;
}

function skin(x: number, y: number, t: number, crown = 0, out = 0): P3 {
  const front = clamp((-0.3 - x) / 0.4, 0, 1), back = clamp((x - 2.7) / 0.4, 0, 1);
  const fade = Math.min(clamp((x + 0.58) / 0.25, 0, 1), clamp((3.05 - x) / 0.2, 0, 1));
  return [x + (0.07 * front - 0.05 * back) * t * t, y + crown * fade * (1 - t * t), t * (halfWidth(x, y) + out)];
}

export function grid(nu: number, nv: number, f: (u: number, v: number) => P3) {
  const pos: number[] = [], idx: number[] = [];
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) pos.push(...f(i / nu, j / nv));
  const at = (i: number, j: number) => i * (nv + 1) + j;
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) idx.push(at(i, j), at(i + 1, j), at(i, j + 1), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

const along = (pts: P2[]) => {
  const len = [0];
  for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = len[len.length - 1];
  return (s: number): P2 => {
    const d = s * total;
    let i = 1;
    while (i < pts.length - 1 && len[i] < d) i++;
    const k = (d - len[i - 1]) / (len[i] - len[i - 1]);
    return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k];
  };
};

const strip = (pts: P2[], crown: number, s0 = 0, s1 = 1, t0 = -1, t1 = 1, nu = 12) => {
  const at = along(pts);
  return grid(nu, 14, (u, v) => {
    const [x, y] = at(s0 + (s1 - s0) * u);
    return skin(x, y, t0 + (t1 - t0) * v, crown);
  });
};

const framed = (pts: P2[], crown: number, s0: number, s1: number, t: number) => [
  strip(pts, crown, 0, s0),
  strip(pts, crown, s1, 1),
  strip(pts, crown, s0, s1, -1, -t),
  strip(pts, crown, s0, s1, t, 1),
];

const arc = (cx: number, cy: number, r: number, n = 18): P2[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = Math.PI - (Math.PI * i) / n;
    return px(cx + r * Math.cos(a), cy - r * Math.sin(a));
  });

const SEAM = 196;
const NOSE: P2[] = [px(176, 215), px(158, 228), px(152, 250), px(152, 268)];
const LIP: P2[] = [px(SEAM, 211), px(176, 215)];
const HOOD: P2[] = [px(SEAM, 211), px(260, 202), px(350, 188)];
const SCREEN: P2[] = [px(350, 188), px(466, 113)];
const ROOF: P2[] = [px(466, 113), px(480, 111), px(600, 109), px(735, 118), px(750, 126)];
const HATCH: P2[] = [px(750, 126), px(862, 196)];
const TAIL: P2[] = [px(862, 196), px(878, 206), px(881, 235), px(879, 268)];

const FENDER: P2[] = [
  px(SEAM, 211), px(260, 202), px(350, 188), px(366, 190), px(381, 206), px(377, 260), px(382, 312), px(383, 321), px(352, 321),
  ...arc(285, 314, 65).reverse(), px(219, 300), px(SEAM, 297),
];
const DOOR: P2[] = [px(381, 206), px(398, 190), px(470, 121), px(608, 119), px(614, 200), px(618, 250), px(610, 314), px(382, 312), px(377, 260)];
const QUARTER: P2[] = [
  px(350, 188), px(466, 113), px(480, 111), px(600, 109), px(735, 118), px(750, 126), px(862, 196), px(878, 206), px(881, 235), px(879, 268), px(876, 298), px(818, 304),
  ...arc(751, 314, 65).reverse(), px(684, 323), px(383, 321), px(382, 312), px(610, 314), px(618, 250), px(614, 200), px(608, 119), px(470, 121), px(398, 190), px(381, 206), px(366, 190),
];
const MASK: P2[] = [px(SEAM, 211), px(176, 215), px(158, 228), px(152, 250), px(152, 268), px(SEAM, 268)];
const SIGNAL: P2[] = [px(160, 228), px(172, 223), px(170, 249), px(153, 249)];
const PILLAR: P2[] = [px(609, 121), px(626, 122), px(637, 199), px(615, 200)];
const SILL: P2[] = [px(354, 313), px(684, 315), px(684, 323), px(352, 321)];
const CARD: P2[] = [px(392, 202), px(606, 202), px(610, 250), px(604, 300), px(390, 300)];
const DOOR_GLASS: P2[] = [px(415, 197), px(482, 128), px(601, 127), px(604, 198)];
const REAR_GLASS: P2[] = [px(638, 197), px(628, 127), px(722, 130), px(806, 184), px(798, 193)];
const LEVELS = [...new Set([...WIDTH.map(w => w[0]), ...Array.from({ length: 46 }, (_, i) => +(i * 0.032).toFixed(3))])].sort((a, b) => a - b);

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

function sideMesh(outline: P2[], holes: P2[][], side: number, out = 0) {
  const loops = [outline, ...holes];
  const edges = loops.flatMap(l => l.map((a, i) => [a, l[(i + 1) % l.length]] as const)).filter(([a, b]) => Math.abs(a[0] - b[0]) > 1e-9);
  const xs = loops.flat().map(p => p[0]);
  const min = Math.min(...xs), max = Math.max(...xs);
  for (let x = min; x < max; x += 0.032) xs.push(x);
  xs.sort((a, b) => a - b);
  const pos: number[] = [], nor: number[] = [];
  const put = ([x, y]: P2) => {
    const o = V3(x, y, side, out);
    const dx = V3(x + 0.004, y, side, out).sub(o), dy = V3(x, y + 0.004, side, out).sub(o);
    pos.push(...o.toArray());
    nor.push(...dx.cross(dy).multiplyScalar(side).normalize().toArray());
  };
  for (let i = 1; i < xs.length; i++) {
    const x0 = xs[i - 1], x1 = xs[i];
    if (x1 - x0 < 1e-6) continue;
    const mid = (x0 + x1) / 2;
    const yAt = ([a, b]: (typeof edges)[number], x: number) => a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]);
    const cut = edges.filter(([a, b]) => (a[0] < mid) !== (b[0] < mid)).sort((a, b) => yAt(a, mid) - yAt(b, mid));
    for (let j = 0; j + 1 < cut.length; j += 2) {
      const cell: P2[] = [[x0, yAt(cut[j], x0)], [x1, yAt(cut[j], x1)], [x1, yAt(cut[j + 1], x1)], [x0, yAt(cut[j + 1], x0)]];
      for (let k = 1; k < LEVELS.length; k++) {
        const c = band(band(cell, LEVELS[k - 1], true), LEVELS[k], false);
        for (let m = 1; m + 1 < c.length; m++) (side > 0 ? [c[0], c[m], c[m + 1]] : [c[0], c[m + 1], c[m]]).forEach(put);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  return g;
}

const V3 = (x: number, y: number, t: number, out: number) => new THREE.Vector3(...skin(x, y, t, 0, out));
export const BOTH = [-1, 1];
const LIGHT = { s0: 0.2, s1: 0.8, t0: 0.47, t1: 0.86 };
const LAMP = { s0: 0.36, s1: 0.78 };
const HOOD_T = 0.9;
const GLASS_T = 0.9, HATCH_T = 0.86;

export const hood = () => [strip(HOOD, 0.028, 0, 1, -HOOD_T, HOOD_T)];
export const fenders = () => BOTH.flatMap(k => [sideMesh(FENDER, [], k), strip(HOOD, 0.028, 0, 1, k * HOOD_T, k)]);
export const doors = () => BOTH.map(k => sideMesh(DOOR, [DOOR_GLASS], k));
export const quarters = () => BOTH.map(k => sideMesh(QUARTER, [REAR_GLASS], k));
export const pillars = () => BOTH.map(k => sideMesh(PILLAR, [], k, 0.004));
export const sills = () => BOTH.map(k => sideMesh(SILL, [], k, 0.005));
export const doorCards = () => BOTH.map(k => sideMesh(CARD, [], k, -0.045));
export const roof = () => [strip(ROOF, 0.028), ...framed(SCREEN, 0.028, 0.07, 0.95, GLASS_T)];
export const hatch = () => [...framed(HATCH, 0.028, 0.08, 0.86, HATCH_T), strip(TAIL, 0, 0, LAMP.s0)];
export const rearPanel = () => [strip(TAIL, 0, LAMP.s1, 1), strip(TAIL, 0, LAMP.s0, LAMP.s1, -0.46, 0.46)];

const bulge = (g: THREE.BufferGeometry, by: number, behind = Infinity) => {
  const p = g.getAttribute('position');
  for (let i = 0; i < p.count; i++) {
    const z = Math.abs(p.getZ(i));
    if (p.getX(i) > behind) continue;
    p.setX(i, p.getX(i) - by * clamp((0.36 - z) / 0.2, 0, 1));
  }
  g.computeVertexNormals();
  return g;
};

const lip = () => {
  const g = strip(LIP, 0.028), p = g.getAttribute('position'), low = strip(LIP, 0).getAttribute('position');
  const [front] = px(176, 0), [back] = px(SEAM, 0);
  for (let i = 0; i < p.count; i++) p.setY(i, THREE.MathUtils.lerp(low.getY(i), p.getY(i), clamp((p.getX(i) - front) / (back - front), 0, 1)));
  return bulge(g, 0.022, back - 0.01);
};

export const mask = () => [
  ...BOTH.map(k => sideMesh(MASK, [], k)),
  lip(),
  bulge(strip(NOSE, 0, 0, LIGHT.s0), 0.022),
  strip(NOSE, 0, LIGHT.s1, 1),
  ...BOTH.map(k => strip(NOSE, 0, LIGHT.s0, LIGHT.s1, k * 0.4, k * LIGHT.t0)),
];
export const grilleBack = () => [strip(NOSE, 0, LIGHT.s0, LIGHT.s1, -0.4, 0.4).translate(0.03, 0, 0)];
export const grilleBars = () => [
  bulge(strip(NOSE, 0, 0.2, 0.27, -0.4, 0.4), 0.022),
  bulge(strip(NOSE, 0, 0.39, 0.59, -0.4, 0.4), 0.034),
  bulge(strip(NOSE, 0, 0.71, 0.8, -0.4, 0.4), 0.022),
  ...[-0.27, -0.14, 0, 0.14, 0.27].map(t => bulge(strip(NOSE, 0, 0.27, 0.71, t - 0.006, t + 0.006), 0.012)),
];
export const nosePoint = (s: number, t: number) => new THREE.Vector3(...skin(...along(NOSE)(s), t));

export const headlights = () => BOTH.map(k => strip(NOSE, 0, LIGHT.s0, LIGHT.s1, k * LIGHT.t0, k * LIGHT.t1));
export const reflectors = () => BOTH.map(k => strip(NOSE, 0, LIGHT.s0, LIGHT.s1, k * LIGHT.t0, k * LIGHT.t1).translate(0.05, 0, 0));
export const signals = () => BOTH.flatMap(k => [strip(NOSE, 0, LIGHT.s0, LIGHT.s1, k * LIGHT.t1, k), sideMesh(SIGNAL, [], k, 0.004)]);

const lamp = (s0: number, s1: number, t0: number, t1: number) => BOTH.map(k => strip(TAIL, 0, s0, s1, k * t0, k * t1, 4));
const LAMP_MID = (LAMP.s0 + LAMP.s1) / 2;
export const tailRed = () => lamp(LAMP.s0, LAMP_MID, 0.62, 0.78);
export const tailDark = () => [...lamp(LAMP.s0, LAMP.s1, 0.46, 0.62), ...lamp(LAMP.s0, LAMP.s1, 0.78, 0.88)];
export const tailWhite = () => lamp(LAMP_MID, LAMP.s1, 0.62, 0.78);
export const tailAmber = () => lamp(LAMP.s0, LAMP.s1, 0.88, 1);

export const sideGlass = () => BOTH.flatMap(k => [sideMesh(DOOR_GLASS, [], k, -0.006), sideMesh(REAR_GLASS, [], k, -0.006)]);
export const windscreen = () => [strip(SCREEN, 0.028, 0.07, 0.95, -GLASS_T, GLASS_T)];
export const rearGlass = () => [strip(HATCH, 0.028, 0.08, 0.86, -HATCH_T, HATCH_T)];

const loop = (at: (s: number) => P3, r: number) => {
  const pts = Array.from({ length: 160 }, (_, i) => new THREE.Vector3(...at(i / 160)));
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 200, r, 6, true);
};
const frame = (pts: P2[], s0: number, s1: number, t: number) => {
  const ring = along([[s0, -t], [s0, t], [s1, t], [s1, -t], [s0, -t]]);
  const at = along(pts);
  return loop(k => {
    const [s, v] = ring(k);
    return skin(...at(s), v, 0.028);
  }, 0.009);
};
export const seals = () => [
  ...BOTH.flatMap(k => [DOOR_GLASS, REAR_GLASS].map(g => {
    const at = along([...g, g[0]]);
    return loop(s => skin(...at(s), k, 0, 0.001), 0.0085);
  })),
  frame(SCREEN, 0.07, 0.95, GLASS_T),
  frame(HATCH, 0.08, 0.86, HATCH_T),
];
function bumper(center: number, corner: number, dir: number, levels: [number, number, number][]) {
  return grid(48, levels.length - 1, (u, v) => {
    const [y, inset, end] = levels[Math.round(v * (levels.length - 1))];
    const half = new THREE.CatmullRomCurve3([
      new THREE.Vector3(center, y, 0),
      new THREE.Vector3(center + dir * 0.012, y, 0.4),
      new THREE.Vector3(center + dir * 0.06, y, 0.67),
      new THREE.Vector3(corner, y, 0.8),
      new THREE.Vector3(end, y, 0.832),
    ]);
    const s = u * 2 - 1;
    const p = half.getPoint(Math.abs(s));
    const near = 1 - Math.abs(s);
    return [p.x + dir * inset * Math.min(1, near * 2.2), y, Math.sign(s) * (p.z - inset * 0.7)];
  });
}

export const frontBumper = () => bumper(-0.776, -0.62, 1, [[0.61, 0.09, -0.23], [0.612, 0.012, -0.23], [0.59, 0, -0.24], [0.475, 0, -0.29], [0.46, 0.02, -0.295], [0.35, 0.06, -0.34]]);
export const rearBumper = () => bumper(3.204, 3.09, -1, [[0.565, 0.09, 2.69], [0.567, 0.012, 2.69], [0.55, 0, 2.7], [0.45, 0, 2.74], [0.435, 0.02, 2.75], [0.33, 0.07, 2.8]]);

export const handlePoint = (side: number) => skin(...px(587, 219), side, 0, 0.012);
export const mirrorPoint = (side: number) => skin(...px(404, 191), side, 0, 0.07);
export const markerPoint = (side: number) => skin(...px(341, 240), side, 0, 0.003);
export const screenPoint = (s: number, t: number) => new THREE.Vector3(...skin(...along(SCREEN)(s), t, 0.045));
export const hatchPoint = (s: number, t: number) => new THREE.Vector3(...skin(...along(HATCH)(s), t, 0.045));
export const tailPoint = (s: number, t: number) => new THREE.Vector3(...skin(...along(TAIL)(s), t));
