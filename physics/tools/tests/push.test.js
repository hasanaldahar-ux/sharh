// الإشعارات (الأستاذ 2026-12-15: «تفعيل الإشعارات تلقائي ليصل إليه»): إشعارات الويب (Web Push) من خادم المنصة نفسه، بلا خدمة خارجية مدفوعة.
// الخادم يوقّع بمفتاح VAPID ويشفّر كل إشعار (aes128gcm) لجهاز الطالب وحده. المتصفح يشترط أن يضغط الطالب «سماح» مرة واحدة،
// وبعدها يتجدد الاشتراك تلقائياً كلما فتح التطبيق. هنا خدمة إشعارات مزيفة على 127.0.0.1 تفك التشفير كما يفعل الهاتف.
const assert = require('assert'), http = require('http'), crypto = require('crypto');
const { phpServer, norm } = require('./helpers.js');
const b64u = (b) => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = (s) => Buffer.from(String(s).replace(/-/g, '+').replace(/_/g, '/'), 'base64');

// خدمة إشعارات مزيفة: تستقبل الإشعارات، ولكل «جهاز» مفاتيحه، وتفك التشفير وتتحقق من توقيع VAPID
async function pushService() {
  const got = [], gone = new Set();
  const srv = http.createServer((req, res) => { const ch = []; req.on('data', (c) => ch.push(c)); req.on('end', () => {
    const id = req.url.split('/').pop(); got.push({ id, headers: req.headers, body: Buffer.concat(ch) });
    res.writeHead(gone.has(id) ? 410 : 201); res.end(); }); });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + srv.address().port;
  const device = (id) => { const ec = crypto.createECDH('prime256v1'); ec.generateKeys(); const auth = crypto.randomBytes(16);
    return { id, ec, auth, sub: { endpoint: base + '/push/' + id, keys: { p256dh: b64u(ec.getPublicKey()), auth: b64u(auth) } } }; };
  const open = (d, body) => { // RFC 8291
    const salt = body.subarray(0, 16), idlen = body[20], keyid = body.subarray(21, 21 + idlen), ct = body.subarray(21 + idlen);
    const shared = d.ec.computeSecret(keyid);
    const ikm = Buffer.from(crypto.hkdfSync('sha256', shared, d.auth, Buffer.concat([Buffer.from('WebPush: info\0'), d.ec.getPublicKey(), keyid]), 32));
    const cek = Buffer.from(crypto.hkdfSync('sha256', ikm, salt, Buffer.from('Content-Encoding: aes128gcm\0'), 16));
    const nonce = Buffer.from(crypto.hkdfSync('sha256', ikm, salt, Buffer.from('Content-Encoding: nonce\0'), 12));
    const dc = crypto.createDecipheriv('aes-128-gcm', cek, nonce); dc.setAuthTag(ct.subarray(ct.length - 16));
    let pt = Buffer.concat([dc.update(ct.subarray(0, ct.length - 16)), dc.final()]); let e = pt.length - 1; while (e >= 0 && pt[e] === 0) e--;
    assert.strictEqual(pt[e], 2, 'فاصل السجل الأخير'); return JSON.parse(pt.subarray(0, e).toString('utf8'));
  };
  const vapid = (h, key) => { const m = /^vapid t=([^,]+),\s*k=(.+)$/.exec(h.authorization || ''); assert.ok(m, 'ترويسة vapid'); assert.strictEqual(m[2], key);
    const [hd, cl, sg] = m[1].split('.'), pub = unb64u(key);
    const k = crypto.createPublicKey({ key: { kty: 'EC', crv: 'P-256', x: b64u(pub.subarray(1, 33)), y: b64u(pub.subarray(33)) }, format: 'jwk' });
    assert.ok(crypto.verify('sha256', Buffer.from(hd + '.' + cl), { key: k, dsaEncoding: 'ieee-p1363' }, unb64u(sg)), 'توقيع VAPID صحيح');
    const c = JSON.parse(unb64u(cl)); assert.strictEqual(c.aud, base); assert.ok(c.exp > Date.now() / 1000 && c.exp <= Date.now() / 1000 + 86400); assert.ok(/^(mailto:|https:)/.test(c.sub)); return c; };
  return { base, got, gone, device, open, vapid, close: () => new Promise((r) => srv.close(r)) };
}
const S = (name, fn) => test('الإشعارات (الخادم): ' + name, async () => { const ps = await pushService(); const srv = await phpServer({ cfg: "'push_hosts' => ['127.0.0.1']" });
  try { await fn(srv, ps); } finally { await srv.stop(); await ps.close(); } });

S('مفتاح VAPID عام ثابت (٦٥ بايت)، والاشتراك يحتاج حساباً ولا يقبل إلا خدمات الإشعارات المعروفة', async (srv, ps) => {
  const k1 = (await srv.api('push_key')).key, k2 = (await srv.api('push_key')).key;
  assert.strictEqual(k1, k2); assert.strictEqual(unb64u(k1).length, 65); assert.strictEqual(unb64u(k1)[0], 4);
  const d = ps.device('a'), tok = await srv.student();
  await assert.rejects(srv.api('push_sub', d.sub), (e) => e.status === 401);
  await assert.rejects(srv.api('push_sub', Object.assign({}, d.sub, { endpoint: 'https://evil.example.com/x' }), tok), /خدمة/);
  await assert.rejects(srv.api('push_sub', Object.assign({}, d.sub, { keys: { p256dh: 'abc', auth: d.sub.keys.auth } }), tok), /مفاتيح/);
  await srv.api('push_sub', d.sub, tok); await srv.api('push_sub', d.sub, tok); // التكرار لا يضيف صفاً
  assert.strictEqual(srv.sql('SELECT COUNT(*) n FROM push_subs')[0].n, 1);
  await srv.api('push_unsub', { endpoint: d.sub.endpoint }, tok); assert.strictEqual(srv.sql('SELECT COUNT(*) n FROM push_subs')[0].n, 0);
});

S('الأستاذ يرسل إشعاراً: يصل مشفّراً موقّعاً إلى كل جهاز، والطالب لا يرسل، والجهاز الملغى (410) يُحذف', async (srv, ps) => {
  const T = await srv.teacher(), key = (await srv.api('push_key')).key, a = ps.device('a'), b = ps.device('b');
  await srv.api('push_sub', a.sub, await srv.student('علي حسن كاظم')); await srv.api('push_sub', b.sub, await srv.student('زينب علي جاسم'));
  await assert.rejects(srv.api('push_send', { title: 'x', body: 'y' }, await srv.student('كرار محمد جاسم')), (e) => e.status === 403);
  await assert.rejects(srv.api('push_send', { title: '', body: '' }, T), /نص/);
  ps.gone.add('b');
  const r = await srv.api('push_send', { title: 'امتحان الفصل الثالث', body: 'غداً الساعة التاسعة', url: '#/exams', to: 'all' }, T);
  assert.deepStrictEqual([r.sent, r.failed], [1, 1]);
  const m = ps.got.find((g) => g.id === 'a'); assert.ok(m, 'وصل إلى الجهاز الأول');
  assert.strictEqual(m.headers['content-encoding'], 'aes128gcm'); assert.ok(+m.headers.ttl > 0);
  ps.vapid(m.headers, key);
  const p = ps.open(a, m.body); assert.strictEqual(p.title, 'امتحان الفصل الثالث'); assert.strictEqual(p.body, 'غداً الساعة التاسعة'); assert.strictEqual(p.url, '#/exams');
  assert.ok(!m.body.includes(Buffer.from('امتحان')), 'النص مشفّر');
  assert.strictEqual(srv.sql("SELECT COUNT(*) n FROM push_subs WHERE endpoint LIKE '%/b'")[0].n, 0, 'الجهاز الملغى حُذف');
  assert.strictEqual((await srv.api('push_stats', {}, T)).subs, 1);
});

S('واجب جديد للشعبة يصل إشعاره إلى طلاب الشعبة وحدهم', async (srv, ps) => {
  const T = await srv.teacher(), a = ps.device('boysA'), b = ps.device('girlsB');
  await srv.api('push_sub', a.sub, await srv.umaraa(2001, 'حسين علي كاظم', 'أ', 'ثانوية الأمراء للبنين'));
  await srv.api('push_sub', b.sub, await srv.umaraa(2002, 'مريم حسن علي', 'ب', 'ثانوية الأمراء للبنات'));
  await srv.api('task_put', { kind: 'hw', title: 'واجب المتسعات', secs: ['بنين|أ'], items: [{ k: 'th', ch: 2, id: '2-0', pts: 10, txt: 'أين يستعمل المغناطيس الكهربائي؟' }], min: 0, due: '2099-01-01 08:00' }, T);
  for (let i = 0; i < 40 && !ps.got.length; i++) await new Promise((r) => setTimeout(r, 50));
  assert.deepStrictEqual(ps.got.map((g) => g.id), ['boysA']);
  const p = ps.open(a, ps.got[0].body); assert.match(p.title, /واجب|أسئلة|امتحان|تحضير/); assert.match(p.body, /واجب المتسعات/); assert.match(p.url, /^#\/class\/t\/\d+$/);
});

/* ============================== الواجهة ============================== */
// المتصفح الآلي بلا خدمة إشعارات حقيقية: نستبدل subscribe باشتراك يشير إلى الخدمة المزيفة
const fakePush = (sub) => `(() => { const S = ${JSON.stringify(sub)}; const fake = { endpoint: S.endpoint, toJSON: () => S, unsubscribe: async () => true };
  window.__subs = 0; PushManager.prototype.subscribe = async function () { window.__subs++; window.__fakeSub = fake; return fake; };
  PushManager.prototype.getSubscription = async function () { return window.__fakeSub || null; };
  // المتصفح الآلي يرفض الإذن دائماً: نحاكي هاتفاً لم يُسأل بعد («default»)، ويبقى «granted» بعد السماح كما في الهاتف
  Object.defineProperty(Notification, 'permission', { get: () => localStorage.getItem('__perm') || 'default' });
  Notification.requestPermission = async () => { localStorage.setItem('__perm', 'granted'); return 'granted'; }; })()`;
const U = (name, fn) => uitest('الإشعارات: ' + name, async (env) => { const ps = await pushService(); const srv = await phpServer({ cfg: "'push_hosts' => ['127.0.0.1']" });
  try { await fn(env, srv, ps); } finally { await srv.stop(); await ps.close(); } });
const as = async (env, srv, token, opt = {}) => { const pg = await env.page(Object.assign({ user: null }, opt));
  const user = await srv.api('me', {}, token), ses = JSON.stringify({ token, user });
  await pg.context().addInitScript(([s, id]) => { localStorage.setItem('fahm-php', '1'); if (!localStorage.getItem('fahm-session')) localStorage.setItem('fahm-session', s);
    const k = 'plat-prog:' + id; if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify({ place: { kind: 'studied', upto: [1], pct: 80, day: '2026-01-01' } })); }, [ses, user.id]);
  pg.at = (h) => pg.goto(srv.url + 'physics/index.html' + h); return pg; };

U('الخطوة الثالثة بعد التسجيل: بطاقة «فعّل الإشعارات» في الرئيسية، ونقرة واحدة تشترك، ثم تختفي البطاقة ويتجدد الاشتراك تلقائياً', async (env, srv, ps) => {
  const d = ps.device('ui'), tok = await srv.student();
  const pg = await as(env, srv, tok, { init: fakePush(d.sub), placed: true });
  await pg.at('#/home'); await pg.waitForSelector('#notb');
  assert.match(norm(await pg.textContent('#notb')), /فعّل الإشعارات/);
  await pg.click('#notb .go, #notb'); await pg.waitForFunction(() => !document.querySelector('#notb'));
  assert.strictEqual(srv.sql('SELECT COUNT(*) n FROM push_subs')[0].n, 1);
  // فتح التطبيق مرة أخرى بعد السماح: لا بطاقة، والاشتراك يُرسل تلقائياً
  srv.sql('DELETE FROM push_subs'); await pg.reload(); await pg.waitForSelector('#view > *');
  for (let i = 0; i < 60 && !srv.sql('SELECT COUNT(*) n FROM push_subs')[0].n; i++) await pg.waitForTimeout(100);
  assert.strictEqual(srv.sql('SELECT COUNT(*) n FROM push_subs')[0].n, 1, 'تجدد الاشتراك تلقائياً');
  assert.ok(!(await pg.$('#notb')));
  assert.deepStrictEqual(pg.errors, []);
});

U('لوحة الأستاذ: «إرسال إشعار» لكل الطلاب أو لشعبة، ويظهر عدد من وصلهم', async (env, srv, ps) => {
  const T = await srv.teacher(), d = ps.device('t1'); await srv.api('push_sub', d.sub, await srv.student());
  const pg = await as(env, srv, T, { width: 1280 }); await pg.at('#/teacher'); await pg.waitForSelector('#pushw #pshT');
  assert.match(norm(await pg.textContent('#pushw')), /إرسال إشعار/);
  assert.match(norm(await pg.textContent('#pushw')), /١|1/);
  await pg.fill('#pshT', 'تذكير'); await pg.fill('#pshB', 'راجعوا الفصل الثالث'); await pg.click('#pshGo');
  await pg.waitForFunction(() => /وصل/.test(document.querySelector('#pshR')?.textContent || ''));
  assert.strictEqual(ps.got.length, 1); assert.strictEqual(ps.open(d, ps.got[0].body).body, 'راجعوا الفصل الثالث');
  assert.deepStrictEqual(pg.errors, []);
});

test('الإشعارات: sw.js يعرض الإشعار بعنوانه ونصه، والنقر يفتح الصفحة المطلوبة في التطبيق', async () => {
  const vm = require('vm'), fs = require('fs'), path = require('path'); const L = {}, shown = [], opened = [];
  const self = { location: { pathname: '/physics/sw.js', origin: 'https://x.test' }, addEventListener: (t, f) => { L[t] = f; },
    registration: { showNotification: async (t, o) => { shown.push([t, o]); } }, clients: { matchAll: async () => [], openWindow: async (u) => { opened.push(u); } } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../../sw.js'), 'utf8'), { self, location: self.location, caches: {}, indexedDB: {}, URL, Response, fetch: () => {}, crypto: require('crypto').webcrypto, console });
  let w; L.push({ data: { json: () => ({ title: 'واجب جديد من الأستاذ', body: 'واجب المتسعات', url: '#/class/t/7', tag: 'task-7' }) }, waitUntil: (p) => { w = p; } }); await w;
  assert.strictEqual(shown[0][0], 'واجب جديد من الأستاذ'); assert.strictEqual(shown[0][1].body, 'واجب المتسعات'); assert.strictEqual(shown[0][1].dir, 'rtl');
  L.notificationclick({ notification: { close() {}, data: shown[0][1].data }, waitUntil: (p) => { w = p; } }); await w;
  assert.deepStrictEqual(opened, ['/physics/index.html#/class/t/7']);
});
