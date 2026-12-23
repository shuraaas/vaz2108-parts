import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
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
    rubber: 0x2a2a2c, plastic: 0x424244, plate: 0xffffff, gap: 0x040405, chrome: 0xf2f4f6, line: 0x08090a, accent: 0xff8410,
  },
  light: {
    metal: 0x909398, dark: 0x2c2e31, light: 0xd0d2d6, glass: 0x2a3238, paint: 0x680618, red: 0xb8201b, cloth: 0x8a6649, lens: 0xf2f6f8, amber: 0xe8690f, ruby: 0x64100f,
    rubber: 0x2c2c2e, plastic: 0x464648, plate: 0xffffff, gap: 0x040405, chrome: 0xf6f8fa, line: 0x1a1b1d, accent: 0xff7e08,
  },
};
type Look = { rough: number; metal?: number; coat?: number; env?: number };
const LOOK: Record<Tone, Look> = {
  paint: { rough: 0.5, coat: 1 }, glass: { rough: 0.02, env: 2.4 }, lens: { rough: 0.02, env: 2.2 }, chrome: { rough: 0.08, metal: 1 }, light: { rough: 0.32, metal: 0.55 }, metal: { rough: 0.45, metal: 0.5 },
  dark: { rough: 0.6 }, rubber: { rough: 0.85 }, plastic: { rough: 0.6, env: 1.1 }, cloth: { rough: 1, env: 0.5 }, red: { rough: 0.25, coat: 1 }, ruby: { rough: 0.25, coat: 1 }, amber: { rough: 0.25, coat: 1 },
  plate: { rough: 0.5 }, gap: { rough: 1, env: 0 },
};
const SEE: Partial<Record<Tone, number>> = { glass: 0.34, lens: 0.22 };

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
  const tones = new Map<Tone, THREE.BufferGeometry[]>();
  const lines: THREE.BufferGeometry[] = [];
  for (const s of detail.shapes) {
    if (!s.smooth) {
      const e = new THREE.EdgesGeometry(s.geometry, 38);
      if (e.getAttribute('position').count) lines.push(e);
    }
    tones.set(s.tone, [...(tones.get(s.tone) ?? []), plain(s.geometry, s.tone === 'plate')]);
  }
  const meshes = [...tones].map(([tone, list]) => {
    const look = LOOK[tone];
    const material = new THREE.MeshPhysicalMaterial({
      side: THREE.DoubleSide,
      metalness: look.metal ?? 0,
      roughness: look.rough,
      clearcoat: look.coat ?? 0,
      clearcoatRoughness: 0.04,
      specularIntensity: tone === 'paint' ? 0.25 : 1,
      envMap: env,
      envMapIntensity: look.env ?? 1,
      map: tone === 'plate' ? plateMap() : null,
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

  let view: View = { off: [], xray: false, solo: false, hot: null, picked: null };
  let base = 6, raf = 0, moving = false;
  const goal = { target: HOME.target.clone(), pos: new THREE.Vector3() };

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
        const tint = lit && tone !== 'gap' && tone !== 'plate';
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
      if (it.edges) {
        it.edges.material.color.setHex(it.ghost && dark ? 0xd5d7da : c.line);
        it.edges.material.opacity = it.ghost ? (it.node === 'panels' ? 0.3 : 0.12) : faded ? 0.1 : it.shell || !clear ? 0 : 0.22;
        it.edges.visible = it.edges.material.opacity > 0;
        it.edges.renderOrder = it.ghost ? 4 : 2;
      }
    }
    renderer.shadowMap.needsUpdate = true;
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