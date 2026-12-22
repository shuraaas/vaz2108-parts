import { useCallback, useEffect, useState } from 'react';

export type Work = { id: string; title: string; km: number | null; months: number | null; buy?: [string, string] };

export const WORKS: Work[] = [
  { id: 'oil', title: 'Моторное масло и масляный фильтр', km: 10000, months: 12, buy: ['Фильтры', 'Масляные'] },
  { id: 'air', title: 'Воздушный фильтр', km: 20000, months: 24, buy: ['Фильтры', 'Воздушные'] },
  { id: 'fuel', title: 'Топливный фильтр', km: 30000, months: 36, buy: ['Фильтры', 'Топливные'] },
  { id: 'plugs', title: 'Свечи зажигания', km: 30000, months: 36, buy: ['Электрика', 'Зажигание'] },
  { id: 'valves', title: 'Регулировка клапанов', km: 30000, months: null },
  { id: 'pads', title: 'Проверка передних колодок', km: 15000, months: 12, buy: ['Тормозная система', 'Колодки'] },
  { id: 'brakefluid', title: 'Тормозная жидкость', km: null, months: 24 },
  { id: 'coolant', title: 'Антифриз', km: 60000, months: 24 },
  { id: 'timing', title: 'Ремень ГРМ и натяжной ролик', km: 60000, months: 60, buy: ['Двигатель', 'Ремни, ролики и ГРМ'] },
  { id: 'altbelt', title: 'Ремень генератора', km: 60000, months: 48, buy: ['Электрика', 'Генератор'] },
  { id: 'gearbox', title: 'Масло в КПП', km: 75000, months: 60 },
];

export const WORK_BY_ID = new Map(WORKS.map(w => [w.id, w]));

export type Reading = { date: string; km: number };
export type Record_ = { id: string; date: string; km: number; works: string[]; note: string; cost: number };
export type Log = { odo: Reading[]; records: Record_[] };

export const EMPTY: Log = { odo: [], records: [] };

const DAY = 86400000;
export const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const ms = (d: string) => Date.parse(d + 'T00:00:00Z');
export const days = (a: string, b: string) => Math.round((ms(b) - ms(a)) / DAY);

export function addMonths(date: string, n: number) {
  const [y, m, d] = date.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1 + n, 1));
  const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
  t.setUTCDate(Math.min(d, last));
  return t.toISOString().slice(0, 10);
}

const readings = (log: Log): Reading[] =>
  [...log.odo, ...log.records.map(r => ({ date: r.date, km: r.km }))].filter(r => r.km > 0).sort((a, b) => a.date.localeCompare(b.date) || a.km - b.km);

export function current(log: Log): Reading | null {
  const r = readings(log);
  return r.length ? r.reduce((a, b) => (b.km > a.km ? b : a)) : null;
}

export function perDay(log: Log): number | null {
  const r = readings(log);
  if (r.length < 2) return null;
  const a = r[0], b = r[r.length - 1];
  const span = days(a.date, b.date);
  if (span < 14 || b.km <= a.km) return null;
  return (b.km - a.km) / span;
}

export type Level = 'overdue' | 'soon' | 'ok' | 'none';

export type Status = {
  work: Work;
  level: Level;
  last: Record_ | null;
  dueKm: number | null;
  dueDate: string | null;
  leftKm: number | null;
  leftDays: number | null;
};

export const SOON_KM = 1000;
export const SOON_DAYS = 30;

export function status(work: Work, log: Log, now = today()): Status {
  const last = log.records.filter(r => r.works.includes(work.id)).sort((a, b) => b.date.localeCompare(a.date) || b.km - a.km)[0] ?? null;
  if (!last) return { work, level: 'none', last, dueKm: null, dueDate: null, leftKm: null, leftDays: null };
  const cur = current(log);
  const rate = perDay(log);
  const dueKm = work.km ? last.km + work.km : null;
  let leftKm = dueKm !== null && cur ? dueKm - (cur.km + (rate ? rate * Math.max(0, days(cur.date, now)) : 0)) : null;
  if (leftKm !== null) leftKm = Math.round(leftKm);
  const dueDate = work.months ? addMonths(last.date, work.months) : null;
  const leftDays = dueDate ? days(now, dueDate) : null;
  const byKmDays = leftKm !== null && rate ? leftKm / rate : null;
  const over = (leftKm !== null && leftKm <= 0) || (leftDays !== null && leftDays <= 0);
  const soon = (leftKm !== null && leftKm <= SOON_KM) || (leftDays !== null && leftDays <= SOON_DAYS) || (byKmDays !== null && byKmDays <= SOON_DAYS);
  return { work, level: over ? 'overdue' : soon ? 'soon' : 'ok', last, dueKm, dueDate, leftKm, leftDays };
}

export const statuses = (log: Log, now = today()) => WORKS.map(w => status(w, log, now));

export function expectedDate(s: Status, log: Log, now = today()): string | null {
  const rate = perDay(log);
  const byKm = s.leftKm !== null && rate ? new Date(ms(now) + Math.max(0, s.leftKm / rate) * DAY).toISOString().slice(0, 10) : null;
  if (byKm && s.dueDate) return byKm < s.dueDate ? byKm : s.dueDate;
  return byKm ?? s.dueDate;
}

export function isLog(v: unknown): v is Log {
  if (!v || typeof v !== 'object') return false;
  const o = v as Log;
  const date = (d: unknown) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d);
  return (
    Array.isArray(o.odo) && Array.isArray(o.records) &&
    o.odo.every(r => date(r.date) && typeof r.km === 'number') &&
    o.records.every(r => typeof r.id === 'string' && date(r.date) && typeof r.km === 'number' && Array.isArray(r.works) && r.works.every(w => typeof w === 'string'))
  );
}

const ics = (s: string) => s.replace(/[\\;,]/g, m => '\\' + m).replace(/\n/g, '\\n');

export function toIcs(log: Log, now = today()) {
  const stamp = now.replace(/-/g, '') + 'T000000Z';
  const events = statuses(log, now)
    .map(s => ({ s, d: expectedDate(s, log, now) }))
    .filter((e): e is { s: Status; d: string } => !!e.d)
    .map(({ s, d }) => {
      const day = (d < now ? now : d).replace(/-/g, '');
      const what = s.dueKm ? `до ${s.dueKm.toLocaleString('ru-RU')} км` : '';
      return [
        'BEGIN:VEVENT',
        `UID:vaz2108-${s.work.id}-${day}@vaz2108-parts`,
        `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${day}`,
        `SUMMARY:${ics('ВАЗ 2108: ' + s.work.title)}`,
        `DESCRIPTION:${ics(['Срок по журналу обслуживания', what].filter(Boolean).join(', '))}`,
        'BEGIN:VALARM',
        'TRIGGER:-P3D',
        'ACTION:DISPLAY',
        `DESCRIPTION:${ics(s.work.title)}`,
        'END:VALARM',
        'END:VEVENT',
      ].join('\r\n');
    });
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//vaz2108-parts//log//RU', 'CALSCALE:GREGORIAN', ...events, 'END:VCALENDAR'].join('\r\n') + '\r\n';
}

const KEY = 'vaz2108-log';

function load(): Log {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return isLog(v) ? v : EMPTY;
  } catch {
    return EMPTY;
  }
}

export function useLog() {
  const [log, setLog] = useState<Log>(load);
  useEffect(() => {
    const on = (e: Event) => (!(e instanceof StorageEvent) || e.key === KEY) && setLog(load());
    addEventListener('storage', on);
    addEventListener(KEY, on);
    return () => {
      removeEventListener('storage', on);
      removeEventListener(KEY, on);
    };
  }, []);
  const save = useCallback((f: (l: Log) => Log) => {
    setLog(prev => {
      const next = f(prev);
      localStorage.setItem(KEY, JSON.stringify(next));
      queueMicrotask(() => dispatchEvent(new Event(KEY)));
      return next;
    });
  }, []);
  return { log, save };
}
