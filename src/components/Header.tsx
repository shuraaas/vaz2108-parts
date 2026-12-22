import { forwardRef } from 'react';
import { Link } from 'react-router';
import { LayoutGridIcon, ListChecksIcon, MapPinIcon, ScaleIcon, SearchIcon, WrenchIcon, XIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ThemeSwitch } from '../theme';
import { InstallButton, OfflineBadge } from './Offline';

export type Page = 'catalog' | 'compare' | 'shops' | 'log' | 'list';

type Props = { page: Page; q: string; setQ: (q: string) => void; due: number; basket: number };

const NAV: [Page, string, string, typeof ScaleIcon][] = [
  ['catalog', '/', 'Каталог', LayoutGridIcon],
  ['compare', '/compare', 'Сравнение', ScaleIcon],
  ['shops', '/shops', 'Магазины', MapPinIcon],
  ['log', '/log', 'Журнал ТО', WrenchIcon],
  ['list', '/list', 'Список', ListChecksIcon],
];

const Dot = ({ n, className }: { n: number; className?: string }) =>
  n > 0 ? <span className={cn('grid h-[18px] min-w-[18px] place-items-center rounded-full px-1 text-[11px] leading-none font-semibold tabular-nums', className)}>{n}</span> : null;

export const Header = forwardRef<HTMLElement, Props>(function Header({ page, q, setQ, due, basket }, ref) {
  return (
    <header ref={ref} id="tools" className="topbar no-print sticky top-0 z-30">
      <div className="mx-auto flex h-14 max-w-[1240px] items-center gap-2 px-3 sm:gap-3 sm:px-5 lg:h-16">
        <Link to="/" className="flex flex-none items-center gap-2 font-heading font-bold" aria-label="Запчасти для ВАЗ 2108, главная">
          <span className="grid h-9 place-items-center rounded-lg bg-primary px-2 text-[15px] leading-none tracking-tight text-primary-foreground">2108</span>
          <span className="leading-tight max-md:hidden">Запчасти<br /><span className="text-xs font-medium text-muted-foreground">Челябинск</span></span>
        </Link>
        <form role="search" className="relative min-w-0 flex-1" onSubmit={e => { e.preventDefault(); (document.activeElement as HTMLElement | null)?.blur(); }}>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={q}
            onChange={e => setQ(e.target.value)}
            enterKeyHint="search"
            placeholder="Поиск: амортизатор, ШРУС, фара…"
            aria-label="Поиск по каталогу"
            className="h-10 w-full rounded-full border bg-muted/50 pr-9 pl-9 text-base text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary [&::-webkit-search-cancel-button]:hidden"
          />
          {q && (
            <button type="button" onClick={() => setQ('')} aria-label="Очистить поиск" className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-muted">
              <XIcon className="size-4" />
            </button>
          )}
        </form>
        <nav className="flex items-center gap-1 max-lg:hidden">
          {NAV.slice(1, 4).map(([p, href, label]) => (
            <Link key={p} to={href} aria-current={page === p ? 'page' : undefined} className={cn('inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground', page === p && 'bg-muted text-foreground')}>
              {label}{p === 'log' && <Dot n={due} className="bg-warn text-white" />}
            </Link>
          ))}
        </nav>
        <InstallButton />
        <Link to="/list" aria-label={`Мой список${basket ? `: ${basket}` : ''}`} aria-current={page === 'list' ? 'page' : undefined} className={cn('relative inline-flex h-10 flex-none items-center gap-2 rounded-full px-2.5 text-sm transition-colors hover:bg-muted max-lg:hidden', page === 'list' && 'bg-muted')}>
          <ListChecksIcon className="size-5" />
          <span className="max-xl:hidden">Мой список</span>
          <Dot n={basket} className="bg-primary text-primary-foreground" />
        </Link>
        <ThemeSwitch tone="light" className="max-xl:hidden" />
      </div>
      <OfflineBadge />
    </header>
  );
});

export function BottomNav({ page, due, basket }: { page: Page; due: number; basket: number }) {
  return (
    <nav aria-label="Разделы" className="no-print fixed inset-x-0 bottom-0 z-30 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      <div className="grid grid-cols-5">
        {NAV.map(([p, href, label, Icon]) => {
          const n = p === 'log' ? due : p === 'list' ? basket : 0;
          return (
            <Link key={p} to={href} aria-current={page === p ? 'page' : undefined} className={cn('relative flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] text-muted-foreground transition-colors', page === p && 'text-foreground')}>
              <span className="relative">
                <Icon className="size-[22px]" />
                <Dot n={n} className={cn('absolute -top-1.5 left-3.5', p === 'log' ? 'bg-warn text-white' : 'bg-primary text-primary-foreground')} />
              </span>
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
