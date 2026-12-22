import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { ITEMS } from './data';

export type Route =
  | { view: 'compare' }
  | { view: 'log' }
  | { view: 'shops' }
  | { view: 'list'; share: string | null }
  | { view: 'catalog'; group: string | null; sub: string | null };

const TR: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm',
  н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sch',
  ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
};

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[а-яё]/g, c => TR[c] ?? '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'x';

function uniqueSlugs(names: Iterable<string>) {
  const toSlug = new Map<string, string>(), toName = new Map<string, string>();
  for (const n of names) {
    const base = slugify(n);
    let s = base;
    for (let k = 2; toName.has(s); k++) s = `${base}-${k}`;
    toSlug.set(n, s);
    toName.set(s, n);
  }
  return { toSlug, toName };
}

const subNames = new Map<string, Set<string>>();
for (const x of ITEMS) (subNames.get(x.group) ?? subNames.set(x.group, new Set()).get(x.group)!).add(x.sub);
const GROUPS = uniqueSlugs([...subNames.keys()].sort());
const SUBS = new Map([...subNames].map(([g, s]) => [g, uniqueSlugs([...s].sort())]));

export const ALL = '/catalog';

export const catHref = (group: string, sub?: string) =>
  `${ALL}/${GROUPS.toSlug.get(group) ?? slugify(group)}` + (sub ? `/${SUBS.get(group)?.toSlug.get(sub) ?? slugify(sub)}` : '');

export function parsePath(pathname: string, search: string): Route {
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] === 'compare') return { view: 'compare' };
  if (parts[0] === 'log') return { view: 'log' };
  if (parts[0] === 'shops') return { view: 'shops' };
  if (parts[0] === 'list') return { view: 'list', share: new URLSearchParams(search).get('share') };
  if (parts[0] !== 'catalog') return { view: 'catalog', group: null, sub: null };
  if (!parts[1]) return { view: 'catalog', group: '', sub: null };
  const group = GROUPS.toName.get(parts[1]);
  if (!group) return { view: 'catalog', group: '', sub: null };
  return { view: 'catalog', group, sub: (parts[2] && SUBS.get(group)?.toName.get(parts[2])) || null };
}

const decode = (s: string) => {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
};

export function legacyPath(hash: string): string | null {
  if (hash === '#compare') return '/compare';
  if (hash === '#list') return '/list';
  if (hash.startsWith('#list=')) return '/list?share=' + hash.slice(6);
  if (hash === '#all') return ALL;
  if (hash.startsWith('#cat=')) {
    const [group, sub] = hash.slice(5).split('/').map(decode);
    return catHref(group, sub || undefined);
  }
  return null;
}

const withoutItem = (search: string) => {
  const sp = new URLSearchParams(search);
  const item = sp.get('item');
  sp.delete('item');
  return { base: sp.toString(), item };
};

export function useRoute() {
  const location = useLocation();
  const navigate = useNavigate();
  const { base, item } = withoutItem(location.search);
  const page = location.pathname + '?' + base;
  const last = useRef({ page, item, key: location.key });
  if (last.current.page !== page || last.current.item === item) last.current = { page, item, key: location.key };
  else last.current = { ...last.current, item };
  return {
    route: parsePath(location.pathname, '?' + base),
    nav: last.current.key,
    replace: (to: string) => navigate(to, { replace: true }),
  };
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
