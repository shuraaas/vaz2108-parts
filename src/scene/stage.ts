import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { covers, layerOf, parsePick, type LayerId, type NodeId, type PickKey } from '../scheme';
import type { Detail, Tone } from './car';

export type View = { off: LayerId[]; xray: boolean; solo: boolean; hot: PickKey | null; picked: PickKey | null };
export type Events = {
  onHover: (key: PickKey | null) => void;
  onPoint: (x: number, y: number) => void;
  onPick: (key: PickKey | null) => void;
  onFail: () => void;
};
export type Stage = { show: (v: View) => void; focus: (key: PickKey | null) => void; zoom: (k: number) => void; dispose: () => void };

type Item = {
  key: PickKey;
  node: NodeId;
  index: number;
  layer: LayerId;
  shell: boolean;
  bodyOnly: boolean;
  group: THREE.Group;
  meshes: THREE.Mesh<THREE.BufferGeometry, THREE.MeshPhysicalMaterial>[];
  edges: THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial> | null;
  center: THREE.Vector3;
  radius: number;
  ghost: boolean;
};

const HOME = { target: new THREE.Vector3(1.2, 0.62, 0), dir: new THREE.Vector3(-0.92, 0.42, 1).normalize() };
const LIMITS = new THREE.Box3(new THREE.Vector3(-1, 0.1, -1), new THREE.Vector3(3.4, 1.4, 1));

const COLORS: Record<'dark' | 'light', Record<Tone | 'line' | 'accent', number>> = {
  dark: {
    metal: 0x8b8d91, dark: 0x2c2e31, light: 0xc4c6ca, glass: 0x1c2226, paint: 0x620616, red: 0xb01c18, cloth: 0x7a5a41, lens: 0xe8eef2, amber: 0xe0620f, ruby: 0x5a0d10,
    rubber: 0x1d1e20, plastic: 0x2b2c2f, plate: 0xe6e6e2, line: 0x08090a, accent: 0xff8410,
  },
  light: {
    metal: 0x909398, dark: 0x2c2e31, light: 0xd0d2d6, glass: 0x2a3238, paint: 0x680618, red: 0xb8201b, cloth: 0x8a6649, lens: 0xf2f6f8, amber: 0xe8690f, ruby: 0x64100f,
    rubber: 0x232427, plastic: 0x313236, plate: 0xf4f4f0, line: 0x1a1b1d, accent: 0xff7e08,
  },
};
const ROUGH: Partial<Record<Tone, number>> = { paint: 0.42, glass: 0.06, lens: 0.05, light: 0.35, metal: 0.45, rubber: 0.85, plastic: 0.7, cloth: 0.95, red: 0.25, ruby: 0.25, amber: 0.25 };
const SEE: Partial<Record<Tone, number>> = { glass: 0.45, lens: 0.3 };

const plain = (g: THREE.BufferGeometry) => {
  const flat = g.index ? g.toNonIndexed() : g.clone();
  for (const name of Object.keys(flat.attributes)) if (name !== 'position' && name !== 'normal') flat.deleteAttribute(name);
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
  const tones = new Map<Tone, THREE.BufferGeometry[]>();
  const lines: THREE.BufferGeometry[] = [];
  for (const s of detail.shapes) {
    if (!s.smooth) {
      const e = new THREE.EdgesGeometry(s.geometry, 38);
      if (e.getAttribute('position').count) lines.push(e);
    }
    tones.set(s.tone, [...(tones.get(s.tone) ?? []), plain(s.geometry)]);
  }
  const meshes = [...tones].map(([tone, list]) => {
    const material = new THREE.MeshPhysicalMaterial({
      side: THREE.DoubleSide,
      metalness: tone === 'metal' || tone === 'light' ? 0.4 : 0,
      roughness: ROUGH[tone] ?? 0.6,
      clearcoat: tone === 'paint' ? 0.7 : 0,
      envMap: tone === 'paint' ? env : null,
      envMapIntensity: 0.38,
      clearcoatRoughness: 0.2,
      transparent: true,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });
    const mesh = new THREE.Mesh(merge(list), material);
    mesh.userData = { key, tone };
    group.add(mesh);
    return mesh;
  });
  const edges = lines.length ? new THREE.LineSegments(merge(lines), new THREE.LineBasicMaterial({ transparent: true })) : null;
  if (edges) group.add(edges);
  const layer = layerOf(node), ball = sphereOf(group);
  return { key, node, index, layer: layer.id, shell: !!layer.shell, bodyOnly: !!detail.bodyOnly, group, meshes, edges, center: ball.center, radius: ball.radius, ghost: false };
}

export function createStage(host: HTMLElement, car: Record<NodeId, Detail[]>, events: () => Events): Stage {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const canvas = renderer.domElement;
  canvas.style.cssText = 'display:block;width:100%;height:100%';
  host.append(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.8;
  room.dispose();
  pmrem.dispose();
  const sun = new THREE.DirectionalLight(0xffffff, 1.8);
  sun.position.set(-2, 5, 4);
  scene.add(sun);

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

  const items = (Object.keys(car) as NodeId[]).flatMap(node => car[node].map((detail, i) => makeItem(node, i, detail, env.texture)));
  for (const it of items) scene.add(it.group);

  let view: View = { off: [], xray: false, solo: false, hot: null, picked: null };
  let base = 6, raf = 0, moving = false;
  const goal = { target: HOME.target.clone(), pos: new THREE.Vector3() };

  const paint = () => {
    const dark = document.documentElement.classList.contains('dark');
    const c = COLORS[dark ? 'dark' : 'light'];
    const inner = view.picked !== null && !layerOf(parsePick(view.picked).node).shell;
    const clear = view.xray || inner;
    shadow.material.opacity = view.solo ? 0 : dark ? 1 : 0.5;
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
        m.material.color.setHex(lit ? c.accent : c[tone]);
        m.material.emissive.setHex(lit ? c.accent : 0);
        m.material.emissiveIntensity = 0.12;
        m.material.opacity = o;
        m.material.depthWrite = o === 1;
        m.renderOrder = it.ghost ? 3 : o < 1 ? 2 : 1;
      }
      if (it.edges) {
        it.edges.material.color.setHex(it.ghost && dark ? 0xd5d7da : c.line);
        it.edges.material.opacity = it.ghost ? (it.node === 'panels' ? 0.3 : 0.12) : faded ? 0.12 : 0.5;
        it.edges.renderOrder = it.ghost ? 4 : 2;
      }
    }
    invalidate();
  };

  const shift = new THREE.Vector3();
  const tick = () => {
    raf = 0;
    let more = false;
    if (moving) {
      controls.target.lerp(goal.target, 0.16);
      camera.position.lerp(goal.pos, 0.16);
      moving = camera.position.distanceTo(goal.pos) > 0.004;
      more = moving;
    }
    if (controls.update()) more = true;
    LIMITS.clampPoint(controls.target, shift).sub(controls.target);
    if (shift.lengthSq() > 1e-9) {
      controls.target.add(shift);
      camera.position.add(shift);
    }
    camera.position.y = Math.max(camera.position.y, 0.06);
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
    } else moving = true;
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
    if (e.timeStamp - lastMove < 40) return;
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
      view = v;
      paint();
    },
    focus,
    zoom,
    dispose: () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      theme.disconnect();
      canvas.removeEventListener('webglcontextlost', onLost);
      controls.dispose();
      scene.traverse(o => {
        if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments) {
          o.geometry.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
      shadow.material.map?.dispose();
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
