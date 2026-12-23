import * as THREE from 'three';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const NAMES = [
  'hood', 'fenders', 'mask', 'grille', 'doors', 'doorFrames', 'roof', 'sides', 'sills', 'hatch', 'rearPanel', 'cowl', 'bottom', 'arches', 'pillars', 'frontBumper', 'rearBumper',
  'windscreen', 'doorGlass', 'sideGlass', 'rearGlass', 'seals', 'doorSeals', 'hatchSeal', 'gutters', 'headlights', 'reflectors', 'lampBoxes', 'signals', 'signalBoxes', 'markers', 'markerRims', 'tailAmber', 'tailRed', 'tailWhite',
  'mirrors', 'mirrorGlass', 'handles', 'wipers', 'frontSeats', 'backSeat', 'dash', 'steeringWheel', 'trim', 'doorCards', 'tyre', 'rim', 'cap',
] as const;
export type ShellPart = (typeof NAMES)[number];
export type Shell = Record<ShellPart, THREE.BufferGeometry>;

type Meta = { origin: number[]; span: number; parts: { name: ShellPart; vertices: number; indices: number; v: [number, number]; i: [number, number] }[] };

export async function decodeShell(data: ArrayBuffer): Promise<Shell> {
  await MeshoptDecoder.ready;
  const size = new DataView(data).getUint32(0, true);
  const meta: Meta = JSON.parse(new TextDecoder().decode(new Uint8Array(data, 4, size)));
  const bytes = ([at, length]: [number, number]) => new Uint8Array(data, 4 + size + at, length);
  const shell = {} as Shell;
  for (const p of meta.parts) {
    const raw = new Uint8Array(p.vertices * 16), index = new Uint8Array(p.indices * 4);
    MeshoptDecoder.decodeVertexBuffer(raw, p.vertices, 16, bytes(p.v));
    MeshoptDecoder.decodeIndexBuffer(index, p.indices, 4, bytes(p.i));
    const v = new Int16Array(raw.buffer), position = new Float32Array(p.vertices * 3), normal = new Float32Array(p.vertices * 3);
    for (let i = 0; i < p.vertices; i++) for (let k = 0; k < 3; k++) {
      position[i * 3 + k] = ((v[i * 8 + k] + 32768) / 65535) * meta.span + meta.origin[k];
      normal[i * 3 + k] = v[i * 8 + 4 + k] / 32767;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(position, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(normal, 3));
    g.setIndex(new THREE.BufferAttribute(new Uint32Array(index.buffer), 1));
    shell[p.name] = g;
  }
  const lost = NAMES.filter(n => !shell[n]);
  if (lost.length) throw new Error(`Missing body parts: ${lost.join(', ')}`);
  return shell;
}
