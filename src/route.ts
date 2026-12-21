import { useEffect, useState } from 'react';

export type Route =
  | { view: 'compare' }
  | { view: 'list'; share: string | null }
  | { view: 'catalog'; group: string | null; sub: string | null };

const decode = (s: string) => {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
};

export function parseHash(hash: string): Route {
  if (hash === '#compare') return { view: 'compare' };
  if (hash === '#list') return { view: 'list', share: null };
  if (hash.startsWith('#list=')) return { view: 'list', share: hash.slice(6) };
  if (hash.startsWith('#cat=')) {
    const [group, sub] = hash.slice(5).split('/').map(decode);
    return { view: 'catalog', group, sub: sub || null };
  }
  if (hash === '#all') return { view: 'catalog', group: '', sub: null };
  return { view: 'catalog', group: null, sub: null };
}

export const catHref = (group: string, sub?: string) =>
  '#cat=' + encodeURIComponent(group) + (sub ? '/' + encodeURIComponent(sub) : '');

export function useHash() {
  const [hash, setHash] = useState(location.hash);
  const [nav, setNav] = useState(0);
  useEffect(() => {
    const on = () => {
      setHash(location.hash);
      setNav(n => n + 1);
    };
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  const replace = (h: string) => {
    history.replaceState(null, '', h);
    setHash(h);
  };
  return { hash, nav, replace };
}

export function useMedia(query: string) {
  const [match, setMatch] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const mq = matchMedia(query);
    const on = () => setMatch(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return match;
}
