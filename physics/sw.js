// الحفظ في الهاتف لـ«كنز الفيزياء» (المنصة والملزمة التفاعلية وملزمتا الواجبات).
// - بعد أول فتح يُحفظ كل ملف في ذاكرة التطبيق (Cache «kanz-enc») مشفّراً AES-GCM بمفتاح حساب الطالب (من الخادم: ckey).
//   المفتاح في IndexedDB «kanz-off» مفتاحاً لا يُستخرج (non-extractable): يفكّ التطبيق به ولا يُقرأ منه. نسخ الملفات خارج التطبيق لا يفيد.
// - الفتح من الذاكرة فوراً (بلا انتظار الشبكة)، ثم يُسأل الخادم في الخلفية سؤالاً صغيراً (If-None-Match / If-Modified-Since):
//   لا يُنزَّل إلا ما تغيّر. وطلب يحمل بصمة نسخة جديدة (?v=) يُسأل عنه الخادم قبل العرض.
// - بلا حساب (زائر أو قبل الدخول) لا يُحفظ شيء: كل طلب يذهب إلى الشبكة كما هو. الخروج يمسح المفتاح والملفات (app.js).
// يعمل في نطاق /physics/ ، وفي /physics/app/ (صفحات الملزمة تسجّل app/sw.js الذي يستورد هذا الملف هناك).
// الفحوص: tools/tests/offline.test.js
const EC = 'kanz-enc', ROOT = self.location.pathname.replace(/(app\/)?sw\.js$/, '');
const AGE_V = 10 * 60e3, AGE_NOV = 12 * 3600e3; // أقل مدة بين سؤالين للخادم عن الملف نفسه (مع بصمة تحقق، وبلاها)
const PASS = /\/(server\/|ver\.json|classroom\/)/; // لا يُحفظ: الخادم، وبصمة النسخة، ونسخة الصف

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.delete('malzama-v7').then(() => self.clients.claim())));
// الإشعارات (server/api.php push_send): العنوان والنص، والنقر يفتح الصفحة المطلوبة في التطبيق (أو نافذته المفتوحة)
self.addEventListener('push', (e) => { let m = {}; try { m = e.data ? e.data.json() : {}; } catch (x) { m = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(m.title || 'كنز الفيزياء', { body: m.body || '', tag: m.tag, icon: ROOT + 'icon-192.png', badge: ROOT + 'icon-192.png', dir: 'rtl', lang: 'ar', data: { url: ROOT + 'index.html' + (m.url || '#/home') } })); });
self.addEventListener('notificationclick', (e) => { e.notification.close(); const url = (e.notification.data && e.notification.data.url) || ROOT;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => { const w = l.find((c) => c.url.startsWith(location.origin + ROOT));
    if (w) return w.navigate(url).then((c) => (c || w).focus()).catch(() => w.focus()); return self.clients.openWindow(url); })); });
self.addEventListener('message', (e) => { if (e.data && e.data.t === 'key') KEY = null, keyAt = 0; });

let KEY = null, keyAt = 0;
function idb() { return new Promise((ok, no) => { const r = indexedDB.open('kanz-off', 1); r.onupgradeneeded = () => r.result.createObjectStore('k'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); }
async function key() {
  if (Date.now() - keyAt < 3000) return KEY;
  try { const db = await idb(); KEY = await new Promise((ok) => { const q = db.transaction('k').objectStore('k').get('key'); q.onsuccess = () => ok(q.result ? q.result.key : null); q.onerror = () => ok(null); }); db.close(); }
  catch (e) { KEY = null; }
  keyAt = Date.now(); return KEY;
}

self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(ROOT) || PASS.test(u.pathname.slice(ROOT.length - 1)) || r.headers.has('range') || r.headers.has('authorization')) return;
  e.respondWith(handle(e, r, u));
});

async function handle(e, r, u) {
  const k = await key(); if (!k) return fetch(r);
  const ck = u.origin + u.pathname, want = u.searchParams.get('v') || '';
  const c = await caches.open(EC), hit = await c.match(ck);
  if (hit) {
    if (want && hit.headers.get('x-v') !== want) { // صفحة أحدث تطلب نسخة جديدة من الملف: يُسأل الخادم الآن
      const res = await refresh(c, ck, r, hit, k, want).catch(() => null); if (res) return res;
    } else e.waitUntil(stale(hit, r.mode === 'navigate') ? refresh(c, ck, r, hit, k, want).catch(() => {}) : Promise.resolve());
    const out = await open(hit, k); if (out) return out;
    await c.delete(ck); // مفتاح آخر (حساب آخر): يُهمل المحفوظ
  }
  const res = await fetch(r);
  if (res.status === 200 && res.type === 'basic') e.waitUntil(put(c, ck, res.clone(), k, want).catch(() => {}));
  return res;
}
function stale(hit, nav) { const at = +hit.headers.get('x-at') || 0, v = hit.headers.get('x-etag') || hit.headers.get('x-lm');
  return Date.now() - at > (nav ? 30e3 : v ? AGE_V : AGE_NOV); }
// يسأل الخادم: لم يتغير (304) فتُجدَّد علامة الوقت، أو تغيّر فتُحفظ النسخة الجديدة وتُعاد
async function refresh(c, ck, r, hit, k, want) {
  const h = {}; if (hit.headers.get('x-etag')) h['If-None-Match'] = hit.headers.get('x-etag'); if (hit.headers.get('x-lm')) h['If-Modified-Since'] = hit.headers.get('x-lm');
  const res = await fetch(r.url, { headers: h, cache: 'no-store', credentials: 'same-origin' });
  if (res.status === 304) { const m = new Headers(hit.headers); m.set('x-at', String(Date.now())); if (want) m.set('x-v', want);
    await c.put(ck, new Response(await hit.clone().arrayBuffer(), { headers: m })); return open(hit, k); }
  if (res.status === 200) { await put(c, ck, res.clone(), k, want); return res; }
  return null;
}
async function put(c, ck, res, k, want) {
  const buf = await res.arrayBuffer(), iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, buf)), body = new Uint8Array(12 + ct.length); body.set(iv); body.set(ct, 12);
  const m = { 'x-type': res.headers.get('content-type') || 'application/octet-stream', 'x-at': String(Date.now()), 'x-v': want };
  if (res.headers.get('etag')) m['x-etag'] = res.headers.get('etag'); if (res.headers.get('last-modified')) m['x-lm'] = res.headers.get('last-modified');
  await c.put(ck, new Response(body, { headers: m }));
}
async function open(hit, k) {
  try { const b = new Uint8Array(await hit.clone().arrayBuffer());
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, k, b.slice(12));
    return new Response(plain, { status: 200, headers: { 'Content-Type': hit.headers.get('x-type') || 'application/octet-stream' } }); }
  catch (e) { return null; }
}
