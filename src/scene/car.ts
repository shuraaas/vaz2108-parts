import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { NodeId } from '../scheme';
import type { Shell, ShellPart } from './shell';

type P3 = [number, number, number];
const BOTH = [-1, 1];
const REAR = 2.46;

export type Tone = 'metal' | 'dark' | 'light' | 'glass' | 'paint' | 'red' | 'cloth' | 'lens' | 'amber' | 'ruby' | 'rubber' | 'plastic' | 'plate' | 'gauge' | 'gap' | 'chrome';
export type LampId = 'hazard' | 'position' | 'beam' | 'dash';
export type HingeId = 'hood' | 'hatch' | 'left' | 'right';
export type Shape = { geometry: THREE.BufferGeometry; tone: Tone; smooth?: boolean; lamp?: LampId; hinge?: HingeId };
export type Detail = { name: string; sub?: string; group?: string; bodyOnly?: boolean; shapes: Shape[] };

const V = (p: P3) => new THREE.Vector3(...p);
type Rot = [number, number, number];

function place(g: THREE.BufferGeometry, at: P3, rot: Rot = [0, 0, 0]) {
  g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...rot)));
  g.translate(...at);
  return g;
}

const part = (geometry: THREE.BufferGeometry, tone: Tone = 'metal'): Shape => ({ geometry, tone });
const box = (at: P3, size: P3, tone?: Tone, r = 0.015, rot?: Rot) => part(place(new RoundedBoxGeometry(...size, 3, Math.min(r, Math.min(...size) / 2.01)), at, rot), tone);
const ball = (at: P3, r: number, tone?: Tone) => part(place(new THREE.SphereGeometry(r, 18, 12), at), tone);

function rod(a: P3, b: P3, r: number, tone?: Tone, r2 = r, seg = 24) {
  const from = V(a), to = V(b), dir = to.clone().sub(from);
  const g = new THREE.CylinderGeometry(r2, r, dir.length(), seg);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()));
  g.translate(...from.add(to).multiplyScalar(0.5).toArray());
  return part(g, tone);
}

const pipe = (pts: P3[], r: number, tone?: Tone): Shape => ({
  ...part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V), false, 'catmullrom', 0.3), pts.length * 12, r, 10), tone),
  smooth: true,
});

function spring(a: P3, b: P3, r: number, turns: number, wire: number): Shape {
  const from = V(a), to = V(b);
  const pts = Array.from({ length: turns * 14 + 1 }, (_, i) => {
    const k = i / (turns * 14), an = k * turns * Math.PI * 2;
    return from.clone().lerp(to, k).add(new THREE.Vector3(Math.cos(an) * r, 0, Math.sin(an) * r));
  });
  return { ...part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 28, wire, 7), 'dark'), smooth: true };
}

const bellows = (a: P3, b: P3, r1: number, r2: number, n = 4) =>
  Array.from({ length: n }, (_, i) => {
    const from = V(a), to = V(b);
    const p = from.clone().lerp(to, i / n), q = from.clone().lerp(to, (i + 0.8) / n), r = r1 + ((r2 - r1) * i) / (n - 1);
    return rod(p.toArray(), q.toArray(), r, 'rubber', r * 0.86);
  });

const plate = (at: P3, dir: number): Shape[] => [
  box(at, [0.008, 0.112, 0.52], 'light', 0.003),
  { ...part(place(new THREE.PlaneGeometry(0.514, 0.106), [at[0] + dir * 0.0046, at[1], at[2]], [0, (dir * Math.PI) / 2, 0]), 'plate'), smooth: true },
];

const each = (f: (k: number) => Shape[]) => BOTH.flatMap(f);
const wheels = (f: (x: number, k: number) => Shape[]) => [0, REAR].flatMap(x => each(k => f(x, k)));
const d = (name: string, sub: string | undefined, shapes: Shape[], more: Partial<Detail> = {}): Detail => ({ name, sub, shapes, ...more });

function edgeX(g: THREE.BufferGeometry, y: number, dir: number) {
  const p = g.getAttribute('position');
  let x = -Infinity;
  for (let i = 0; i < p.count; i++) if (Math.abs(p.getZ(i)) < 0.2 && Math.abs(p.getY(i) - y) < 0.05) x = Math.max(x, p.getX(i) * dir);
  return x * dir;
}

function half(g: THREE.BufferGeometry, k: number) {
  const p = g.getAttribute('position'), src = g.getIndex()!.array, index: number[] = [];
  for (let i = 0; i < src.length; i += 3) if ((p.getZ(src[i]) + p.getZ(src[i + 1]) + p.getZ(src[i + 2])) * k > 0) index.push(src[i], src[i + 1], src[i + 2]);
  const out = new THREE.BufferGeometry();
  for (const [name, a] of Object.entries(g.attributes)) out.setAttribute(name, a);
  return out.setIndex(index);
}

const on = (hinge: HingeId, shapes: Shape[]) => shapes.map(s => ({ ...s, hinge }));
const onDoors = (...shapes: Shape[]) => shapes.flatMap(s => [on('left', [{ ...s, geometry: half(s.geometry, 1) }]), on('right', [{ ...s, geometry: half(s.geometry, -1) }])].flat());

function wiper(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3): Shape[] {
  return [rod(a.toArray(), b.toArray(), 0.007, 'plastic'), rod(b.clone().lerp(c, -1).toArray(), c.toArray(), 0.006, 'rubber')];
}

export function buildCar(shell: Shell): Record<NodeId, Detail[]> {
  const of = (name: ShellPart, tone: Tone, smooth = false, lamp?: LampId): Shape => ({ geometry: shell[name], tone, smooth, lamp });
  const gauges: Shape = { geometry: new THREE.PlaneGeometry(0.284, 0.071).rotateY(Math.PI / 2).rotateZ(0.66).translate(0.586, 0.919, 0.37), tone: 'gauge', smooth: true, lamp: 'dash' };
  const wheel = (name: ShellPart, tone: Tone) => wheels((x, k) => [{ geometry: shell[name].clone().rotateY(k > 0 ? 0 : Math.PI).translate(x, 0, 0), tone, smooth: true }]);
  const lockX = edgeX(shell.hatch, 0.81, 1), noseX = edgeX(shell.frontBumper, 0.52, -1), tailX = edgeX(shell.rearPanel, 0.65, 1);
  const onHatch = (u: number, z: number) => new THREE.Vector3(2.435 + u * 0.485 + 0.012, 1.288 - u * 0.296 + 0.022, z);
  return {
    engine: [
      d('Блок цилиндров', 'Поршни, кольца, вкладыши', [
        box([-0.19, 0.47, -0.19], [0.2, 0.26, 0.5], 'metal', 0.02, [0, 0, 0.12]),
        ...[0, 1, 2, 3].map(i => box([-0.298, 0.47, -0.37 + i * 0.115], [0.02, 0.16, 0.08], 'metal', 0.01, [0, 0, 0.12])),
      ]),
      d('Головка блока', 'Клапаны и ГБЦ', [
        box([-0.17, 0.64, -0.19], [0.17, 0.12, 0.48], 'light', 0.015, [0, 0, 0.12]),
        box([-0.16, 0.725, -0.19], [0.13, 0.06, 0.45], 'metal', 0.025, [0, 0, 0.12]),
        rod([-0.15, 0.755, -0.1], [-0.15, 0.785, -0.1], 0.03, 'dark'),
      ]),
      d('Поддон', 'Смазка', [box([-0.2, 0.3, -0.19], [0.24, 0.1, 0.42], 'dark', 0.03), rod([-0.2, 0.24, -0.1], [-0.2, 0.255, -0.1], 0.014, 'light', 0.014, 6)]),
      d('Привод ГРМ', 'Ремни, ролики и ГРМ', [
        box([-0.18, 0.5, -0.47], [0.17, 0.42, 0.05], 'dark', 0.02, [0, 0, 0.12]),
        rod([-0.2, 0.38, -0.5], [-0.2, 0.38, -0.54], 0.075, 'light'),
        rod([-0.2, 0.38, -0.54], [-0.2, 0.38, -0.55], 0.03, 'dark', 0.03, 6),
      ]),
      d('Свечи и провода', 'Зажигание', [0, 1, 2, 3].flatMap(i => [
        rod([-0.26, 0.64, -0.37 + i * 0.115], [-0.32, 0.68, -0.37 + i * 0.115], 0.012, 'light'),
        pipe([[-0.32, 0.68, -0.37 + i * 0.115], [-0.34, 0.77, -0.28 + i * 0.09], [-0.2, 0.75, 0.12]], 0.005, 'rubber'),
      ])),
      d('Опоры двигателя', 'Опоры двигателя', [box([-0.2, 0.33, -0.55], [0.1, 0.07, 0.08], 'rubber', 0.015), box([-0.05, 0.27, 0.32], [0.1, 0.06, 0.08], 'rubber', 0.015)]),
    ],
    gearbox: [
      d('Сцепление', 'Сцепление', [rod([-0.17, 0.42, 0.07], [-0.15, 0.4, 0.2], 0.17, 'light', 0.12, 32), pipe([[-0.1, 0.52, 0.2], [0.1, 0.62, 0.28], [0.45, 0.6, 0.42]], 0.007, 'rubber')]),
      d('Коробка передач', 'Корпус и мелкие детали КПП', [
        box([-0.14, 0.4, 0.31], [0.2, 0.2, 0.24], 'light', 0.05),
        ...[0, 1, 2].map(i => box([-0.14, 0.4, 0.24 + i * 0.07], [0.215, 0.215, 0.012], 'light', 0.005)),
        rod([-0.13, 0.4, 0.42], [-0.13, 0.4, 0.48], 0.075, 'light'),
        rod([0, 0.31, 0.04], [0, 0.31, 0.2], 0.1, 'light'),
      ]),
      d('Кулиса и рычаг', 'Кулиса и механизм выбора', [
        rod([0.02, 0.4, 0.14], [1.02, 0.36, 0], 0.011, 'dark'),
        rod([1.02, 0.36, 0], [1.06, 0.6, 0], 0.009, 'dark'),
        ball([1.06, 0.61, 0], 0.027, 'plastic'),
        rod([1.02, 0.4, 0], [1.045, 0.5, 0], 0.07, 'cloth', 0.02),
      ]),
      d('Валы привода', 'Приводы', each(k => [rod([0, 0.31, k > 0 ? 0.2 : 0.04], [0, 0.295, k * 0.58], 0.014, 'metal')])),
      d('ШРУСы', 'ШРУСы', each(k => [rod([0, 0.309, k > 0 ? 0.19 : 0], [0, 0.308, k > 0 ? 0.225 : -0.035], 0.05, 'metal'), rod([0, 0.294, k * 0.555], [0, 0.292, k * 0.595], 0.052, 'metal')])),
      d('Пыльники ШРУС', 'Пыльники ШРУС', each(k => [
        ...bellows([0, 0.308, k > 0 ? 0.225 : -0.035], [0, 0.305, k > 0 ? 0.32 : -0.13], 0.048, 0.024),
        ...bellows([0, 0.294, k * 0.555], [0, 0.297, k * 0.47], 0.048, 0.024),
      ])),
    ],
    filters: [
      d('Воздушный фильтр', 'Воздушные', [
        rod([0.05, 0.785, -0.17], [0.05, 0.85, -0.17], 0.15, 'dark', 0.15, 44),
        rod([0.05, 0.85, -0.17], [0.05, 0.862, -0.17], 0.14, 'metal', 0.13, 44),
        rod([-0.08, 0.82, -0.2], [-0.24, 0.81, -0.32], 0.028, 'dark'),
      ]),
      d('Масляный фильтр', 'Масляные', [rod([-0.3, 0.42, -0.33], [-0.4, 0.42, -0.33], 0.042, 'light')]),
      d('Топливный фильтр', 'Топливные', [rod([0.2, 0.68, -0.38], [0.2, 0.76, -0.38], 0.024, 'light')]),
    ],
    cooling: [
      d('Радиатор', 'Радиаторы', [
        box([-0.555, 0.47, 0.06], [0.045, 0.34, 0.5], 'dark', 0.01),
        ...Array.from({ length: 14 }, (_, i) => box([-0.555, 0.32 + i * 0.023, 0.06], [0.05, 0.004, 0.5], 'light', 0.001)),
        ...each(k => [box([-0.555, 0.47, 0.06 + k * 0.275], [0.06, 0.36, 0.05], 'plastic', 0.015)]),
      ]),
      d('Вентилятор', 'Вентиляторы', [
        part(place(new THREE.TorusGeometry(0.155, 0.012, 8, 48), [-0.505, 0.47, 0.08], [0, Math.PI / 2, 0]), 'dark'),
        ...[0, 1, 2, 3].map(i => box([-0.5, 0.47, 0.08], [0.012, 0.28, 0.05], 'light', 0.004, [(i * Math.PI) / 4, 0.35, 0])),
        rod([-0.49, 0.47, 0.08], [-0.43, 0.47, 0.08], 0.045, 'dark'),
      ]),
      d('Патрубки', 'Патрубки и шланги', [
        pipe([[-0.54, 0.62, -0.21], [-0.44, 0.67, -0.16], [-0.3, 0.68, 0.02], [-0.19, 0.65, 0.09]], 0.019, 'rubber'),
        pipe([[-0.54, 0.34, -0.21], [-0.44, 0.32, -0.2], [-0.32, 0.36, -0.12], [-0.27, 0.42, -0.1]], 0.019, 'rubber'),
        pipe([[-0.17, 0.65, 0.42], [-0.26, 0.56, 0.38], [-0.42, 0.4, 0.34], [-0.53, 0.38, 0.33]], 0.011, 'rubber'),
      ]),
      d('Расширительный бачок', 'Бачок и крышки', [box([-0.17, 0.72, 0.42], [0.17, 0.15, 0.13], 'light', 0.03), rod([-0.17, 0.79, 0.42], [-0.17, 0.82, 0.42], 0.028, 'dark')]),
      d('Термостат', 'Термостаты', [rod([-0.2, 0.62, 0.08], [-0.2, 0.62, 0.14], 0.036, 'metal'), rod([-0.2, 0.62, 0.1], [-0.26, 0.6, 0.12], 0.02, 'metal')]),
    ],
    fuel: [
      d('Карбюратор', 'Карбюратор', [box([0.05, 0.735, -0.17], [0.13, 0.1, 0.1], 'metal', 0.015), box([-0.01, 0.75, -0.21], [0.05, 0.05, 0.05], 'light', 0.01)]),
      d('Впускной коллектор', 'Коллекторы и прокладки', [rod([0.05, 0.62, -0.17], [0.05, 0.69, -0.17], 0.035, 'light', 0.05), ...[0, 1, 2, 3].map(i => pipe([[-0.08, 0.66, -0.37 + i * 0.115], [0, 0.65, -0.28 + i * 0.07], [0.05, 0.64, -0.17]], 0.02, 'light'))]),
      d('Топливный бак', 'Бак', [
        box([1.93, 0.32, 0], [0.4, 0.15, 0.96], 'dark', 0.05),
        rod([1.93, 0.395, 0.1], [1.93, 0.42, 0.1], 0.05, 'metal'),
        pipe([[2.1, 0.33, -0.42], [2.3, 0.46, -0.62], [2.5, 0.66, -0.68], [2.62, 0.72, -0.74]], 0.026, 'dark'),
      ]),
      d('Бензонасос', 'Бензонасосы', [rod([-0.04, 0.58, 0.02], [0.02, 0.6, 0.02], 0.035, 'light')]),
      d('Топливные трубки', 'Шланги и трубки', [pipe([[1.74, 0.29, -0.3], [1.4, 0.28, -0.33], [0.6, 0.28, -0.33], [0.36, 0.34, -0.36], [0.2, 0.62, -0.38], [0.09, 0.72, -0.24]], 0.008, 'dark')]),
    ],
    exhaust: [
      d('Коллектор и приёмная труба', 'Приёмные трубы и пауки', [
        ...[0, 1, 2, 3].map(i => pipe([[-0.08, 0.61, -0.37 + i * 0.115], [0.03, 0.57, -0.34 + i * 0.1], [0.08, 0.45, -0.2 + i * 0.01]], 0.018, 'dark')),
        pipe([[0.08, 0.47, -0.19], [0.13, 0.33, -0.14], [0.32, 0.275, -0.04], [0.7, 0.27, 0], [1.0, 0.27, 0]], 0.024, 'metal'),
      ]),
      d('Резонатор', 'Резонаторы', [
        rod([0.98, 0.275, 0], [1.42, 0.275, 0], 0.05, 'light', 0.05, 32),
        pipe([[1.4, 0.27, 0], [1.62, 0.25, 0.04], [2.1, 0.24, 0.14], [2.35, 0.4, 0.22]], 0.022, 'metal'),
      ]),
      d('Глушитель', 'Глушители', [
        pipe([[2.35, 0.4, 0.22], [2.6, 0.42, 0.24], [2.68, 0.41, 0.25]], 0.022, 'metal'),
        part(place(new THREE.CylinderGeometry(0.1, 0.1, 0.42, 36).scale(1, 1, 0.75), [2.88, 0.41, 0.27], [0, 0, Math.PI / 2]), 'light'),
        pipe([[3.07, 0.37, 0.29], [3.11, 0.33, 0.29], [3.17, 0.3, 0.29]], 0.02, 'metal'),
      ]),
      d('Подвесы', 'Крепление и прокладки', [box([1.43, 0.33, 0], [0.03, 0.05, 0.05], 'rubber', 0.01), box([2.72, 0.52, 0.27], [0.03, 0.05, 0.05], 'rubber', 0.01), box([3.04, 0.52, 0.27], [0.03, 0.05, 0.05], 'rubber', 0.01)]),
    ],
    suspension: [
      d('Амортизаторы и стойки', 'Амортизаторы и стойки', each(k => [
        rod([0, 0.3, k * 0.6], [0.02, 0.62, k * 0.575], 0.028, 'dark'),
        rod([0.02, 0.6, k * 0.575], [0.035, 0.85, k * 0.555], 0.012, 'dark'),
        rod([0.015, 0.53, k * 0.58], [0.016, 0.54, k * 0.58], 0.082, 'metal'),
        rod([2.48, 0.27, k * 0.56], [2.51, 0.56, k * 0.54], 0.025, 'dark'),
        rod([2.51, 0.54, k * 0.54], [2.53, 0.84, k * 0.52], 0.011, 'dark'),
        rod([2.505, 0.49, k * 0.54], [2.506, 0.5, k * 0.54], 0.068, 'metal'),
      ])),
      d('Пружины', 'Пружины', each(k => [spring([0.015, 0.54, k * 0.58], [0.035, 0.82, k * 0.557], 0.072, 5, 0.01), spring([2.505, 0.5, k * 0.54], [2.53, 0.82, k * 0.52], 0.06, 7, 0.009)])),
      d('Отбойники и пыльники', 'Отбойники и пыльники', each(k => [...bellows([0.033, 0.81, k * 0.556], [0.024, 0.66, k * 0.57], 0.03, 0.026, 5), ...bellows([2.528, 0.8, k * 0.522], [2.516, 0.63, k * 0.535], 0.026, 0.023, 5)])),
      d('Опоры стоек', 'Опоры стоек и подшипники опор', each(k => [rod([0.035, 0.825, k * 0.557], [0.037, 0.86, k * 0.554], 0.085, 'rubber', 0.07), rod([2.53, 0.82, k * 0.52], [2.531, 0.85, k * 0.52], 0.05, 'rubber')])),
      d('Рычаги и стабилизатор', 'Рычаги, растяжки, стабилизатор', [
        ...each(k => [box([-0.01, 0.2, k * 0.48], [0.05, 0.03, 0.3], 'metal', 0.01), rod([-0.02, 0.2, k * 0.5], [-0.32, 0.23, k * 0.36], 0.013, 'metal')]),
        pipe([[0.06, 0.21, -0.46], [-0.1, 0.24, -0.42], [-0.32, 0.25, -0.34], [-0.34, 0.25, 0], [-0.32, 0.25, 0.34], [-0.1, 0.24, 0.42], [0.06, 0.21, 0.46]], 0.011, 'dark'),
      ]),
      d('Задняя балка', undefined, [...each(k => [rod([2.02, 0.33, k * 0.53], [2.46, 0.29, k * 0.56], 0.028, 'metal')]), box([2.22, 0.31, 0], [0.07, 0.05, 1.08], 'metal', 0.015)]),
      d('Шаровые опоры', 'Шаровые опоры', each(k => [ball([0, 0.215, k * 0.62], 0.026, 'rubber'), rod([0, 0.22, k * 0.62], [0, 0.27, k * 0.62], 0.01, 'light')])),
      d('Сайлентблоки', 'Сайлентблоки и втулки', each(k => [rod([2.02, 0.33, k * 0.49], [2.02, 0.33, k * 0.57], 0.036, 'rubber'), rod([-0.035, 0.2, k * 0.33], [0.015, 0.2, k * 0.33], 0.024, 'rubber'), rod([-0.34, 0.23, k * 0.36], [-0.3, 0.23, k * 0.36], 0.026, 'rubber')])),
      d('Ступицы', 'Ступицы и подшипники', wheels((x, k) => [rod([x, 0.29, k * 0.595], [x, 0.29, k * 0.625], 0.05, 'metal'), rod([x, 0.29, k * 0.66], [x, 0.29, k * 0.69], 0.034, 'light')])),
    ],
    brakes: [
      d('Диски и барабаны', 'Диски и барабаны', each(k => [
        rod([0, 0.29, k * 0.628], [0, 0.29, k * 0.64], 0.12, 'light', 0.12, 48),
        rod([0, 0.29, k * 0.636], [0, 0.29, k * 0.67], 0.062, 'metal', 0.062, 32),
        rod([2.46, 0.29, k * 0.6], [2.46, 0.29, k * 0.655], 0.115, 'light', 0.11, 48),
        ...Array.from({ length: 10 }, (_, i) => box([2.46 + Math.cos((i / 5) * Math.PI) * 0.112, 0.29 + Math.sin((i / 5) * Math.PI) * 0.112, k * 0.628], [0.012, 0.006, 0.045], 'light', 0.002, [0, 0, (i / 5) * Math.PI])),
      ])),
      d('Суппорты', 'Суппорты', each(k => [box([0.105, 0.32, k * 0.634], [0.075, 0.14, 0.085], 'dark', 0.02), rod([0.1, 0.32, k * 0.56], [0.1, 0.32, k * 0.6], 0.032, 'dark')])),
      d('Колодки', 'Колодки', each(k => [box([0.075, 0.315, k * 0.621], [0.04, 0.1, 0.012], 'red', 0.003), box([0.075, 0.315, k * 0.647], [0.04, 0.1, 0.012], 'red', 0.003)])),
      d('Вакуумный усилитель', 'Вакуумный усилитель', [rod([0.32, 0.72, 0.34], [0.375, 0.73, 0.34], 0.105, 'dark', 0.12, 40), rod([0.375, 0.73, 0.34], [0.43, 0.74, 0.34], 0.12, 'dark', 0.1, 40)]),
      d('Главный цилиндр', 'Тормозные цилиндры', [rod([0.18, 0.7, 0.34], [0.33, 0.72, 0.34], 0.024, 'light')]),
      d('Тормозной бачок', 'Бачок и датчики', [box([0.22, 0.765, 0.34], [0.12, 0.065, 0.07], 'light', 0.015), rod([0.22, 0.795, 0.34], [0.22, 0.82, 0.34], 0.022, 'dark')]),
      d('Тормозные трубки', 'Шланги и трубки', each(k => [
        pipe([[0.2, 0.7, 0.33], [0.25, 0.5, k * 0.3], [0.2, 0.42, k * 0.5], [0.1, 0.36, k * 0.58]], 0.005, 'rubber'),
        pipe([[0.24, 0.7, 0.33], [0.36, 0.3, k * 0.12], [1.2, 0.28, k * 0.16], [2.05, 0.27, k * 0.42], [2.4, 0.33, k * 0.56]], 0.004, 'light'),
      ])),
      d('Ручной тормоз', 'Ручник', [
        rod([1.38, 0.38, 0], [1.14, 0.47, 0], 0.013, 'plastic'),
        rod([1.38, 0.38, 0], [1.38, 0.26, 0], 0.02, 'metal'),
        ...each(k => [pipe([[1.35, 0.25, k * 0.03], [1.7, 0.27, k * 0.2], [2.05, 0.24, k * 0.44], [2.42, 0.28, k * 0.58]], 0.006, 'dark')]),
      ]),
    ],
    electric: [
      d('Аккумулятор', undefined, [box([-0.42, 0.62, 0.45], [0.17, 0.17, 0.24], 'plastic', 0.012), box([-0.42, 0.7, 0.45], [0.174, 0.02, 0.244], 'dark', 0.006), ...each(k => [rod([-0.42, 0.705, 0.45 + k * 0.08], [-0.42, 0.735, 0.45 + k * 0.08], 0.011, 'light')])]),
      d('Генератор', 'Генератор', [rod([-0.35, 0.56, -0.46], [-0.35, 0.56, -0.31], 0.065, 'light', 0.065, 32), rod([-0.35, 0.56, -0.5], [-0.35, 0.56, -0.47], 0.04, 'dark')]),
      d('Стартер', 'Стартер', [rod([-0.31, 0.5, 0.02], [-0.31, 0.5, 0.2], 0.042, 'metal'), rod([-0.31, 0.545, 0.05], [-0.31, 0.545, 0.16], 0.022, 'dark')]),
      d('Трамблёр', 'Зажигание', [rod([-0.16, 0.68, 0.06], [-0.16, 0.68, 0.14], 0.042, 'dark', 0.034)]),
      d('Монтажный блок', 'Реле и предохранители', [box([0.3, 0.8, -0.42], [0.16, 0.07, 0.2], 'plastic', 0.015), ...[0, 1, 2].map(i => box([0.3, 0.845, -0.48 + i * 0.05], [0.05, 0.04, 0.035], 'light', 0.004))]),
      d('Проводка', 'Проводка и разъёмы', [pipe([[-0.42, 0.73, 0.37], [-0.36, 0.68, 0.28], [-0.31, 0.56, 0.17]], 0.007, 'red'), pipe([[-0.42, 0.73, 0.53], [-0.1, 0.8, 0.6], [0.3, 0.84, 0.3], [0.32, 0.82, -0.3]], 0.007, 'rubber')]),
    ],
    heater: [
      d('Корпус и радиатор печки', 'Радиатор печки', [box([0.53, 0.7, 0], [0.22, 0.26, 0.34], 'plastic', 0.04), box([0.57, 0.52, 0], [0.13, 0.12, 0.22], 'plastic', 0.02)]),
      d('Мотор печки', 'Мотор печки', [rod([0.4, 0.8, -0.02], [0.4, 0.8, 0.14], 0.09, 'metal', 0.09, 32)]),
      d('Воздуховоды', 'Управление печкой', each(k => [pipe([[0.55, 0.8, k * 0.14], [0.62, 0.84, k * 0.35], [0.68, 0.84, k * 0.6]], 0.034, 'plastic')])),
      d('Шланги печки', 'Патрубки', each(k => [pipe([[0.42, 0.6, k * 0.05], [0.28, 0.6, k * 0.05], [0.1, 0.62, 0.05 + k * 0.03]], 0.01, 'rubber')])),
    ],
    steering: [
      d('Рулевая рейка', 'Рулевая рейка', [rod([0.16, 0.36, -0.3], [0.16, 0.36, 0.3], 0.026, 'metal'), rod([0.15, 0.35, 0.2], [0.17, 0.41, 0.27], 0.034, 'metal')]),
      d('Тяги и наконечники', 'Наконечники и тяги', each(k => [rod([0.16, 0.36, k * 0.06], [0.08, 0.34, k * 0.59], 0.011, 'light'), ball([0.08, 0.34, k * 0.59], 0.021, 'dark')])),
      d('Пыльник рейки', 'Пыльники', bellows([0.16, 0.36, -0.14], [0.16, 0.36, 0.14], 0.038, 0.037, 9)),
      d('Колонка', 'Руль и колонка', [rod([0.16, 0.38, 0.24], [0.42, 0.55, 0.34], 0.013, 'light'), rod([0.42, 0.55, 0.34], [0.9, 0.86, 0.35], 0.022, 'metal'), box([0.82, 0.81, 0.35], [0.16, 0.09, 0.09], 'plastic', 0.025, [0, 0, 0.57])]),
      d('Руль', 'Руль', [of('steeringWheel', 'plastic', true)], { group: 'Салон' }),
    ],
    salon: [
      d('Передние сиденья', 'Сиденья и ремни', [of('frontSeats', 'cloth')]),
      d('Заднее сиденье', 'Сиденья и ремни', [of('backSeat', 'cloth')]),
      d('Панель приборов', 'Обивка и панели', [of('dash', 'plastic'), gauges]),
      d('Обивка салона', 'Обивка и панели', [of('trim', 'dark', true)], { bodyOnly: true }),
      d('Обивка дверей', 'Обивка и панели', onDoors(of('doorCards', 'cloth', true)), { bodyOnly: true }),
      d('Пол', 'Коврики и шумоизоляция', [box([1.55, 0.335, 0], [2.2, 0.012, 1.36], 'dark', 0.004)], { bodyOnly: true }),
    ],
    panels: [
      d('Капот', 'Кузовные детали', on('hood', [of('hood', 'paint')])),
      d('Передние крылья', 'Кузовные детали', [of('fenders', 'paint')]),
      d('Двери', 'Кузовные детали', [...onDoors(of('doors', 'paint')), of('doorFrames', 'dark', true)]),
      d('Крыша', 'Кузовные детали', [of('roof', 'paint')]),
      d('Боковины', 'Кузовные детали', [of('sides', 'paint')]),
      d('Дверь багажника', 'Кузовные детали', on('hatch', [of('hatch', 'paint')])),
      d('Задняя панель', 'Кузовные детали', [of('rearPanel', 'paint')]),
      d('Облицовка передка', 'Решётки и облицовка', [of('mask', 'paint'), of('grille', 'paint')]),
      d('Щиток передка', 'Кузовные детали', [of('cowl', 'plastic', true), box([0.47, 0.57, 0], [0.01, 0.66, 1.36], 'dark', 0.004), box([0.4, 0.915, 0], [0.2, 0.02, 1.2], 'dark', 0.008)], { bodyOnly: true }),
      d('Подкрылки', 'Кузовные детали', [of('arches', 'rubber', true)]),
      d('Днище', 'Кузовные детали', [of('bottom', 'rubber', true)], { bodyOnly: true }),
      d('Пороги', 'Кузовные детали', [of('sills', 'paint', true)]),
      d('Накладки стоек', 'Решётки и облицовка', [of('pillars', 'plastic', true)]),
      d('Брызговики', undefined, each(k => [box([2.8, 0.235, k * 0.69], [0.012, 0.24, 0.2], 'rubber', 0.004)])),
    ],
    glass: [
      d('Лобовое стекло', 'Стёкла и стеклоподъёмники', [of('windscreen', 'glass', true)]),
      d('Боковые стёкла', 'Стёкла и стеклоподъёмники', [of('sideGlass', 'glass', true), ...onDoors(of('doorGlass', 'glass', true))]),
      d('Стекло багажника', 'Стёкла и стеклоподъёмники', on('hatch', [of('rearGlass', 'glass', true)])),
    ],
    bumpers: [
      d('Передний бампер', 'Бамперы', [of('frontBumper', 'plastic'), ...plate([noseX - 0.004, 0.52, 0], -1)]),
      d('Задний бампер', 'Бамперы', [of('rearBumper', 'plastic'), ...plate([tailX + 0.004, 0.65, 0], 1)]),
    ],
    molding: [d('Уплотнители стёкол', 'Уплотнители и молдинги', [of('seals', 'rubber', true), ...onDoors(of('doorSeals', 'rubber', true)), ...on('hatch', [of('hatchSeal', 'rubber', true)])]), d('Водостоки крыши', 'Уплотнители и молдинги', [of('gutters', 'rubber', true)])],
    headlight: [
      d('Фары', 'Фары', [of('headlights', 'lens', true, 'beam'), of('reflectors', 'chrome', true, 'beam'), of('lampBoxes', 'light', true)]),
      d('Передние поворотники', 'Фонари и повторители', [of('signals', 'amber', true, 'hazard'), of('signalBoxes', 'light', true)]),
      d('Боковые повторители', 'Фонари и повторители', [of('markers', 'amber', true, 'hazard'), of('markerRims', 'rubber', true)]),
    ],
    taillight: [d('Задние фонари', 'Фонари и повторители', [of('tailAmber', 'amber', true, 'hazard'), of('tailRed', 'red', true, 'position'), of('tailWhite', 'light', true)])],
    mirror: [d('Боковые зеркала', 'Зеркала', onDoors(of('mirrors', 'plastic', true), of('mirrorGlass', 'chrome', true)))],
    locks: [
      d('Дверные ручки', 'Замки и ручки', onDoors(of('handles', 'dark', true))),
      d('Замок багажника', 'Замки и ручки', on('hatch', [rod([lockX - 0.02, 0.81, 0], [lockX + 0.006, 0.81, 0], 0.014, 'light')])),
    ],
    wipers: [
      d('Передние дворники', 'Стеклоочиститель', [of('wipers', 'rubber', true)]),
      d('Задний дворник', 'Стеклоочиститель', on('hatch', wiper(onHatch(0.98, 0), onHatch(0.86, 0.14), onHatch(0.82, 0.26)))),
    ],
    wheels: [
      d('Шины', undefined, wheel('tyre', 'rubber')),
      d('Диски', undefined, [...wheel('rim', 'light'), ...wheel('cap', 'dark')]),
    ],
  };
}
