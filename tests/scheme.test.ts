import { describe, expect, it } from 'vitest';
import { ITEMS } from '../src/data';
import { NODES } from '../src/scheme';

describe('car scheme', () => {
  it.each(NODES.map(n => [n.label, n] as const))('«%s» leads to a non-empty section', (_, n) => {
    expect(ITEMS.some(x => x.group === n.group && (!n.sub || x.sub === n.sub))).toBe(true);
  });

  it('has unique node ids', () => {
    expect(new Set(NODES.map(n => n.id)).size).toBe(NODES.length);
  });
});
