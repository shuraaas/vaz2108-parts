import { describe, expect, it } from 'vitest';
import { SHOP_INFO, distanceKm, openState, weekText, type Week } from '../src/shops';
import { SHOPS } from '../src/data';

const at = (iso: string) => new Date(iso + '+05:00');
const din = SHOP_INFO[1].points[0].week as Week;

describe('shops', () => {
  it('covers every shop with valid points', () => {
    expect(SHOP_INFO.map(s => s.shop)).toEqual(SHOPS.map((_, i) => i));
    for (const s of SHOP_INFO) for (const p of s.points) {
      expect(p.lat).toBeGreaterThan(55);
      expect(p.lat).toBeLessThan(55.4);
      expect(p.lon).toBeGreaterThan(61.1);
      expect(p.lon).toBeLessThan(61.6);
    }
  });

  it('tells open and closed in Chelyabinsk time', () => {
    expect(openState(din, at('2026-12-22T12:00:00'))).toEqual({ open: true, text: 'Открыто до 20:30' });
    expect(openState(din, at('2026-12-22T08:00:00')).text).toBe('Закрыто, откроется в 9:30');
    expect(openState(din, at('2026-12-25T21:00:00')).text).toBe('Закрыто, откроется завтра в 10:00');
    expect(openState(din, new Date('2026-12-22T06:00:00Z')).open).toBe(true);
  });

  it('formats a week compactly', () => {
    expect(weekText(din)).toBe('пн–пт 9:30–20:30, сб–вс 10:00–19:00');
    expect(weekText(SHOP_INFO[0].points[0].week as Week)).toBe('ежедневно 7:55–23:05');
  });

  it('measures distance', () => {
    const [a, b] = SHOP_INFO[0].points;
    expect(distanceKm(a, b)).toBeGreaterThan(2);
    expect(distanceKm(a, b)).toBeLessThan(3.5);
  });
});
