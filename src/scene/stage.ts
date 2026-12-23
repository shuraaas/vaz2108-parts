import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { covers, layerOf, parsePick, type LayerId, type NodeId, type PickKey } from '../scheme';
import type { Detail, HingeId, LampId, Shape, Tone } from './car';

export type View = { off: LayerId[]; xray: boolean; solo: boolean; hot: PickKey | null; picked: PickKey | null; lamps: LampId[]; open: OpenId[] };
export type OpenId = 'doors' | 'hood' | 'hatch';
export type Events = {
  onHover: (key: PickKey | null) => void;
  onPoint: (x: number, y: number) => void;
  onPick: (key: PickKey | null) => void;
  onFail: () => void;
};
export type Stage = { show: (v: View) => void; focus: (key: PickKey | null) => void; sit: () => void; zoom: (k: number) => void; dispose: () => void };

type Item = {
  key: PickKey;
  node: NodeId;
  index: number;
  layer: LayerId;
  shell: boolean;
  bodyOnly: boolean;
  group: THREE.Group;
  meshes: THREE.Mesh<THREE.BufferGeometry, THREE.MeshPhysicalMaterial>[];
  edges: THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial>[];
  leaves: { hinge: HingeId; group: THREE.Group }[];
  center: THREE.Vector3;
  radius: number;
  ghost: boolean;
};

const HOME = { target: new THREE.Vector3(1.2, 0.62, 0), dir: new THREE.Vector3(-0.92, 0.42, 1).normalize() };
const DASH = { target: new THREE.Vector3(0.6, 0.905, 0.37), dir: new THREE.Vector3(0.9, 0.2, 0.02).normalize() };
const LIMITS = new THREE.Box3(new THREE.Vector3(-1, 0.1, -1), new THREE.Vector3(3.4, 1.4, 1));

const COLORS: Record<'dark' | 'light', Record<Tone | 'line' | 'accent', number>> = {
  dark: {
    metal: 0x8b8d91, dark: 0x2c2e31, light: 0xc4c6ca, glass: 0x1c2226, paint: 0x620616, red: 0xb01c18, cloth: 0x7a5a41, lens: 0xe8eef2, amber: 0xe0620f, ruby: 0x5a0d10,
    rubber: 0x2a2a2c, plastic: 0x424244, plate: 0xffffff, gauge: 0xffffff, gap: 0x040405, chrome: 0xf2f4f6, line: 0x08090a, accent: 0xff8410,
  },
  light: {
    metal: 0x909398, dark: 0x2c2e31, light: 0xd0d2d6, glass: 0x2a3238, paint: 0x680618, red: 0xb8201b, cloth: 0x8a6649, lens: 0xf2f6f8, amber: 0xe8690f, ruby: 0x64100f,
    rubber: 0x2c2c2e, plastic: 0x464648, plate: 0xffffff, gauge: 0xffffff, gap: 0x040405, chrome: 0xf6f8fa, line: 0x1a1b1d, accent: 0xff7e08,
  },
};
type Look = { rough: number; metal?: number; coat?: number; env?: number };
const LOOK: Record<Tone, Look> = {
  paint: { rough: 0.5, coat: 1 }, glass: { rough: 0.02, env: 2.4 }, lens: { rough: 0.02, env: 2.2 }, chrome: { rough: 0.08, metal: 1 }, light: { rough: 0.32, metal: 0.55 }, metal: { rough: 0.45, metal: 0.5 },
  dark: { rough: 0.6 }, rubber: { rough: 0.85 }, plastic: { rough: 0.6, env: 1.1 }, cloth: { rough: 1, env: 0.5 }, red: { rough: 0.25, coat: 1 }, ruby: { rough: 0.25, coat: 1 }, amber: { rough: 0.25, coat: 1 },
  plate: { rough: 0.5 }, gauge: { rough: 1, env: 0.4 }, gap: { rough: 1, env: 0 },
};
const SEE: Partial<Record<Tone, number>> = { glass: 0.34, lens: 0.22 };
const PRINT: Partial<Record<Tone, () => THREE.Texture>> = { plate: plateMap, gauge: gaugeMap };
const GLOW: Partial<Record<Tone, [number, number]>> = { amber: [0xff7a08, 1.1], red: [0xff1004, 0.7], lens: [0xfff0d0, 1.6], chrome: [0xfff0d0, 1.8], gauge: [0xffffff, 1.6] };
type Halo = { lamp: LampId; node: NodeId; index: number; at: [number, number, number]; out: [number, number, number]; size: number; color: number; power: number };
const HALOS: Halo[] = [-1, 1].flatMap(k => [
  { lamp: 'beam', node: 'headlight', index: 0, at: [-0.66, 0.71, k * 0.47], out: [-1, 0, 0], size: 0.85, color: 0xfff1d6, power: 1 },
  { lamp: 'position', node: 'headlight', index: 0, at: [-0.66, 0.71, k * 0.47], out: [-1, 0, 0], size: 0.3, color: 0xfff1d6, power: 0.55 },
  { lamp: 'hazard', node: 'headlight', index: 1, at: [-0.63, 0.705, k * 0.67], out: [-0.8, 0, k * 0.6], size: 0.5, color: 0xff8a1a, power: 0.8 },
  { lamp: 'hazard', node: 'headlight', index: 2, at: [0.3, 0.7, k * 0.83], out: [0, 0, k], size: 0.26, color: 0xff8a1a, power: 0.7 },
  { lamp: 'hazard', node: 'taillight', index: 0, at: [3.09, 0.648, k * 0.7], out: [0.75, 0, k * 0.66], size: 0.5, color: 0xff8a1a, power: 0.8 },
  { lamp: 'position', node: 'taillight', index: 0, at: [3.12, 0.648, k * 0.52], out: [1, 0, 0], size: 0.62, color: 0xff2412, power: 0.65 },
]);
const BLINK = 340;
const HINGES: Record<HingeId, { by: OpenId; at: THREE.Vector3; axis: THREE.Vector3; angle: number }> = {
  hood: { by: 'hood', at: new THREE.Vector3(0.355, 0.95, 0), axis: new THREE.Vector3(0, 0, 1), angle: -0.85 },
  hatch: { by: 'hatch', at: new THREE.Vector3(2.405, 1.3, 0), axis: new THREE.Vector3(0, 0, 1), angle: 1.25 },
  left: { by: 'doors', at: new THREE.Vector3(0.487, 0, 0.8), axis: new THREE.Vector3(0, 1, 0), angle: -1.1 },
  right: { by: 'doors', at: new THREE.Vector3(0.487, 0, -0.8), axis: new THREE.Vector3(0, 1, 0), angle: 1.1 },
};

const plain = (g: THREE.BufferGeometry, uv: boolean) => {
  const flat = g.index ? g.toNonIndexed() : g.clone();
  for (const name of Object.keys(flat.attributes)) if (name !== 'position' && name !== 'normal' && !(uv && name === 'uv')) flat.deleteAttribute(name);
  return flat;
};

const merge = (list: THREE.BufferGeometry[]) => {
  const g = mergeGeometries(list);
  for (const x of list) x.dispose();
  return g;
};

function sphereOf(group: THREE.Group) {
  const box = new THREE.Box3(), half = new THREE.Box3(), v = new THREE.Vector3();
  let paired = true;
  group.traverse(o => {
    if (!(o instanceof THREE.Mesh)) return;
    const p = o.geometry.getAttribute('position');
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      box.expandByPoint(v);
      if (v.z > 0) half.expandByPoint(v);
      if (Math.abs(v.z) < 0.12) paired = false;
    }
  });
  return (paired && !half.isEmpty() ? half : box).getBoundingSphere(new THREE.Sphere());
}

function makeItem(node: NodeId, index: number, detail: Detail, env: THREE.Texture): Item {
  const group = new THREE.Group();
  const key: PickKey = `${node}:${index}`;
  const lamps = new Map(detail.shapes.map(s => [s.tone, s.lamp]));
  const meshes: Item['meshes'] = [], edges: Item['edges'] = [], leaves: Item['leaves'] = [];
  const build = (shapes: Shape[], into: THREE.Group) => {
    const tones = new Map<Tone, THREE.BufferGeometry[]>();
    const lines: THREE.BufferGeometry[] = [];
    for (const s of shapes) {
      if (!s.smooth) {
        const e = new THREE.EdgesGeometry(s.geometry, 38);
        if (e.getAttribute('position').count) lines.push(e);
      }
      tones.set(s.tone, [...(tones.get(s.tone) ?? []), plain(s.geometry, !!PRINT[s.tone])]);
    }
    for (const [tone, list] of tones) {
      const look = LOOK[tone], map = PRINT[tone]?.() ?? null;
      const material = new THREE.MeshPhysicalMaterial({
        side: THREE.DoubleSide,
        metalness: look.metal ?? 0,
        roughness: look.rough,
        clearcoat: look.coat ?? 0,
        clearcoatRoughness: 0.04,
        specularIntensity: tone === 'paint' ? 0.25 : tone === 'gauge' ? 0 : 1,
        envMap: env,
        envMapIntensity: look.env ?? 1,
        map,
        emissiveMap: tone === 'gauge' ? map : null,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      });
      const mesh = new THREE.Mesh(merge(list), material);
      mesh.userData = { key, tone, lamp: lamps.get(tone) };
      into.add(mesh);
      meshes.push(mesh);
    }
    if (!lines.length) return;
    const edge = new THREE.LineSegments(merge(lines), new THREE.LineBasicMaterial({ transparent: true }));
    into.add(edge);
    edges.push(edge);
  };
  build(detail.shapes.filter(s => !s.hinge), group);
  for (const hinge of new Set(detail.shapes.flatMap(s => s.hinge ?? []))) {
    const leaf = new THREE.Group();
    leaf.matrixAutoUpdate = false;
    build(detail.shapes.filter(s => s.hinge === hinge), leaf);
    group.add(leaf);
    leaves.push({ hinge, group: leaf });
  }
  const layer = layerOf(node), ball = sphereOf(group);
  return { key, node, index, layer: layer.id, shell: !!layer.shell, bodyOnly: !!detail.bodyOnly, group, meshes, edges, leaves, center: ball.center, radius: ball.radius, ghost: false };
}

export function createStage(host: HTMLElement, car: Record<NodeId, Detail[]>, events: () => Events): Stage {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  const canvas = renderer.domElement;
  canvas.style.cssText = 'display:block;width:100%;height:100%';
  host.append(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const sky = studio();
  const env = pmrem.fromEquirectangular(sky);
  sky.dispose();
  pmrem.dispose();
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const sun = new THREE.DirectionalLight(0xfff4e6, 2.2);
  sun.position.set(-1.6, 5.2, 3.6);
  sun.target.position.set(1.2, 0.3, 0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -2.8, right: 2.8, top: 2.2, bottom: -2.2, near: 1, far: 12 });
  sun.shadow.normalBias = 0.012;
  sun.shadow.bias = -0.0004;
  sun.shadow.radius = 7;
  const fill = new THREE.DirectionalLight(0xe4ecff, 0.9);
  fill.position.set(3.5, 2.2, -4);
  const flanks = [-1, 1].map(k => {
    const l = new THREE.DirectionalLight(0xffffff, 0.75);
    l.position.set(-1, 1.1, k * 5);
    return l;
  });
  scene.add(sun, sun.target, fill, ...flanks);

  let armed = false;
  const onWheel = (e: WheelEvent) => {
    if (armed) moving = false;
    else e.stopImmediatePropagation();
  };
  canvas.addEventListener('wheel', onWheel, { passive: true });

  const camera = new THREE.PerspectiveCamera(28, 1, 0.05, 60);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.12;
  controls.zoomToCursor = true;
  controls.zoomSpeed = 1.6;
  controls.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.PAN, RIGHT: THREE.MOUSE.PAN };
  controls.maxPolarAngle = Math.PI * 0.53;
  controls.minPolarAngle = 0.05;

  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 2.9), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: blob() }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(1.21, 0.002, 0);
  scene.add(shadow);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: 0.35 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const items = (Object.keys(car) as NodeId[]).flatMap(node => car[node].map((detail, i) => makeItem(node, i, detail, env.texture)));
  for (const it of items) scene.add(it.group);

  const flare = haloMap();
  const halos = HALOS.map(h => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: flare, color: h.color, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }));
    sprite.position.set(...h.at);
    sprite.scale.setScalar(h.size);
    sprite.renderOrder = 5;
    sprite.visible = false;
    scene.add(sprite);
    return { ...h, sprite, item: items.find(it => it.node === h.node && it.index === h.index)!, normal: new THREE.Vector3(...h.out).normalize(), on: false };
  });
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 3.6), new THREE.MeshBasicMaterial({ map: poolMap(), transparent: true, depthWrite: false, toneMapped: false }));
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(-2.85, 0.004, 0);
  pool.visible = false;
  scene.add(pool);
  const cabin = new THREE.PointLight(0xa8ffc8, 0, 1.1, 2);
  cabin.position.set(0.7, 0.96, 0.37);
  scene.add(cabin);

  let view: View = { off: [], xray: false, solo: false, hot: null, picked: null, lamps: [], open: [] };
  let flash = false, blinker = 0;
  let base = 6, raf = 0, moving = false, last = 0;
  const goal = { target: HOME.target.clone(), pos: new THREE.Vector3() };

  const glow = () => {
    const lit = (id: LampId) => view.lamps.includes(id) && (id !== 'hazard' || flash);
    for (const it of items) for (const m of it.meshes) {
      const { lamp, tone, tint, rest } = m.userData as { lamp?: LampId; tone: Tone; tint: boolean; rest: number };
      if (!lamp || tint) continue;
      const weak = lamp === 'beam' && !lit('beam') && lit('position');
      const on = lit(lamp) || weak, [color, power] = GLOW[tone]!;
      m.material.emissive.setHex(on ? color : 0);
      m.material.emissiveIntensity = weak ? 0.45 : power;
      m.material.opacity = on && rest < 1 ? (weak ? Math.max(rest, 0.3) : 0.7) : rest;
    }
    for (const h of halos) h.on = lit(h.lamp) && h.item.group.visible;
    pool.visible = lit('beam') && !view.solo && halos[0].on;
    cabin.intensity = lit('dash') && items.some(it => it.group.visible && it.meshes.some(m => m.userData.lamp === 'dash')) ? 0.12 : 0;
    invalidate();
  };
  const blink = () => {
    const want = view.lamps.includes('hazard');
    if (want === !!blinker) return;
    clearInterval(blinker);
    blinker = 0;
    flash = want;
    if (!want) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    blinker = window.setInterval(() => {
      if (calm) return;
      flash = !flash;
      glow();
    }, BLINK);
  };

  const paint = () => {
    const dark = document.documentElement.classList.contains('dark');
    const c = COLORS[dark ? 'dark' : 'light'];
    const inner = view.picked !== null && !layerOf(parsePick(view.picked).node).shell;
    const clear = view.xray || inner;
    shadow.material.opacity = view.solo ? 0 : dark ? 1 : 0.6;
    ground.visible = !view.solo;
    ground.material.opacity = clear ? 0.15 : dark ? 0.4 : 0.2;
    for (const it of items) {
      const chosen = covers(view.picked, it.node, it.index);
      const on = !view.off.includes(it.layer);
      const covered = !clear && !view.off.includes('body');
      it.group.visible = view.solo ? chosen : chosen || (on && (!it.bodyOnly || covered));
      it.ghost = it.shell && clear && !chosen;
      const lit = !view.solo && (chosen || (!it.ghost && covers(view.hot, it.node, it.index)));
      const faded = !it.ghost && !lit && inner && !view.solo;
      for (const m of it.meshes) {
        const tone = m.userData.tone as Tone;
        const see = SEE[tone] ?? 1;
        const o = it.ghost ? (it.layer === 'wheels' ? 0.09 : see < 1 ? 0.03 : 0.07) : faded ? 0.16 * see : lit ? Math.max(see, 0.75) : see;
        const tint = lit && tone !== 'gap' && !PRINT[tone];
        Object.assign(m.userData, { tint, rest: o });
        m.material.color.setHex(tint ? c.accent : c[tone]);
        m.material.emissive.setHex(tint ? c.accent : 0);
        if (m.material.transparent !== o < 1) {
          m.material.transparent = o < 1;
          m.material.needsUpdate = true;
        }
        m.castShadow = o === 1;
        m.receiveShadow = o === 1;
        m.material.emissiveIntensity = 0.12;
        m.material.opacity = o;
        m.material.depthWrite = o === 1;
        m.renderOrder = it.ghost ? 3 : o < 1 ? 2 : 1;
      }
      for (const e of it.edges) {
        e.material.color.setHex(it.ghost && dark ? 0xd5d7da : c.line);
        e.material.opacity = it.ghost ? (it.node === 'panels' ? 0.3 : 0.12) : faded ? 0.1 : it.shell || !clear ? 0 : 0.22;
        e.visible = e.material.opacity > 0;
        e.renderOrder = it.ghost ? 4 : 2;
      }
    }
    pool.material.opacity = dark ? 0.5 : 0.75;
    pool.material.color.setHex(dark ? 0xfff0d2 : 0xffe49a);
    renderer.shadowMap.needsUpdate = true;
    glow();
  };

  const swing: Record<OpenId, number> = { doors: 0, hood: 0, hatch: 0 };
  let swinging = false, swung = 0;
  const turn = (hinge: HingeId) => {
    const { by, at, axis, angle } = HINGES[hinge], t = swing[by];
    return new THREE.Matrix4().makeTranslation(at).multiply(new THREE.Matrix4().makeRotationAxis(axis, angle * t * t * (3 - 2 * t))).multiply(new THREE.Matrix4().makeTranslation(at.clone().negate()));
  };
  const move = () => {
    const now = performance.now(), step = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : Math.min(now - swung, 250) / 700;
    swung = now;
    swinging = false;
    for (const id of Object.keys(swing) as OpenId[]) {
      const to = view.open.includes(id) ? 1 : 0;
      swing[id] += THREE.MathUtils.clamp(to - swing[id], -step, step);
      if (swing[id] !== to) swinging = true;
    }
    for (const it of items) for (const leaf of it.leaves) {
      leaf.group.matrix.copy(turn(leaf.hinge));
      leaf.group.matrixWorldNeedsUpdate = true;
    }
    renderer.shadowMap.needsUpdate = true;
  };

  const shift = new THREE.Vector3(), toEye = new THREE.Vector3();
  const tick = () => {
    raf = 0;
    let more = false;
    if (moving) {
      const now = performance.now(), k = 1 - Math.exp(-0.0105 * Math.min(now - last, 250));
      last = now;
      controls.target.lerp(goal.target, k);
      camera.position.lerp(goal.pos, k);
      moving = camera.position.distanceTo(goal.pos) > 0.004;
      more = moving;
    }
    if (swinging) {
      move();
      if (swinging) more = true;
    }
    if (controls.update()) more = true;
    LIMITS.clampPoint(controls.target, shift).sub(controls.target);
    if (shift.lengthSq() > 1e-9) {
      controls.target.add(shift);
      camera.position.add(shift);
    }
    camera.position.y = Math.max(camera.position.y, 0.06);
    for (const h of halos) {
      const face = toEye.copy(camera.position).sub(h.sprite.position).normalize().dot(h.normal);
      h.sprite.material.opacity = h.power * THREE.MathUtils.smoothstep(face, 0.02, 0.55);
      h.sprite.visible = h.on && h.sprite.material.opacity > 0;
    }
    renderer.render(scene, camera);
    if (more) invalidate();
  };
  const invalidate = () => {
    if (!raf) raf = requestAnimationFrame(tick);
  };

  const fly = (target: THREE.Vector3, dir: THREE.Vector3, dist: number, instant = false) => {
    goal.target.copy(target);
    goal.pos.copy(target).addScaledVector(dir, dist);
    goal.pos.y = Math.max(goal.pos.y, 0.12);
    if (instant || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      moving = false;
      controls.target.copy(goal.target);
      camera.position.copy(goal.pos);
    } else {
      if (!moving) last = performance.now();
      moving = true;
    }
    invalidate();
  };
  const focus = (key: PickKey | null) => {
    if (!key) return fly(HOME.target, HOME.dir, base);
    const { node, detail } = parsePick(key);
    const list = items.filter(it => it.node === node && (detail === null || it.index === detail));
    const ball = new THREE.Sphere(list[0].center.clone(), list[0].radius);
    for (const it of list.slice(1)) ball.union(new THREE.Sphere(it.center, it.radius));
    const dx = THREE.MathUtils.clamp((ball.center.x - 1.2) / 1.3, -1, 1);
    const dir = new THREE.Vector3(dx * 0.95, ball.center.y < 0.35 ? 0.16 : 0.42, 0.85).normalize();
    fly(ball.center, dir, base * THREE.MathUtils.clamp(0.14 + ball.radius * 0.5, 0.2, 1));
  };
  const zoom = (k: number) => {
    const from = moving ? goal.pos : camera.position, at = (moving ? goal.target : controls.target).clone();
    const off = from.clone().sub(at);
    fly(at, off.clone().normalize(), THREE.MathUtils.clamp(off.length() * k, controls.minDistance, controls.maxDistance));
  };

  const ray = new THREE.Raycaster();
  const RING: [number, number][] = [[0, 0], [4, 0], [-4, 0], [0, 4], [0, -4]];
  const hit = (x: number, y: number): PickKey | null => {
    const r = canvas.getBoundingClientRect();
    const targets = items.filter(it => it.group.visible && !it.ghost).flatMap(it => it.meshes);
    for (const [dx, dy] of RING) {
      ray.setFromCamera(new THREE.Vector2(((x + dx - r.left) / r.width) * 2 - 1, 1 - ((y + dy - r.top) / r.height) * 2), camera);
      const found = ray.intersectObjects(targets, false)[0];
      if (found) return found.object.userData.key;
    }
    return null;
  };

  let down: { x: number; y: number } | null = null;
  let lastMove = 0;
  const onDown = (e: PointerEvent) => {
    armed = true;
    down = e.button === 0 ? { x: e.clientX, y: e.clientY } : null;
    moving = false;
    events().onHover(null);
  };
  const onMove = (e: PointerEvent) => {
    if (e.movementX || e.movementY) armed = true;
    if (e.buttons) return;
    events().onPoint(e.clientX, e.clientY);
    if (e.timeStamp - lastMove < 60) return;
    lastMove = e.timeStamp;
    const key = hit(e.clientX, e.clientY);
    canvas.style.cursor = key ? 'pointer' : 'grab';
    if (key !== view.hot) events().onHover(key);
  };
  const onUp = (e: PointerEvent) => {
    const still = down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6;
    down = null;
    if (still) events().onPick(hit(e.clientX, e.clientY));
  };
  const onDouble = (e: MouseEvent) => {
    const key = hit(e.clientX, e.clientY);
    if (!key) return;
    events().onPick(key);
    focus(key);
  };
  const onCancel = () => (down = null);
  const onLeave = () => {
    armed = false;
    events().onHover(null);
  };
  const onLost = (e: Event) => {
    e.preventDefault();
    events().onFail();
  };
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('dblclick', onDouble);
  canvas.addEventListener('pointercancel', onCancel);
  canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('webglcontextlost', onLost);
  controls.addEventListener('change', invalidate);

  let first = true;
  const resize = new ResizeObserver(() => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const old = base;
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    base = Math.max(2.05 / (half * camera.aspect), 1.12 / half) + 0.75;
    controls.minDistance = 0.35;
    controls.maxDistance = base * 1.4;
    if (first) fly(HOME.target, HOME.dir, base, true);
    else if (moving) goal.pos.sub(goal.target).multiplyScalar(base / old).add(goal.target);
    else if (old !== base) fly(controls.target.clone(), camera.position.clone().sub(controls.target).normalize(), (camera.position.distanceTo(controls.target) * base) / old, true);
    first = false;
    cancelAnimationFrame(raf);
    tick();
  });
  resize.observe(host);
  const theme = new MutationObserver(paint);
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

  return {
    show: v => {
      if (!swinging && v.open.join() !== view.open.join()) {
        swinging = true;
        swung = performance.now();
      }
      view = v;
      blink();
      paint();
    },
    focus,
    sit: () => fly(DASH.target, DASH.dir, 0.62),
    zoom,
    dispose: () => {
      cancelAnimationFrame(raf);
      clearInterval(blinker);
      flare.dispose();
      for (const h of halos) h.sprite.material.dispose();
      resize.disconnect();
      theme.disconnect();
      canvas.removeEventListener('webglcontextlost', onLost);
      controls.dispose();
      scene.traverse(o => {
        if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments) {
          o.geometry.dispose();
          (o.material as THREE.MeshPhysicalMaterial).map?.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
      env.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}

function blob() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const g = c.getContext('2d')!;
  g.scale(1, 0.5);
  const grad = g.createRadialGradient(128, 128, 30, 128, 128, 126);
  grad.addColorStop(0, 'rgba(0,0,0,.5)');
  grad.addColorStop(0.6, 'rgba(0,0,0,.28)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

function haloMap() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [at, a] of [[0, 0.95], [0.12, 0.7], [0.3, 0.26], [0.6, 0.07], [1, 0]]) grad.addColorStop(at, `rgba(255,255,255,${a})`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

function poolMap() {
  const w = 256, h = 200, c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d')!, img = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const far = 1 - (x + 0.5) / w, side = ((y + 0.5) / h - 0.5) * 3.6;
    let v = 0;
    for (const k of [-1, 1]) v += Math.exp(-(((side - k * (0.47 + far * 0.25)) / (0.2 + far * 0.75)) ** 2));
    const along = THREE.MathUtils.smoothstep(far, 0, 0.09) * (1 - THREE.MathUtils.smoothstep(far, 0.12, 1));
    const edge = 1 - THREE.MathUtils.smoothstep(Math.abs(side), 1.1, 1.8);
    img.data.set([255, 255, 255, Math.min(1, v * 0.75) * along * edge * 255], (y * w + x) * 4);
  }
  g.putImageData(img, 0, 0);
  return new THREE.CanvasTexture(c);
}

function gaugeMap() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#08090a';
  g.fillRect(0, 0, 1024, 256);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const dial = (x: number, y: number, r: number, from: number, to: number, steps: number, labels: string[], needle: number) => {
    g.strokeStyle = g.fillStyle = '#c9f7d8';
    for (let i = 0; i <= steps; i++) {
      const a = from + ((to - from) * i) / steps, big = i % (steps / (labels.length - 1)) === 0;
      g.lineWidth = big ? 5 : 2.5;
      g.beginPath();
      g.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      g.lineTo(x + Math.cos(a) * r * (big ? 0.85 : 0.91), y + Math.sin(a) * r * (big ? 0.85 : 0.91));
      g.stroke();
    }
    g.font = `600 ${Math.round(r * 0.19)}px Arial, sans-serif`;
    labels.forEach((t, i) => {
      const a = from + ((to - from) * i) / (labels.length - 1);
      g.fillText(t, x + Math.cos(a) * r * 0.68, y + Math.sin(a) * r * 0.68);
    });
    const a = from + (to - from) * needle;
    g.strokeStyle = g.fillStyle = '#ff5a26';
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8);
    g.stroke();
    g.beginPath();
    g.arc(x, y, r * 0.1, 0, Math.PI * 2);
    g.fill();
  };
  const A = Math.PI * 0.8, B = Math.PI * 2.2;
  dial(330, 134, 116, A, B, 18, ['0', '20', '40', '60', '80', '100', '120', '140', '160', '180'], 0);
  dial(694, 134, 116, A, B, 16, ['0', '1', '2', '3', '4', '5', '6', '7', '8'], 0.11);
  dial(112, 150, 74, Math.PI * 1.15, Math.PI * 1.85, 4, ['50', '90', '130'], 0.5);
  dial(912, 150, 74, Math.PI * 1.15, Math.PI * 1.85, 4, ['0', '½', '1'], 0.6);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function studio() {
  const w = 512, h = 256, data = new Uint16Array(w * h * 4);
  const step = (a: number, b: number, x: number) => THREE.MathUtils.smoothstep(x, a, b);
  for (let y = 0; y < h; y++) {
    const up = ((y + 0.5) / h - 0.5) * 180;
    for (let x = 0; x < w; x++) {
      const turn = ((x + 0.5) / w) * 360;
      const hill = 3 + 2.2 * Math.sin((turn * Math.PI) / 60) + 1.4 * Math.sin((turn * Math.PI) / 23);
      const sky = 0.26 + 0.2 * Math.exp(-Math.max(up, 0) / 12) + 0.1 * step(50, 90, up);
      const earth = 0.1 + 0.12 * step(-60, -4, up);
      const land = 0.09;
      const v = up < 0 ? earth : mixed(land, sky, step(hill - 0.8, hill + 0.8, up));
      const side = Math.abs(((turn + 45) % 90) - 45);
      const box = step(38, 42, up) * (1 - step(58, 62, up)) * (1 - step(26, 30, side)) * 1.5;
      const flank = Math.abs((turn % 180) - 90);
      const band = step(17, 25, up) * (1 - step(31, 37, up)) * (1 - step(48, 66, flank)) * 2.1;
      const cool = up > hill ? step(0, 60, up) * 0.07 : 0;
      const i = (y * w + x) * 4;
      data[i] = THREE.DataUtils.toHalfFloat(v * (1 - cool) + box + band);
      data[i + 1] = THREE.DataUtils.toHalfFloat(v * (1 - cool * 0.4) + box + band);
      data[i + 2] = THREE.DataUtils.toHalfFloat(v * (1 + cool) + box + band);
      data[i + 3] = THREE.DataUtils.toHalfFloat(1);
    }
  }
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat, THREE.HalfFloatType, THREE.EquirectangularReflectionMapping);
  t.magFilter = t.minFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}
const mixed = (a: number, b: number, k: number) => a + (b - a) * k;

function plateMap() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 212;
  const g = c.getContext('2d')!;
  g.fillStyle = '#efefea';
  g.fillRect(0, 0, 1024, 212);
  g.strokeStyle = g.fillStyle = '#121212';
  g.lineWidth = 9;
  g.beginPath();
  g.roundRect(12, 12, 1000, 188, 22);
  g.stroke();
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '600 158px "Arial Narrow", Arial, sans-serif';
  g.fillText('ч 2108 ЧБ', 512, 114);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}