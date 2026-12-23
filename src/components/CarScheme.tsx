import { Suspense, lazy, useEffect, useState, useSyncExternalStore } from 'react';

function Unavailable({ onFail }: { onFail: () => void }) {
  useEffect(onFail, []);
  return null;
}

const Car3D = lazy(() => import('./Car3D').catch(() => ({ default: Unavailable as unknown as typeof import('./Car3D').default })));

const ROOMY = '(min-width: 768px) and (any-pointer: fine)';
const watchRoomy = (f: () => void) => {
  const m = matchMedia(ROOMY);
  m.addEventListener('change', f);
  return () => m.removeEventListener('change', f);
};
const useRoomy = () => useSyncExternalStore(watchRoomy, () => matchMedia(ROOMY).matches);

const loading = (
  <div role="status">
    <p className="flex h-[38px] items-center text-sm text-muted-foreground">Загружаем модель…</p>
    <div className="my-2 h-[min(56vw,480px)] animate-pulse rounded-lg bg-muted/50" />
    <div className="h-16" />
  </div>
);

export function CarScheme({ countOf }: { countOf: (group: string, sub?: string) => number }) {
  const [failed, setFailed] = useState(false);
  const roomy = useRoomy();
  if (!roomy) return null;
  return (
    <section aria-label="Модель машины" className="mb-4 rounded-xl border bg-card p-3 sm:p-4">
      {failed ? (
        <p role="status" className="text-center text-sm text-muted-foreground">Не удалось показать 3D-модель. Выберите раздел ниже.</p>
      ) : (
        <Suspense fallback={loading}>
          <Car3D countOf={countOf} onFail={() => setFailed(true)} />
        </Suspense>
      )}
    </section>
  );
}
