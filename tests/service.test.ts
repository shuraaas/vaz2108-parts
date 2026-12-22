import { describe, expect, it } from 'vitest';
import { addMonths, current, isLog, perDay, status, toIcs, WORK_BY_ID, type Log } from '../src/service';

const oil = WORK_BY_ID.get('oil')!;
const fluid = WORK_BY_ID.get('brakefluid')!;

const log = (records: Log['records'], odo: Log['odo'] = []): Log => ({ records, odo });
const rec = (date: string, km: number, works: string[]) => ({ id: date + km, date, km, works, note: '', cost: 0 });

describe('service log', () => {
  it('adds months and clamps the day', () => {
    expect(addMonths('2026-01-31', 1)).toBe('2026-02-28');
    expect(addMonths('2026-12-22', 12)).toBe('2027-12-22');
  });

  it('has no status before the first record', () => {
    expect(status(oil, log([])).level).toBe('none');
  });

  it('is ok right after the work', () => {
    const s = status(oil, log([rec('2026-12-01', 150000, ['oil'])]), '2026-12-22');
    expect(s.level).toBe('ok');
    expect(s.dueKm).toBe(160000);
    expect(s.leftKm).toBe(10000);
    expect(s.dueDate).toBe('2027-12-01');
  });

  it('warns when close by mileage', () => {
    const l = log([rec('2026-06-01', 150000, ['oil'])], [{ date: '2026-12-20', km: 159300 }]);
    expect(status(oil, l, '2026-12-20').level).toBe('soon');
  });

  it('is overdue by date even without mileage limit', () => {
    expect(status(fluid, log([rec('2024-11-01', 140000, ['brakefluid'])]), '2026-12-22').level).toBe('overdue');
  });

  it('projects mileage by average daily run', () => {
    const l = log([rec('2026-01-01', 150000, ['oil'])], [{ date: '2026-07-01', km: 155200 }]);
    expect(perDay(l)).toBeCloseTo(28.7, 1);
    const s = status(oil, l, '2026-12-01');
    expect(s.leftKm).toBeLessThan(1000);
    expect(s.level).toBe('soon');
  });

  it('takes the highest reading as current mileage', () => {
    expect(current(log([rec('2026-01-01', 150000, [])], [{ date: '2026-03-01', km: 151000 }]))?.km).toBe(151000);
  });

  it('validates imported data', () => {
    expect(isLog({ odo: [], records: [rec('2026-01-01', 1, ['oil'])] })).toBe(true);
    expect(isLog({ odo: [{ date: 'x', km: 1 }], records: [] })).toBe(false);
    expect(isLog(null)).toBe(false);
  });

  it('exports calendar events with reminders', () => {
    const text = toIcs(log([rec('2026-12-01', 150000, ['oil', 'timing'])]), '2026-12-22');
    expect(text).toContain('BEGIN:VCALENDAR');
    expect(text.match(/BEGIN:VEVENT/g)).toHaveLength(2);
    expect(text).toContain('DTSTART;VALUE=DATE:20271201');
    expect(text).toContain('TRIGGER:-P3D');
  });
});
