import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MinusIcon, PlusIcon, RotateCcwIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NODES, type NodeId, type Side } from '../scheme';
import { buildCar, type Tone } from '../scene/car';

type Props = {
  side: Side;
  hot: NodeId | null;
  picked: NodeId | null;
  empty: NodeId[];
  onHover: (id: NodeId | null) => void;
  onPick: (id: NodeId | null) => void;
  onFail: () => void;
};

type View = { side: Side; hot: NodeId | null; picked: NodeId | null; empty: NodeId[] };
type Api = { show: (v: View) => void; focus: (id: NodeId | null) => void; zoom: (k: number) => void; dispose: () => void };

const SIDE_OF = Object.fromEntries(NODES.map(n => [n.id, n.side])) as Record<NodeId, Side>;
const HOME = { target: new THREE.Vector3(1.2, 0.62, 0), dir: new THREE.Vector3(-0.62, 0.42, 1).normalize() };
const INSIDE: NodeId[] = ['salon', 'steering'];
const SHELL: NodeId[] = ['panels', 'glass', 'bumpers', 'wheels'];

const COLORS: Record<'dark' | 'light', Record<Tone | 'line' | 'accent', number>> = {
  dark: { metal: 0x8b8d91, dark: 0x45474b, light: 0xc4c6ca, glass: 0x23272c, paint: 0xb9bbbf, red: 0xa83a35, cloth: 0x66696e, line: 0x111214, accent: 0xf0a13c },
  light: { metal: 0x909398, dark: 0x3c3e42, light: 0xd3d5d9, glass: 0x39414a, paint: 0xe2e4e7, red: 0xb8423c, cloth: 0x8a8d92, line: 0x3a3c40, accent: 0xe08a1e },
};

function createScene(host: HTMLElement, props: () => Props): Api {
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
  scene.environmentIntensity = 0.75;
  room.dispose();
  pmrem.dispose();
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(-2, 5, 4);
  scene.add(sun);

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.12;
  controls.maxPolarAngle = Math.PI * 0.49;
  controls.minPolarAngle = 0.15;
  canvas.style.touchAction = 'pan-y';

  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 2.9), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: blob() }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(1.21, 0.002, 0);
  scene.add(shadow);

  const { parts, lines } = buildCar();
  type Node = { group: THREE.Group; meshes: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>[]; edges: THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial>[]; center: THREE.Vector3; radius: number };
  const nodes = {} as Record<NodeId, Node>;
  for (const id of Object.keys(parts) as NodeId[]) {
    const group = new THREE.Group();
    const meshes: Node['meshes'] = [], edges: Node['edges'] = [];
    for (const p of parts[id]) {
      const mat = new THREE.MeshStandardMaterial({
        side: THREE.DoubleSide,
        metalness: p.tone === 'metal' || p.tone === 'light' ? 0.35 : 0.05,
        roughness: p.tone === 'paint' ? 0.35 : p.tone === 'glass' ? 0.08 : 0.55,
        transparent: true,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      });
      const mesh = new THREE.Mesh(p.geometry, mat);
      mesh.userData = { id, tone: p.tone };
      const edge = new THREE.LineSegments(new THREE.EdgesGeometry(p.geometry, 38), new THREE.LineBasicMaterial({ transparent: true }));
      group.add(mesh);
      meshes.push(mesh);
      if (p.smooth) edge.geometry.dispose();
      else {
        group.add(edge);
        edges.push(edge);
      }
    }
    if (id === 'panels') {
      for (const pts of lines) {
        const seg = pts.slice(1).flatMap((p, i) => [pts[i], p]);
        const edge = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(seg), new THREE.LineBasicMaterial({ transparent: true }));
        group.add(edge);
        edges.push(edge);
      }
    }
    const ball = new THREE.Box3().setFromObject(group).getBoundingSphere(new THREE.Sphere());
    nodes[id] = { group, meshes, edges, center: ball.center, radius: ball.radius };
    scene.add(group);
  }

  let view: View = { side: 'units', hot: null, picked: null, empty: [] };
  let base = 6, zoomK = 1, raf = 0, moving = false;
  const goal = { target: HOME.target.clone(), pos: new THREE.Vector3() };

  const paint = () => {
    const c = COLORS[document.documentElement.classList.contains('dark') ? 'dark' : 'light'];
    const on = view.hot ?? view.picked;
    shadow.material.opacity = c === COLORS.dark ? 1 : 0.45;
    for (const id of Object.keys(nodes) as NodeId[]) {
      const n = nodes[id];
      const active = SIDE_OF[id] === view.side;
      const ghost = view.side === 'units' && SHELL.includes(id);
      const inside = view.side === 'body' && INSIDE.includes(id);
      n.group.visible = active || ghost || inside;
      const lit = active && id === on;
      const faded = active && !lit && (view.empty.includes(id) || (view.picked !== null && view.side === 'units'));
      for (const m of n.meshes) {
        const tone = m.userData.tone as Tone;
        const o = ghost ? (id === 'wheels' ? 0.1 : id === 'glass' ? 0.03 : 0.07) : faded ? 0.28 : tone === 'glass' ? 0.72 : 1;
        m.material.color.setHex(lit ? c.accent : c[tone]);
        m.material.opacity = lit && tone === 'glass' ? 0.8 : o;
        m.material.depthWrite = o === 1;
        m.renderOrder = ghost ? 3 : o < 1 ? 2 : 1;
      }
      for (const e of n.edges) {
        e.material.color.setHex(ghost && c === COLORS.dark ? 0xd5d7da : c.line);
        e.material.opacity = ghost ? (id === 'panels' ? 0.4 : 0.16) : faded ? 0.12 : inside ? 0.2 : 0.55;
        e.renderOrder = ghost ? 4 : 2;
      }
    }
    invalidate();
  };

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
      controls.target.copy(goal.target);
      camera.position.copy(goal.pos);
    } else moving = true;
    invalidate();
  };
  const focus = (id: NodeId | null) => {
    zoomK = 1;
    if (!id) return fly(HOME.target, HOME.dir, base);
    const n = nodes[id];
    const dir = camera.position.clone().sub(controls.target).normalize();
    if (id === 'taillight') dir.set(1, 0.35, 0.7).normalize();
    else if (id === 'headlight' || id === 'cooling' || id === 'electric' || id === 'engine' || id === 'filters') dir.set(-0.8, 0.55, 0.6).normalize();
    else if (id === 'exhaust') dir.set(0.35, 0.12, 1).normalize();
    fly(n.center.clone().lerp(HOME.target, 0.25), dir, base * THREE.MathUtils.clamp(0.42 + n.radius * 0.42, 0.55, 1));
  };
  const zoom = (k: number) => {
    zoomK = THREE.MathUtils.clamp(zoomK * k, 0.4, 1.5);
    const from = moving ? goal.pos : camera.position, at = moving ? goal.target : controls.target;
    const off = from.clone().sub(at);
    fly(at.clone(), off.clone().normalize(), THREE.MathUtils.clamp(off.length() * k, base * 0.35, base * 1.3));
  };

  const ray = new THREE.Raycaster();
  const hit = (x: number, y: number, touch: boolean): NodeId | null => {
    const r = canvas.getBoundingClientRect();
    const targets = (Object.keys(nodes) as NodeId[]).filter(id => SIDE_OF[id] === view.side).flatMap(id => nodes[id].meshes);
    const reach = touch ? 14 : 5;
    const offs: [number, number][] = [[0, 0]];
    for (const d of touch ? [reach / 2, reach] : [reach]) for (let i = 0; i < 8; i++) offs.push([Math.cos((i * Math.PI) / 4) * d, Math.sin((i * Math.PI) / 4) * d]);
    for (const [dx, dy] of offs) {
      ray.setFromCamera(new THREE.Vector2(((x + dx - r.left) / r.width) * 2 - 1, 1 - ((y + dy - r.top) / r.height) * 2), camera);
      const found = ray.intersectObjects(targets, false)[0];
      if (found) return found.object.userData.id;
    }
    return null;
  };

  let down: { x: number; y: number } | null = null;
  let lastMove = 0;
  const onDown = (e: PointerEvent) => {
    down = { x: e.clientX, y: e.clientY };
    moving = false;
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.buttons || e.timeStamp - lastMove < 30) return;
    lastMove = e.timeStamp;
    const id = hit(e.clientX, e.clientY, false);
    canvas.style.cursor = id ? 'pointer' : 'grab';
    if (id !== view.hot) props().onHover(id);
  };
  const onUp = (e: PointerEvent) => {
    const still = down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6;
    down = null;
    if (still) props().onPick(hit(e.clientX, e.clientY, e.pointerType !== 'mouse'));
  };
  const onCancel = () => (down = null);
  const onLeave = () => props().onHover(null);
  const onLost = (e: Event) => {
    e.preventDefault();
    props().onFail();
  };
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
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
    base = Math.max(2.05 / (half * camera.aspect), 1.1 / half) + 0.45;
    if (first) fly(HOME.target, HOME.dir, base, true);
    else if (old !== base) fly(controls.target.clone(), camera.position.clone().sub(controls.target).normalize(), (camera.position.distanceTo(controls.target) * base) / old, true);
    first = false;
    invalidate();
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

export default function Car3D(props: Props) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  const latest = useRef(props);
  latest.current = props;
  const { side, hot, picked, empty } = props;
  const emptyKey = empty.join();

  useEffect(() => {
    try {
      api.current = createScene(host.current!, () => latest.current);
    } catch {
      host.current?.replaceChildren();
      latest.current.onFail();
    }
    return () => {
      api.current?.dispose();
      api.current = null;
    };
  }, []);

  useEffect(() => api.current?.show({ side, hot, picked, empty }), [side, hot, picked, emptyKey]);

  const moved = useRef(false);
  useEffect(() => {
    if (picked || moved.current) api.current?.focus(picked);
    moved.current = !!picked;
  }, [picked]);

  return (
    <div className="relative my-2">
      <div ref={host} role="img" aria-label="Трёхмерная модель машины. Узлы можно выбрать кнопками ниже" className="h-[min(72vw,440px)] min-h-64 w-full cursor-grab overflow-hidden rounded-lg active:cursor-grabbing" />
      <div className="absolute right-1 bottom-1 flex flex-col gap-1.5">
        <Button variant="outline" size="icon" className="bg-card/80" aria-label="Приблизить" onClick={() => api.current?.zoom(0.8)}><PlusIcon /></Button>
        <Button variant="outline" size="icon" className="bg-card/80" aria-label="Отдалить" onClick={() => api.current?.zoom(1.25)}><MinusIcon /></Button>
        <Button variant="outline" size="icon" className="bg-card/80" aria-label="Вернуть вид" onClick={() => { props.onPick(null); api.current?.focus(null); }}><RotateCcwIcon /></Button>
      </div>
    </div>
  );
}
