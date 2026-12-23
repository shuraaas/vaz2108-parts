import { readFileSync } from 'node:fs';
import { Box3, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { ITEMS } from '../src/data';
import { buildCar } from '../src/scene/car';
import { decodeShell } from '../src/scene/shell';
import { LAYERS, NODES, type NodeId } from '../src/scheme';

const car = buildCar(await decodeShell(new Uint8Array(readFileSync(new URL('../src/scene/body.bin', import.meta.url))).buffer));

const boxOf = (ids: NodeId[]) => {
  const b = new Box3();
  for (const id of ids) for (const d of car[id]) for (const s of d.shapes) {
    s.geometry.computeBoundingBox();
    b.union(s.geometry.boundingBox!);
  }
  return b;
};

describe('3D car', () => {
  it('has geometry without broken coordinates for every node', () => {
    for (const n of NODES) {
      expect(car[n.id].length, n.id).toBeGreaterThan(0);
      for (const d of car[n.id]) {
        expect(d.shapes.length, d.name).toBeGreaterThan(0);
        for (const s of d.shapes) expect(s.geometry.getAttribute('position').array.every(Number.isFinite), d.name).toBe(true);
      }
    }
  });

  it('gives details unique names inside a node', () => {
    for (const n of NODES) expect(new Set(car[n.id].map(d => d.name)).size, n.id).toBe(car[n.id].length);
  });

  it('puts every node into exactly one layer', () => {
    expect(LAYERS.flatMap(l => l.nodes).sort()).toEqual(NODES.map(n => n.id).sort());
  });

  it('links every detail to a non-empty section', () => {
    for (const n of NODES) for (const d of car[n.id]) {
      const group = d.group ?? n.group, sub = d.sub ?? n.sub;
      expect(ITEMS.some(x => x.group === group && (!sub || x.sub === sub)), `${n.label} / ${d.name}`).toBe(true);
    }
  });

  it('has lamps for every light switch', () => {
    const lamps = NODES.flatMap(n => car[n.id].flatMap(d => d.shapes.flatMap(s => (s.lamp ? [`${s.lamp}:${d.name}`] : []))));
    expect([...new Set(lamps)].sort()).toEqual(['beam:Фары', 'dash:Панель приборов', 'hazard:Боковые повторители', 'hazard:Задние фонари', 'hazard:Передние поворотники', 'position:Задние фонари']);
  });

  it('hangs the doors with their glass, trim and mirrors on both sides', () => {
    const on = (hinge: string) => NODES.flatMap(n => car[n.id].filter(d => d.shapes.some(s => s.hinge === hinge)).map(d => d.name)).sort();
    const door = ['Боковые зеркала', 'Боковые стёкла', 'Двери', 'Дверные ручки', 'Обивка дверей', 'Уплотнители стёкол'];
    expect(on('left')).toEqual(door);
    expect(on('right')).toEqual(door);
    expect(on('hood')).toEqual(['Капот']);
    expect(on('hatch')).toEqual(['Дверь багажника', 'Задний дворник', 'Замок багажника', 'Стекло багажника', 'Уплотнители стёкол']);
  });

  it('matches the factory size within 2%', () => {
    const size = boxOf(['panels', 'bumpers', 'wheels']).getSize(new Vector3());
    expect(Math.abs(size.x / 4.006 - 1)).toBeLessThan(0.02);
    expect(Math.abs(size.z / 1.65 - 1)).toBeLessThan(0.02);
    expect(size.y).toBeGreaterThan(1.335);
    expect(size.y).toBeLessThan(1.42);
  });

  it('keeps the units inside the body', () => {
    const body = boxOf(['panels', 'bumpers', 'wheels']).expandByScalar(0.01);
    for (const id of LAYERS.filter(l => !l.shell).flatMap(l => l.nodes)) expect(body.containsBox(boxOf([id])), id).toBe(true);
  });
});
