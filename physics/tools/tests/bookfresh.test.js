// حداثة الملزمة: المتصفح يحتفظ بصفحة الملزمة (خمسة ميغابايت) ويعيد فتح نسخته المحفوظة ساعاتٍ بعد تغيّرها على الخادم
// (الخادم لا يرسل مدة صلاحية، فيقدّرها المتصفح بعُشر عمر الملف). داخل التطبيق المثبَّت لا يوجد زر تحديث، فيبقى الطالب على القديم.
// العلاج في مكانين: (1) عامل الخدمة app/sw.js يسأل الخادم عن الصفحة عند كل فتح، (2) المنصة تضع بصمة نسخة الملزمة في رابط «الشرح».
const assert = require('assert'), fs = require('fs'), path = require('path'), http = require('http');
const REPO = path.resolve(__dirname, '..', '..', '..'), SW = () => fs.readFileSync(path.join(REPO, 'app/sw.js'), 'utf8');
const DAY = 864e5;
// خادم صغير يشبه خادم الموقع: يرسل Last-Modified بلا Cache-Control، ويجيب 304 إن لم يتغيّر الملف
async function mini() {
  const page = (v) => '<!doctype html><html><head><meta charset="utf-8"><script>navigator.serviceWorker.register("../sw.js",{scope:"../"})</script></head><body><h1 id="v">' + v + '</h1></body></html>';
  const st = { v: 'v1', lm: Date.now() - 10 * DAY, hits: 0 };
  const files = {
    '/app/sw.js': () => ({ body: SW(), type: 'text/javascript', lm: Date.now() - 10 * DAY }),
    '/app/part1/index.html': () => ({ body: page(st.v), type: 'text/html; charset=utf-8', lm: st.lm, count: true }),
    '/app/index.html': () => ({ body: '<!doctype html><meta charset="utf-8"><h1 id="v">home</h1>', type: 'text/html; charset=utf-8', lm: Date.now() - 10 * DAY }),
    '/app/manifest.webmanifest': () => ({ body: '{}', type: 'application/manifest+json', lm: Date.now() - 10 * DAY }),
    '/app/icon-192.png': () => ({ body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64'), type: 'image/png', lm: Date.now() - 10 * DAY }),
  };
  files['/app/'] = files['/app/index.html'];
  const srv = http.createServer((req, res) => {
    const f = files[req.url.split('?')[0]]; if (!f) { res.writeHead(404); return res.end(); }
    const x = f(), lm = new Date(Math.floor(x.lm / 1000) * 1000).toUTCString(); if (x.count) st.hits++;
    if (req.headers['if-modified-since'] === lm) { res.writeHead(304, { 'Last-Modified': lm }); return res.end(); }
    res.writeHead(200, { 'Content-Type': x.type, 'Last-Modified': lm }); res.end(req.method === 'HEAD' ? undefined : x.body);
  });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  return { st, base: 'http://127.0.0.1:' + srv.address().port + '/app/', close: () => new Promise((r) => srv.close(r)) };
}
const controlled = (pg) => pg.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller, null, { timeout: 15000 });
const open = async (pg, url) => { await pg.goto(url); await pg.waitForSelector('#v'); return (await pg.innerText('#v')).trim(); };

uitest('حداثة الملزمة: إذا تغيّرت صفحة الملزمة على الخادم فتحها الطالب جديدةً في المرة التالية، لا نسخته المحفوظة', async (env) => {
  const m = await mini();
  try {
    const pg = await env.page({ user: null });
    assert.strictEqual(await open(pg, m.base + 'part1/index.html'), 'v1'); await controlled(pg);
    await open(pg, m.base + 'index.html'); assert.strictEqual(await open(pg, m.base + 'part1/index.html'), 'v1');
    m.st.v = 'v2'; m.st.lm = Date.now();                                     // نُشرت نسخة جديدة من الملزمة
    await open(pg, m.base + 'index.html');
    assert.strictEqual(await open(pg, m.base + 'part1/index.html'), 'v2', 'فُتحت النسخة المحفوظة القديمة بعد تغيّر الصفحة على الخادم');
    // وبلا إنترنت تبقى النسخة المحفوظة تعمل
    await pg.context().setOffline(true); await open(pg, m.base + 'index.html').catch(() => {});
    assert.strictEqual(await open(pg, m.base + 'part1/index.html'), 'v2', 'بلا إنترنت لم تفتح النسخة المحفوظة'); await pg.context().setOffline(false);
  } finally { await m.close(); }
});

uitest('حداثة الملزمة: روابط الصفحة الواحدة ببصمات مختلفة (?b=…) تُحفظ نسخةً واحدة في الهاتف، لا نسخة لكل بصمة', async (env) => {
  const m = await mini();
  try {
    const pg = await env.page({ user: null });
    await open(pg, m.base + 'part1/index.html'); await controlled(pg);
    for (const b of ['a1', 'b2', 'c3']) { await open(pg, m.base + 'index.html'); await open(pg, m.base + 'part1/index.html?b=' + b + '#N2P03.dc.html'); }
    await pg.waitForTimeout(400);
    const keys = await pg.evaluate(async () => { const out = []; for (const n of await caches.keys()) for (const r of await (await caches.open(n)).keys()) out.push(new URL(r.url).pathname + new URL(r.url).search); return out; });
    const mine = keys.filter((k) => k.startsWith('/app/part1/index.html'));
    assert.deepStrictEqual(mine, ['/app/part1/index.html'], 'نسخ الصفحة المحفوظة: ' + mine.join(' '));
    // وبلا إنترنت يفتح الرابط ذو البصمة من النسخة المحفوظة
    await pg.context().setOffline(true); await open(pg, m.base + 'index.html').catch(() => {});
    assert.strictEqual(await open(pg, m.base + 'part1/index.html?b=zz9#N2P03.dc.html'), 'v1'); await pg.context().setOffline(false);
  } finally { await m.close(); }
});

// (2) المنصة: رابط «الشرح» يحمل بصمة نسخة الملزمة كما يعلنها الخادم (ETag أو Last-Modified)
const headAs = async (pg, part, fn) => pg.route('**/physics/app/part' + part + '/index.html', (r) => (r.request().method() === 'HEAD' ? fn(r) : r.continue()));
const sharh = (pg) => pg.locator('#view .acts a:has-text("الشرح")');
const stamped = (pg) => pg.waitForFunction(() => /\?b=/.test(document.querySelector('#view .acts a').getAttribute('href')), null, { timeout: 5000 });
uitest('حداثة الملزمة: رابط «الشرح» في المنصة يحمل بصمة نسخة الملزمة على الخادم، ويتغيّر الرابط إذا تغيّرت الملزمة', async (env) => {
  for (const [tag, want] of [['"67fa-4fa2e1"', '67fa4fa2e1'], ['W/"9b10-5001cc"', 'W9b105001cc']]) {
    const pg = await env.page(); let heads = 0;
    await headAs(pg, 1, (r) => { heads++; return r.fulfill({ status: 200, headers: { etag: tag, 'content-type': 'text/html' }, body: '' }); });
    await pg.go('#/ch/2'); await stamped(pg).catch(() => {});
    assert.strictEqual(await sharh(pg).getAttribute('href'), 'app/part1/index.html?b=' + want + '#N2P03.dc.html');
    await pg.click('#view .path a.pn'); await pg.waitForSelector('#view a[href="#/ch/2"]');           // صفحة الموضوع: البصمة نفسها بلا سؤال ثانٍ
    assert.strictEqual(await sharh(pg).getAttribute('href'), 'app/part1/index.html?b=' + want + '#N2P03.dc.html'); assert.strictEqual(heads, 1, 'سُئل الخادم ' + heads + ' مرة في خمس دقائق');
    await sharh(pg).click(); await pg.waitForURL('**/physics/app/part1/index.html?b=' + want + '#N2P03.dc.html'); await pg.waitForSelector('#backBtn', { state: 'attached', timeout: 60000 });
    assert.deepStrictEqual(pg.errors, []);
  }
});
uitest('حداثة الملزمة: إن لم يعلن الخادم بصمة أو تعذّر سؤاله بقي رابط «الشرح» كما هو ويفتح الملزمة', async (env) => {
  for (const how of ['abort', 'bare', '404']) {
    const pg = await env.page();
    await headAs(pg, 2, (r) => (how === 'abort' ? r.abort() : r.fulfill({ status: how === '404' ? 404 : 200, headers: { 'content-type': 'text/html' }, body: '' })));
    await pg.go('#/ch/5'); await pg.waitForTimeout(500);
    assert.strictEqual(await sharh(pg).getAttribute('href'), 'app/part2/index.html#N5P03.dc.html', how);
  }
});
uitest('حداثة الملزمة: بصمة Last-Modified تكفي إن لم يرسل الخادم ETag', async (env) => {
  const pg = await env.page(); await headAs(pg, 1, (r) => r.fulfill({ status: 200, headers: { 'last-modified': 'Sun, 13 Dec 2026 03:44:19 GMT', 'content-type': 'text/html' }, body: '' }));
  await pg.go('#/ch/2'); await stamped(pg).catch(() => {});
  assert.ok(/^app\/part1\/index\.html\?b=[A-Za-z0-9]{8,16}#N2P03\.dc\.html$/.test(await sharh(pg).getAttribute('href')), await sharh(pg).getAttribute('href'));
});
