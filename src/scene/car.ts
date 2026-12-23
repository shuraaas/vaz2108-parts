import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { NodeId } from '../scheme';
import { BOTH, REAR, WHEEL_R, bumpers, glass, grille, handlePoint, hatchPoint, headlights, mirrorPoint, moldings, panels, screenPoint, seams, tailPoint, taillights, type P3 } from './body';

export type Tone = 'metal' | 'dark' | 'light' | 'glass' | 'paint' | 'red' | 'cloth';
export type Part = { geometry: THREE.BufferGeometry; tone: Tone; smooth?: boolean };
export type CarParts = { parts: Record<NodeId, Part[]>; lines: THREE.Vector3[][] };

const V = (p: P3) => new THREE.Vector3(...p);
type Rot = [number, number, number];

function place(g: THREE.BufferGeometry, at: P3, rot: Rot = [0, 0, 0]) {
  g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...rot)));
  g.translate(...at);
  return g;
}

const part = (geometry: THREE.BufferGeometry, tone: Tone = 'metal'): Part => ({ geometry, tone });
const box = (at: P3, size: P3, tone?: Tone, r = 0.015, rot?: Rot) => part(place(new RoundedBoxGeometry(...size, 2, Math.min(r, Math.min(...size) / 2.01)), at, rot), tone);

function rod(a: P3, b: P3, r: number, tone?: Tone, r2 = r, seg = 20) {
  const from = V(a), to = V(b), dir = to.clone().sub(from);
  const g = new THREE.CylinderGeometry(r2, r, dir.length(), seg);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()));
  g.translate(...from.add(to).multiplyScalar(0.5).toArray());
  return part(g, tone);
}

const pipe = (pts: P3[], r: number, tone?: Tone): Part => ({
  ...part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V), false, 'catmullrom', 0.3), pts.length * 12, r, 10), tone),
  smooth: true,
});

function spring(a: P3, b: P3, r: number, turns: number, wire: number) {
  const from = V(a), to = V(b);
  const pts = Array.from({ length: turns * 14 + 1 }, (_, i) => {
    const k = i / (turns * 14), an = k * turns * Math.PI * 2;
    return from.clone().lerp(to, k).add(new THREE.Vector3(Math.cos(an) * r, 0, Math.sin(an) * r));
  });
  return { ...part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 28, wire, 7), 'light'), smooth: true };
}

const mirror = (f: (k: number) => Part[]) => BOTH.flatMap(f);

function wheel(x: number, k: number): Part[] {
  const w = 0.0875, z = k * 0.69, R = WHEEL_R;
  const lathe = (pts: [number, number][], tone: Tone) =>
    part(place(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 48), [x, R, z], [k * Math.PI / 2, 0, 0]), tone);
  return [
    lathe([[0.172, -w * 0.9], [0.225, -w], [0.268, -w * 0.96], [R, -w * 0.72], [R, w * 0.72], [0.268, w * 0.96], [0.225, w], [0.172, w * 0.9]], 'dark'),
    lathe([[0.176, -w * 0.9], [0.165, -w * 0.5], [0.165, w * 0.6], [0.178, w * 0.92], [0.168, w * 0.92], [0.155, w * 0.5], [0.12, w * 0.3], [0.09, w * 0.62], [0.05, w * 0.6], [0.045, w * 0.8], [0, w * 0.82]], 'light'),
    ...Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return rod([x + Math.cos(a) * 0.138, R + Math.sin(a) * 0.138, z + k * w * 0.3], [x + Math.cos(a) * 0.138, R + Math.sin(a) * 0.138, z + k * w * 0.46], 0.013, 'dark');
    }),
  ];
}

function seat(x: number, z: number, width: number): Part[] {
  return [
    box([x, 0.42, z], [0.5, 0.15, width], 'cloth', 0.06, [0, 0, 0.1]),
    box([x + 0.31, 0.72, z], [0.14, 0.6, width], 'cloth', 0.06, [0, 0, -0.3]),
  ];
}

export function buildCar(): CarParts {
  const parts: Record<NodeId, Part[]> = {
    engine: [
      box([-0.19, 0.47, -0.19], [0.2, 0.26, 0.5], 'metal', 0.02, [0, 0, 0.12]),
      box([-0.17, 0.64, -0.19], [0.17, 0.12, 0.48], 'light', 0.02, [0, 0, 0.12]),
      box([-0.16, 0.725, -0.19], [0.13, 0.06, 0.45], 'metal', 0.025, [0, 0, 0.12]),
      box([-0.2, 0.3, -0.19], [0.24, 0.1, 0.42], 'dark', 0.03),
      box([-0.18, 0.5, -0.47], [0.17, 0.42, 0.05], 'dark', 0.02, [0, 0, 0.12]),
      rod([-0.2, 0.38, -0.5], [-0.2, 0.38, -0.54], 0.075, 'light'),
      rod([-0.15, 0.755, -0.1], [-0.15, 0.785, -0.1], 0.03, 'dark'),
      ...[0, 1, 2, 3].map(i => rod([-0.27, 0.64, -0.37 + i * 0.115], [-0.33, 0.68, -0.37 + i * 0.115], 0.012, 'dark')),
    ],
    gearbox: [
      rod([-0.17, 0.42, 0.07], [-0.15, 0.4, 0.2], 0.17, 'light', 0.12),
      box([-0.14, 0.4, 0.31], [0.2, 0.2, 0.24], 'light', 0.05),
      rod([-0.13, 0.4, 0.42], [-0.13, 0.4, 0.48], 0.075, 'light'),
      rod([0, 0.31, 0.04], [0, 0.31, 0.2], 0.1, 'light'),
      rod([0.02, 0.4, 0.14], [1.02, 0.36, 0], 0.011, 'dark'),
      rod([1.02, 0.36, 0], [1.06, 0.6, 0], 0.009, 'dark'),
      part(place(new THREE.SphereGeometry(0.027, 16, 12), [1.06, 0.61, 0]), 'dark'),
      ...mirror(k => {
        const inner = k > 0 ? 0.2 : 0.02;
        return [
          rod([0, 0.31, k > 0 ? inner : 0.04], [0, 0.295, k * 0.58], 0.014, 'metal'),
          rod([0, 0.308, k > 0 ? 0.21 : -0.02], [0, 0.306, k > 0 ? 0.31 : -0.12], 0.05, 'dark', 0.026),
          rod([0, 0.297, k * 0.47], [0, 0.294, k * 0.56], 0.026, 'dark', 0.05),
        ];
      }),
    ],
    filters: [
      rod([0.05, 0.79, -0.17], [0.05, 0.855, -0.17], 0.15, 'light', 0.15, 40),
      rod([0.05, 0.855, -0.17], [0.05, 0.868, -0.17], 0.13, 'metal', 0.12, 40),
      rod([-0.08, 0.82, -0.2], [-0.24, 0.82, -0.32], 0.028, 'dark'),
      rod([-0.3, 0.42, -0.33], [-0.4, 0.42, -0.33], 0.042, 'light'),
      rod([0.2, 0.68, -0.38], [0.2, 0.76, -0.38], 0.024, 'light'),
    ],
    cooling: [
      box([-0.555, 0.47, 0.06], [0.045, 0.34, 0.5], 'dark', 0.01),
      ...BOTH.map(k => box([-0.555, 0.47, 0.06 + k * 0.275], [0.06, 0.36, 0.05], 'light', 0.015)),
      part(place(new THREE.TorusGeometry(0.155, 0.012, 8, 40), [-0.505, 0.47, 0.08], [0, Math.PI / 2, 0]), 'metal'),
      ...[0, 1, 2, 3].map(i => box([-0.5, 0.47, 0.08], [0.012, 0.28, 0.05], 'light', 0.004, [(i * Math.PI) / 4, 0.35, 0])),
      rod([-0.49, 0.47, 0.08], [-0.43, 0.47, 0.08], 0.045, 'dark'),
      pipe([[-0.54, 0.62, -0.21], [-0.44, 0.67, -0.16], [-0.3, 0.68, 0.02], [-0.19, 0.65, 0.09]], 0.019, 'dark'),
      pipe([[-0.54, 0.34, -0.21], [-0.44, 0.32, -0.2], [-0.32, 0.36, -0.12], [-0.27, 0.42, -0.1]], 0.019, 'dark'),
      box([-0.17, 0.72, 0.42], [0.17, 0.15, 0.13], 'light', 0.03),
      rod([-0.17, 0.79, 0.42], [-0.17, 0.82, 0.42], 0.028, 'dark'),
      pipe([[-0.17, 0.65, 0.42], [-0.26, 0.56, 0.38], [-0.42, 0.4, 0.34], [-0.53, 0.38, 0.33]], 0.011, 'dark'),
    ],
    fuel: [
      box([0.05, 0.735, -0.17], [0.13, 0.1, 0.1], 'metal', 0.015),
      rod([0.05, 0.62, -0.17], [0.05, 0.69, -0.17], 0.035, 'light', 0.05),
      box([1.93, 0.32, 0], [0.4, 0.15, 0.96], 'light', 0.05),
      rod([1.93, 0.395, 0.1], [1.93, 0.42, 0.1], 0.05, 'dark'),
      pipe([[1.74, 0.29, -0.3], [1.4, 0.23, -0.33], [0.6, 0.23, -0.33], [0.36, 0.34, -0.36], [0.2, 0.62, -0.38], [0.09, 0.72, -0.24]], 0.008, 'dark'),
      pipe([[2.1, 0.33, -0.42], [2.3, 0.46, -0.62], [2.5, 0.66, -0.68], [2.62, 0.72, -0.74]], 0.026, 'dark'),
    ],
    exhaust: [
      ...[0, 1, 2, 3].map(i => pipe([[-0.08, 0.61, -0.37 + i * 0.115], [0.03, 0.57, -0.34 + i * 0.1], [0.08, 0.45, -0.2 + i * 0.01]], 0.018, 'metal')),
      pipe([[0.08, 0.47, -0.19], [0.13, 0.3, -0.14], [0.32, 0.19, -0.04], [0.7, 0.18, 0], [1.0, 0.18, 0]], 0.024, 'metal'),
      rod([0.98, 0.19, 0], [1.42, 0.19, 0], 0.062, 'light', 0.062, 28),
      pipe([[1.4, 0.18, 0], [1.75, 0.18, 0.04], [2.1, 0.19, 0.14], [2.35, 0.38, 0.22], [2.6, 0.38, 0.24], [2.68, 0.34, 0.25]], 0.022, 'metal'),
      part(place(new THREE.CylinderGeometry(0.1, 0.1, 0.42, 32).scale(1, 1, 0.75), [2.88, 0.33, 0.27], [0, 0, Math.PI / 2]), 'light'),
      pipe([[3.08, 0.32, 0.29], [3.15, 0.31, 0.29], [3.2, 0.28, 0.29]], 0.02, 'metal'),
    ],
    suspension: [
      ...mirror(k => [
        rod([0, 0.3, k * 0.6], [0.02, 0.62, k * 0.575], 0.028, 'metal'),
        rod([0.02, 0.6, k * 0.575], [0.035, 0.85, k * 0.555], 0.012, 'light'),
        spring([0.015, 0.54, k * 0.58], [0.035, 0.82, k * 0.557], 0.072, 5, 0.01),
        rod([0.015, 0.53, k * 0.58], [0.016, 0.54, k * 0.58], 0.082, 'light'),
        rod([0.035, 0.82, k * 0.557], [0.036, 0.85, k * 0.555], 0.085, 'dark'),
        box([-0.01, 0.2, k * 0.48], [0.05, 0.03, 0.3], 'metal', 0.01),
        rod([-0.02, 0.2, k * 0.5], [-0.32, 0.23, k * 0.36], 0.013, 'metal'),
        part(place(new THREE.SphereGeometry(0.026, 16, 12), [0, 0.215, k * 0.62]), 'dark'),
        rod([2.02, 0.33, k * 0.53], [2.46, 0.29, k * 0.56], 0.028, 'metal'),
        rod([2.02, 0.33, k * 0.49], [2.02, 0.33, k * 0.57], 0.036, 'dark'),
        rod([2.48, 0.27, k * 0.56], [2.51, 0.56, k * 0.54], 0.025, 'metal'),
        rod([2.51, 0.54, k * 0.54], [2.53, 0.84, k * 0.52], 0.011, 'light'),
        spring([2.505, 0.5, k * 0.54], [2.53, 0.82, k * 0.52], 0.06, 7, 0.009),
        rod([2.505, 0.49, k * 0.54], [2.506, 0.5, k * 0.54], 0.068, 'light'),
      ]),
      pipe([[0.06, 0.21, -0.46], [-0.1, 0.24, -0.42], [-0.32, 0.25, -0.34], [-0.34, 0.25, 0], [-0.32, 0.25, 0.34], [-0.1, 0.24, 0.42], [0.06, 0.21, 0.46]], 0.011, 'dark'),
      box([2.22, 0.31, 0], [0.07, 0.05, 1.08], 'metal', 0.015),
    ],
    brakes: [
      ...mirror(k => [
        rod([0, 0.29, k * 0.628], [0, 0.29, k * 0.64], 0.12, 'light', 0.12, 40),
        rod([0, 0.29, k * 0.6], [0, 0.29, k * 0.67], 0.06, 'metal'),
        box([0.105, 0.32, k * 0.634], [0.075, 0.14, 0.085], 'dark', 0.02),
        rod([2.46, 0.29, k * 0.6], [2.46, 0.29, k * 0.655], 0.115, 'light', 0.11, 40),
        rod([2.46, 0.29, k * 0.65], [2.46, 0.29, k * 0.68], 0.035, 'metal'),
        pipe([[1.35, 0.25, k * 0.03], [1.7, 0.225, k * 0.2], [2.05, 0.24, k * 0.44], [2.42, 0.28, k * 0.58]], 0.006, 'dark'),
      ]),
      rod([0.32, 0.72, 0.34], [0.43, 0.74, 0.34], 0.105, 'dark', 0.12, 36),
      rod([0.18, 0.7, 0.34], [0.33, 0.72, 0.34], 0.024, 'light'),
      box([0.22, 0.765, 0.34], [0.12, 0.065, 0.07], 'light', 0.015),
      rod([1.38, 0.38, 0], [1.14, 0.47, 0], 0.013, 'dark'),
      rod([1.38, 0.38, 0], [1.38, 0.26, 0], 0.02, 'metal'),
    ],
    electric: [
      box([-0.42, 0.62, 0.45], [0.17, 0.17, 0.24], 'dark', 0.012),
      ...BOTH.map(k => rod([-0.42, 0.705, 0.45 + k * 0.08], [-0.42, 0.73, 0.45 + k * 0.08], 0.011, 'light')),
      rod([-0.35, 0.56, -0.46], [-0.35, 0.56, -0.31], 0.065, 'light', 0.065, 28),
      rod([-0.35, 0.56, -0.5], [-0.35, 0.56, -0.47], 0.04, 'dark'),
      rod([-0.31, 0.5, 0.02], [-0.31, 0.5, 0.2], 0.042, 'metal'),
      rod([-0.31, 0.545, 0.05], [-0.31, 0.545, 0.16], 0.022, 'dark'),
      rod([-0.16, 0.66, 0.06], [-0.16, 0.66, 0.14], 0.042, 'dark'),
      box([0.3, 0.8, -0.42], [0.16, 0.07, 0.2], 'dark', 0.015),
      pipe([[-0.42, 0.72, 0.37], [-0.36, 0.66, 0.28], [-0.31, 0.56, 0.17]], 0.008, 'red'),
    ],
    heater: [
      box([0.53, 0.7, 0], [0.22, 0.26, 0.34], 'dark', 0.04),
      rod([0.4, 0.8, 0], [0.4, 0.8, 0.14], 0.09, 'metal', 0.09, 28),
      box([0.57, 0.52, 0], [0.13, 0.12, 0.22], 'metal', 0.02),
      ...mirror(k => [pipe([[0.55, 0.8, k * 0.14], [0.62, 0.84, k * 0.35], [0.68, 0.84, k * 0.6]], 0.034, 'metal')]),
      ...BOTH.map(k => pipe([[0.42, 0.6, k * 0.05], [0.28, 0.6, k * 0.05], [0.1, 0.62, 0.05 + k * 0.03]], 0.01, 'dark')),
    ],
    steering: [
      rod([0.16, 0.36, -0.3], [0.16, 0.36, 0.3], 0.026, 'metal'),
      ...mirror(k => [
        rod([0.16, 0.36, k * 0.06], [0.08, 0.34, k * 0.59], 0.011, 'light'),
        part(place(new THREE.SphereGeometry(0.021, 14, 10), [0.08, 0.34, k * 0.59]), 'dark'),
      ]),
      rod([0.16, 0.38, 0.24], [0.42, 0.55, 0.34], 0.013, 'light'),
      rod([0.42, 0.55, 0.34], [0.9, 0.86, 0.35], 0.022, 'metal'),
      ...(() => {
        const tilt = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0.84, 0.54, 0));
        const at = (g: THREE.BufferGeometry, tone: Tone) => part(g.applyQuaternion(tilt).translate(0.93, 0.88, 0.35), tone);
        return [at(new THREE.TorusGeometry(0.185, 0.013, 12, 48), 'dark'), at(new RoundedBoxGeometry(0.06, 0.36, 0.02, 2, 0.008), 'dark'), at(new RoundedBoxGeometry(0.12, 0.12, 0.035, 2, 0.015), 'dark')];
      })(),
    ],
    salon: [
      ...mirror(k => [
        ...seat(1.22, k * 0.36, 0.48),
        box([1.66, 1.07, k * 0.36], [0.08, 0.15, 0.25], 'cloth', 0.035, [0, 0, -0.2]),
      ]),
      ...seat(2.0, 0, 1.12),
      box([0.72, 0.8, 0], [0.24, 0.16, 1.3], 'dark', 0.05),
      box([0.78, 0.9, 0.35], [0.14, 0.09, 0.36], 'dark', 0.03),
    ],
    panels: [...panels().map(g => part(g, 'paint')), ...grille().map(g => part(g.translate(-0.006, 0, 0), 'dark'))],
    glass: glass().map(g => part(g, 'glass')),
    bumpers: bumpers().map(g => part(g, 'dark')),
    molding: moldings().map(g => part(g, 'dark')),
    headlight: [
      ...headlights().map(g => part(g, 'light')),
      ...mirror(k => [box([-0.22, 0.683, k * 0.838], [0.07, 0.03, 0.01], 'red', 0.004)]),
    ],
    taillight: taillights().map(g => part(g, 'red')),
    mirror: mirror(k => [
      box(mirrorPoint(k), [0.09, 0.12, 0.19], 'dark', 0.03, [0, k * 0.15, 0]),
      box([mirrorPoint(k)[0] - 0.01, mirrorPoint(k)[1] - 0.03, k * 0.76], [0.05, 0.04, 0.08], 'dark', 0.01),
    ]),
    locks: [
      ...mirror(k => [box(handlePoint(k), [0.19, 0.04, 0.03], 'dark', 0.012), rod([handlePoint(k)[0] + 0.02, 0.735, k * 0.79], [handlePoint(k)[0] + 0.02, 0.735, k * 0.822], 0.014, 'light')]),
      (() => {
        const p = tailPoint(0.3, 0);
        return rod([p.x - 0.02, p.y, 0], [p.x + 0.014, p.y, 0], 0.02, 'dark');
      })(),
    ],
    wipers: (() => {
      const blade = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => [
        rod(a.toArray(), b.toArray(), 0.008, 'dark'),
        rod(b.clone().lerp(c, -1).toArray(), c.toArray(), 0.007, 'dark'),
      ];
      return [
        ...blade(screenPoint(0.02, 0.62), screenPoint(0.16, 0.2), screenPoint(0.2, -0.1)),
        ...blade(screenPoint(0.02, -0.05), screenPoint(0.16, -0.45), screenPoint(0.2, -0.75)),
        ...blade(hatchPoint(0.9, 0), hatchPoint(0.68, 0.24), hatchPoint(0.62, 0.42)),
      ];
    })(),
    wheels: [0, REAR].flatMap(x => mirror(k => wheel(x, k))),
  };
  return { parts, lines: seams() };
}
