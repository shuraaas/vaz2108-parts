import { ITEMS, MATCH_OF, type Item } from './data';
import { normalize, stem } from './search';

const STOP = new Set(['ваз', 'лада', 'lada', 'для', 'комплект', 'шт', 'передний', 'задний', 'левый', 'правый', 'оригинал', 'автоваз', 'нового', 'образца', 'сборе']);

export const stems = (name: string) =>
  new Set(normalize(name).split(' ').filter(w => w.length >= 4 && !/\d/.test(w) && !STOP.has(w)).map(stem));

const BY_SUB = new Map<string, Item[]>();
for (const x of ITEMS) {
  const k = x.group + '|' + x.sub;
  (BY_SUB.get(k) ?? BY_SUB.set(k, []).get(k)!).push(x);
}

export function related(item: Item, limit = 6): Item[] {
  const mine = stems(item.name);
  const twins = new Set(MATCH_OF.get(item.i) ?? [item.i]);
  const seen = new Set<string>();
  return (BY_SUB.get(item.group + '|' + item.sub) ?? [])
    .filter(x => !twins.has(x.i))
    .map(x => {
      let s = 0;
      for (const t of stems(x.name)) if (mine.has(t)) s++;
      return { x, s };
    })
    .filter(r => r.s > 0)
    .sort((a, b) => b.s - a.s || a.x.price - b.x.price)
    .filter(r => {
      const k = normalize(r.x.name);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .slice(0, limit)
    .map(r => r.x);
}
