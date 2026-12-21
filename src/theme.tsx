import { useEffect, useState } from 'react';
import { MonitorIcon, MoonIcon, SunIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export type Theme = 'light' | 'dark' | 'system';

const KEY = 'vaz2108-theme';
const media = matchMedia('(prefers-color-scheme: dark)');

const read = (): Theme => {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'light' || v === 'dark' ? v : 'system';
  } catch {
    return 'system';
  }
};

export function applyTheme(t: Theme = read()) {
  document.documentElement.classList.toggle('dark', t === 'dark' || (t === 'system' && media.matches));
}

media.addEventListener('change', () => applyTheme());

const OPTIONS: [Theme, string, typeof SunIcon][] = [
  ['light', 'Светлая тема', SunIcon],
  ['system', 'Как в системе', MonitorIcon],
  ['dark', 'Тёмная тема', MoonIcon],
];

export function ThemeSwitch({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>(read);

  useEffect(() => {
    try {
      if (theme === 'system') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, theme);
    } catch {}
    applyTheme(theme);
  }, [theme]);

  return (
    <div role="radiogroup" aria-label="Тема оформления" className={cn('inline-flex rounded-full border border-white/15 bg-white/5 p-0.5', className)}>
      {OPTIONS.map(([v, label, Icon]) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={theme === v}
          aria-label={label}
          title={label}
          onClick={() => setTheme(v)}
          className={cn(
            'grid size-8 place-items-center rounded-full text-white/60 transition-colors outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-primary',
            theme === v && 'bg-white/15 text-white',
          )}
        >
          <Icon className="size-4" />
        </button>
      ))}
    </div>
  );
}
