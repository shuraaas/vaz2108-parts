import { fmt } from '../data';
import { catHref } from '../route';

export type TreeGroup = { name: string; total: number; subs: [string, number][] };

type Props = {
  groups: TreeGroup[];
  total: number;
  group: string;
  sub: string | null;
  open: Set<string>;
  onToggle: (name: string) => void;
  onAll: (open: boolean) => void;
};

const Chevron = () => (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Tree({ groups, total, group, sub, open, onToggle, onAll }: Props) {
  return (
    <nav id="tree" aria-label="Категории и подкатегории">
      <div className="tall">
        <button type="button" onClick={() => onAll(true)}>Раскрыть все</button>
        <button type="button" onClick={() => onAll(false)}>Свернуть все</button>
      </div>
      <a href="#all" className={group === '' ? 'on' : ''}>
        Все категории<em>{fmt(total)}</em>
      </a>
      {groups.map((g, i) => {
        const cur = g.name === group;
        const op = open.has(g.name);
        return (
          <div key={g.name} className={['tg', op && 'open', cur && 'cur'].filter(Boolean).join(' ')}>
            <div className="th">
              <button
                type="button"
                className="tb"
                aria-expanded={op}
                aria-controls={`tu${i}`}
                aria-label={`${op ? 'Свернуть' : 'Раскрыть'} ${g.name}`}
                onClick={() => onToggle(g.name)}
              >
                <Chevron />
              </button>
              <a href={catHref(g.name)} className={cur && !sub ? 'on' : ''} aria-current={cur || undefined}>
                {g.name}<em>{fmt(g.total)}</em>
              </a>
            </div>
            <ul id={`tu${i}`}>
              {g.subs.map(([name, n]) => (
                <li key={name}>
                  <a href={catHref(g.name, name)} className={cur && sub === name ? 'on' : ''}>
                    {name}<em>{n}</em>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}
