import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { BY_ID } from './data';

export type List = Record<string, number>;

type Api = {
  list: List;
  set: (id: string, qty: number) => void;
  add: (entries: [string, number][]) => void;
  replace: (from: string, to: string) => void;
  clear: () => void;
};

const KEY = 'vaz2108-list';

const load = (): List => {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}') as List;
    return Object.fromEntries(Object.entries(raw).filter(([id, q]) => BY_ID.has(id) && q > 0));
  } catch {
    return {};
  }
};

const Ctx = createContext<Api | null>(null);

export function ListProvider({ children }: { children: ReactNode }) {
  const [list, setList] = useState<List>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch {}
  }, [list]);

  useEffect(() => {
    const on = (e: StorageEvent) => {
      if (e.key === KEY) setList(load());
    };
    addEventListener('storage', on);
    return () => removeEventListener('storage', on);
  }, []);

  const api: Api = {
    list,
    set: (id, qty) => setList(l => {
      const n = { ...l };
      if (qty > 0) n[id] = Math.min(qty, 99);
      else delete n[id];
      return n;
    }),
    add: entries => setList(l => {
      const n = { ...l };
      for (const [id, q] of entries) if (BY_ID.has(id)) n[id] = Math.min((n[id] ?? 0) + q, 99);
      return n;
    }),
    replace: (from, to) => setList(l => {
      const n = { ...l };
      const q = n[from] ?? 0;
      delete n[from];
      n[to] = Math.min((n[to] ?? 0) + q, 99);
      return n;
    }),
    clear: () => setList({}),
  };

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useList() {
  const v = useContext(Ctx);
  if (!v) throw new Error('ListProvider missing');
  return v;
}

export const encodeList = (list: List) =>
  Object.entries(list).map(([id, q]) => (q === 1 ? id : `${id}*${q}`)).join(',');

export const decodeList = (s: string): [string, number][] =>
  s.split(',').filter(Boolean).map(p => {
    const [id, q] = p.split('*');
    return [decodeURIComponent(id), Math.max(1, Math.min(99, parseInt(q || '1', 10) || 1))] as [string, number];
  }).filter(([id]) => BY_ID.has(id));
