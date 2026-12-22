const CORE = 'core-v2';
const ASSETS = 'assets-v1';
const IMG = 'img-v1';
const SCOPE = self.registration.scope;
const PRECACHE = ['', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'].map(f => SCOPE + f);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CORE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => ![CORE, ASSETS, IMG].includes(k)).map(k => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const isHtml = r => (r.headers.get('content-type') || '').includes('text/html');
const stem = url => new URL(url).pathname.replace(/-[\w-]{8}(\.\w+)$/, '$1');

async function page(request) {
  const cache = await caches.open(CORE);
  try {
    const res = await Promise.race([
      fetch(request),
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 5000)),
    ]);
    if ((res.ok || res.status === 404) && isHtml(res)) {
      await cache.put(SCOPE, new Response(await res.clone().blob(), { status: 200, headers: res.headers }));
    }
    return res;
  } catch {
    return (await cache.match(SCOPE)) || Response.error();
  }
}

async function putAsset(cache, url, res) {
  const s = stem(url);
  for (const old of await cache.keys()) if (old.url !== url && stem(old.url) === s) await cache.delete(old);
  await cache.put(url, res);
}

async function hashed(request) {
  const cache = await caches.open(ASSETS);
  const hit = await cache.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) await putAsset(cache, request.url, res.clone());
  return res;
}

async function image(request) {
  const cache = await caches.open(IMG);
  const hit = await cache.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) cache.put(request, res.clone());
  return res;
}

async function other(request) {
  const cache = await caches.open(CORE);
  const hit = await cache.match(request, { ignoreSearch: true });
  const net = fetch(request).then(res => {
    if (res.ok) cache.put(request, res.clone());
    return res;
  }).catch(() => hit);
  return hit || net;
}

self.addEventListener('message', e => {
  if (e.data?.type !== 'cache') return;
  e.waitUntil(caches.open(ASSETS).then(async cache => {
    for (const url of e.data.urls) {
      if (!url.startsWith(SCOPE + 'assets/') || (await cache.match(url))) continue;
      const res = await fetch(url).catch(() => null);
      if (res?.ok) await putAsset(cache, url, res);
    }
  }));
});

self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET' || !request.url.startsWith(SCOPE)) return;
  if (request.mode === 'navigate') e.respondWith(page(request));
  else if (request.url.startsWith(SCOPE + 'assets/')) e.respondWith(hashed(request));
  else if (/\.webp(\?|$)/.test(request.url)) e.respondWith(image(request));
  else e.respondWith(other(request));
});
