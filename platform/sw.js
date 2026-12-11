// تخزين واجهة المنصة للعمل بإنترنت ضعيف. البيانات (الدرجات والحسابات) لا تُخزَّن هنا.
const V = "platform-v14";
const CORE = ["./", "index.html", "app.css", "app.js", "api.js", "config.js", "logo.png", "fahm-96.png", "fahm-512.png", "content/index.json"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/server/")) return;
  // الشبكة أولاً، ثم النسخة المخزنة عند انقطاع الإنترنت
  e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(V).then((ca) => ca.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
