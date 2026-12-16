/* EXACT · Quadro de Casos — service worker simples: deixa instalar como app e abre a última versão salva se a internet cair. Nunca guarda dados do servidor. */
const CACHE = 'exact-quadro-v2';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;   // API do Google e outros sites: direto pela internet
  e.respondWith(fetch(r, {cache: 'no-cache'}).then(resp => { if (resp.ok) { const c = resp.clone(); caches.open(CACHE).then(x => x.put(r, c)); } return resp; })
    .catch(() => caches.match(r, {ignoreSearch: true})));
});
