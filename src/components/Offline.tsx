import { useEffect, useState } from 'react';
import { DownloadIcon, WifiOffIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { META, fmtDate } from '../data';
import { SHEETS, cacheAllPhotos, cachedPhotos, canCachePhotos, useInstall, useOnline } from '../pwa';

export function InstallButton() {
  const { can, install } = useInstall();
  if (!can) return null;
  return (
    <button
      type="button"
      onClick={install}
      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 text-[15px] text-white/80 backdrop-blur transition-colors hover:border-white/35 hover:text-white"
    >
      <DownloadIcon className="size-4" />Установить
    </button>
  );
}

export function OfflineBadge() {
  const online = useOnline();
  if (online) return null;
  return (
    <span role="status" className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-warn px-4 text-sm font-medium text-white">
      <WifiOffIcon className="size-4" />Нет сети · цены на {fmtDate(META.updated)}
    </span>
  );
}

export function OfflinePhotos() {
  const [have, setHave] = useState<number | null>(null);
  const [busy, setBusy] = useState<number | null>(null);
  const [err, setErr] = useState(false);
  const ready = canCachePhotos();

  useEffect(() => {
    if (ready) cachedPhotos().then(setHave);
  }, [ready]);

  if (!ready) return null;
  const all = have === SHEETS;

  const run = async () => {
    setErr(false);
    setBusy(0);
    try {
      await cacheAllPhotos(setBusy);
    } catch {
      setErr(true);
    }
    setBusy(null);
    setHave(await cachedPhotos());
  };

  return (
    <p className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1.5">
      <span>
        Сайт работает без интернета: каталог, цены, список и журнал открываются без сети.{' '}
        {all ? 'Все фото тоже сохранены.' : 'Фото — только те, что вы уже открывали.'}
      </span>
      {!all && (
        <Button variant="outline" size="sm" disabled={busy !== null} onClick={run}>
          <DownloadIcon />
          {busy !== null ? `Сохраняю фото: ${Math.round((busy / SHEETS) * 100)}%` : 'Сохранить все фото (≈7 МБ)'}
        </Button>
      )}
      {err && <span className="text-destructive">Не все фото скачались, попробуйте ещё раз.</span>}
    </p>
  );
}
