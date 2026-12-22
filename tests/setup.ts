import { readFileSync } from 'node:fs';

const real = globalThis.fetch;
globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
  const url = String(input instanceof Request ? input.url : input);
  if (/catalog\.json(\?|$)/.test(url)) return new Response(readFileSync(new URL('../src/catalog.json', import.meta.url)));
  return real(input, init);
}) as typeof fetch;
