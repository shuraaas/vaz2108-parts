import { useEffect, useState } from 'react';
import { ArrowUpIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function ScrollTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const on = () => setShown(scrollY > innerHeight * 0.8);
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <Button
      size="icon"
      aria-label="Наверх"
      title="Наверх"
      tabIndex={shown ? 0 : -1}
      aria-hidden={!shown}
      onClick={() => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}
      className={cn(
        'no-print fixed right-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-20 lg:right-5 lg:bottom-5 size-12 rounded-full shadow-lg shadow-primary/30 transition-all duration-200 [&_svg:not([class*=size-])]:size-5',
        shown ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <ArrowUpIcon />
    </Button>
  );
}
