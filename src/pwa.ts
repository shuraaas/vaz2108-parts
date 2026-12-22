import { useEffect, useState, useSyncExternalStore } from 'react';
import { OFFLINE, asset } from './base';
import { ITEMS, META } from './data';

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

let deferred: InstallEvent | null = null;
const subs = new Set<() => void>();
const emit = () => subs.forEach(f => f());

if (typeof window !== 'undefined') {
  addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferred = e as InstallEvent;
    emit();
  });
  addEventListener('appinstalled', () => {
    deferred = null;
    emit();
  });
}

export const photoUrl = (sheet: number) => asset(`s${sheet}.webp`) + (META.sprites ? `?v=${META.sprites}` : '');

export function setupPwa() {
  if (OFFLINE) return;
  const link = (rel: string, href: string, extra: Record<string, string> = {}) => {
    const el = Object.assign(document.createElement('link'), { rel, href });
    for (const [k, v] of Object.entries(extra)) el.setAttribute(k, v);
    document.head.append(el);
  };
  link('manifest', asset('manifest.webmanifest'));
  link('icon', asset('icon-192.png'), { type: 'image/png' });
  link('apple-touch-icon', asset('apple-touch-icon.png'));
  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    const register = () => navigator.serviceWorker.register(asset('sw.js')).catch(() => {});
    if (document.readyState === 'complete') register();
    else addEventListener('load', register);
    navigator.serviceWorker.ready.then(async reg => {
      await import('./components/ShopsView').catch(() => {});
      const urls = performance.getEntriesByType('resource').map(e => e.name).filter(u => u.includes('/assets/'));
      reg.active?.postMessage({ type: 'cache', urls });
    });
  }
}

export function useInstall() {
  const can = useSyncExternalStore(
    f => (subs.add(f), () => subs.delete(f)),
    () => deferred !== null,
  );
  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    await deferred.userChoice;
    deferred = null;
    emit();
  };
  return { can, install };
}

export function useOnline() {
  const [on, setOn] = useState(() => navigator.onLine);
  useEffect(() => {
    const up = () => setOn(true), down = () => setOn(false);
    addEventListener('online', up);
    addEventListener('offline', down);
    return () => {
      removeEventListener('online', up);
      removeEventListener('offline', down);
    };
  }, []);
  return on;
}

export const SHEETS = Math.max(...ITEMS.map(x => x.sheet)) + 1;
const IMG_CACHE = 'img-v1';

export const canCachePhotos = () => !OFFLINE && typeof caches !== 'undefined' && 'serviceWorker' in navigator && !!navigator.serviceWorker.controller;

export async function cachedPhotos() {
  if (typeof caches === 'undefined') return 0;
  const cache = await caches.open(IMG_CACHE);
  let n = 0;
  for (let s = 0; s < SHEETS; s++) if (await cache.match(photoUrl(s))) n++;
  return n;
}

export async function cacheAllPhotos(progress: (done: number) => void) {
  const cache = await caches.open(IMG_CACHE);
  let done = 0;
  const queue = Array.from({ length: SHEETS }, (_, s) => s);
  const worker = async () => {
    for (let s = queue.shift(); s !== undefined; s = queue.shift()) {
      const url = photoUrl(s);
      if (!(await cache.match(url))) {
        const res = await fetch(url);
        if (!res.ok) throw new Error(url);
        await cache.put(url, res);
      }
      progress(++done);
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
}
