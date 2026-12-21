import { ChevronRightIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';
import { fmt } from '../data';
import { Link } from 'react-router';
import { ALL, catHref } from '../route';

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

const link = 'flex min-h-9 items-center justify-between gap-2.5 rounded-md px-2.5 py-1.5 text-sm leading-tight hover:bg-muted';
const on = 'bg-primary/12 text-primary hover:bg-primary/18 shadow-[inset_3px_0_0] shadow-primary';
const Count = ({ n, active }: { n: number; active?: boolean }) => (
  <em className={cn('flex-none text-xs not-italic tabular-nums', active ? 'text-primary' : 'text-muted-foreground')}>{fmt(n)}</em>
);

export function Tree({ groups, total, group, sub, open, onToggle, onAll }: Props) {
  return (
    <nav aria-label="Категории и подкатегории" className="grid gap-0.5">
      <div className="flex gap-1.5 px-1 pb-2">
        <Button variant="outline" size="sm" className="flex-1" onClick={() => onAll(true)}>Раскрыть все</Button>
        <Button variant="outline" size="sm" className="flex-1" onClick={() => onAll(false)}>Свернуть все</Button>
      </div>
      <Link to={ALL} className={cn(link, 'font-semibold', group === '' && on)}>
        Все категории<Count n={total} active={group === ''} />
      </Link>
      {groups.map(g => {
        const cur = g.name === group;
        const active = cur && !sub;
        return (
          <Collapsible key={g.name} open={open.has(g.name)} onOpenChange={() => onToggle(g.name)}>
            <div className="flex items-center gap-0.5">
              <CollapsibleTrigger
                render={<Button variant="ghost" size="icon" className="group/tr text-muted-foreground" />}
                aria-label={`${open.has(g.name) ? 'Свернуть' : 'Раскрыть'} ${g.name}`}
              >
                <ChevronRightIcon className="transition-transform group-data-panel-open/tr:rotate-90" />
              </CollapsibleTrigger>
              <Link
                to={catHref(g.name)}
                className={cn(link, 'flex-1 font-semibold', active ? on : cur && 'text-primary')}
                aria-current={cur || undefined}
              >
                {g.name}<Count n={g.total} active={active} />
              </Link>
            </div>
            <CollapsibleContent>
              <ul className="my-0.5 mb-2 ml-4 border-l-2 pl-2">
                {g.subs.map(([name, n]) => {
                  const a = cur && sub === name;
                  return (
                    <li key={name}>
                      <Link to={catHref(g.name, name)} className={cn(link, 'min-h-8 text-[13px]', a && on)}>
                        {name}<Count n={n} active={a} />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </CollapsibleContent>
          </Collapsible>
        );
      })}
    </nav>
  );
}
