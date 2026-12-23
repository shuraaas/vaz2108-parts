import { Box3, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { buildCar } from '../src/scene/car';
import { NODES, type NodeId } from '../src/scheme';

const { parts } = buildCar();

const boxOf = (ids: NodeId[]) => {
  const b = new Box3();
  for (const id of ids) for (const p of parts[id]) {
    p.geometry.computeBoundingBox();
    b.union(p.geometry.boundingBox!);
  }
  return b;
};

describe('3D car', () => {
  it('has geometry without broken coordinates for every node', () => {
    for (const n of NODES) {
      expect(parts[n.id].length, n.id).toBeGreaterThan(0);
      for (const p of parts[n.id]) expect([...p.geometry.getAttribute('position').array].every(Number.isFinite), n.id).toBe(true);
    }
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
    for (const n of NODES.filter(x => x.side === 'units')) expect(body.containsBox(boxOf([n.id])), n.id).toBe(true);
  });
});
