// داخل منصة «كنز الفيزياء» (/physics/app/sw.js) يعمل حافظ المنصة المشفّر نفسه (physics/sw.js)، وخارجها حافظ الملزمة العام أدناه
if (/\/physics\/app\/sw\.js$/.test(self.location.pathname)) importScripts('../sw.js'); else {
// offline cache for the interactive malzama (cache as you browse; refresh in background)
const C = 'malzama-v7';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', './index.html', './manifest.webmanifest', './icon-192.png']))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(C).then(async c => {
    // network first (always the latest version); cached copy only when offline.
    // Pages: ask the server on every open (cache: 'no-cache' = a small "not modified" answer when unchanged). The server sends no
    // expiry, so without this the browser reopens its stored copy of a page for hours after it changed (10% of the file's age),
    // and inside the installed app there is no reload button. Tests: physics/tools/tests/bookfresh.test.js
    const nav = r.mode === 'navigate';
    // if a browser refuses the no-cache variant, fall back to the plain request (then to the stored copy when offline)
    const net = () => { if (!nav) return fetch(r); try { return fetch(r, { cache: 'no-cache' }).catch(() => fetch(r)); } catch (x) { return fetch(r); } };
    try {
      const res = await net();
      // one stored copy per page: links may carry a version stamp (?b=…) or other queries (hw/?book=h1)
      if (res && res.ok) c.put(nav ? r.url.split('#')[0].split('?')[0] : r, res.clone());
      return res;
    }
    catch (err) { const hit = await c.match(r, { ignoreSearch: true }); if (hit) return hit; throw err; }
  }));
});
}
