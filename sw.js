/* EXACT · Quadro de Casos — service worker simples: deixa instalar como app e abre a última versão salva se a internet cair. Nunca guarda dados do servidor. */
const CACHE = 'exact-quadro-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;   // API do Google e outros sites: direto pela internet
  e.respondWith(fetch(r).then(resp => { if (resp.ok) { const c = resp.clone(); caches.open(CACHE).then(x => x.put(r, c)); } return resp; })
    .catch(() => caches.match(r, {ignoreSearch: true})));
});
