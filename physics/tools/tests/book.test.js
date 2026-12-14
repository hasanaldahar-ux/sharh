// ربط «كنز الفيزياء» بالملزمة التفاعلية: الطالب يدخل «الشرح» من المنصة فيجد في الملزمة زر «رجوع» ظاهراً دائماً،
// و«الرئيسية» فيها ترجعه إلى المنصة لا إلى صفحة الملفات الأربعة. والملزمة المستقلة خارج المنصة (/app/) لا تتغيّر.
// (الملزمة نفسها تُخدَم في المكانين: physics/app رابط رمزي إلى ../app، فالشيفرة تميّز المكان من المسار.)
const assert = require('assert'), fs = require('fs'), path = require('path');
const REPO = path.resolve(__dirname, '..', '..', '..');
const where = (pg) => { const u = new URL(pg.url()); return u.pathname + u.hash; };
// ينتظر أن يستقر التمرير (الملزمة تنزل وحدها إلى صفحة الفصل بعد فتحها برابط من المنصة)
const settle = (pg) => pg.evaluate(() => new Promise((res) => { let y = scrollY, n = 0; const t = setInterval(() => { if (scrollY === y) { if (++n >= 5) { clearInterval(t); res(y); } } else { y = scrollY; n = 0; } }, 100); }));
// من صفحة أول موضوع في الفصل إلى «الشرح»، كما يفعل الطالب
async function openBook(env, ch, opt) {
  const pg = await env.page(opt); if (opt && opt.before) await opt.before(pg.context()); await pg.go('#/ch/' + ch);
  const topic = await pg.getAttribute('#view .path a.pn', 'href'); await pg.click('#view .path a.pn');
  await pg.waitForFunction(([h, up]) => location.hash === h && document.querySelector('#view .acts') && document.querySelector('#view a[href="' + up + '"]'), [topic, '#/ch/' + ch]);
  const title = (await pg.innerText('#view h1')).trim();
  await pg.click('#view .acts a:has-text("الشرح")');
  await pg.waitForURL('**/physics/app/part*/index.html*'); await pg.waitForSelector('#homeBtn', { state: 'attached', timeout: 60000 });
  await pg.waitForTimeout(700); await settle(pg);
  return { pg, topic, title };
}
const showBar = async (pg) => { if (await pg.evaluate(() => document.querySelector('.topbar').classList.contains('hid'))) await pg.click('#navTog'); await pg.waitForFunction(() => !document.querySelector('.topbar').classList.contains('hid')); await pg.waitForTimeout(350); };
const atPlatform = (pg, hash, what) => pg.waitForFunction((h) => /\/physics\/$/.test(location.pathname) && location.hash === h && document.querySelector('#view > *'), hash, { timeout: 12000 })
  .catch(() => { throw new Error(what + ' فتح ' + where(pg) + ' بدل /physics/' + hash); });

for (const [ch, part] of [[2, 1], [5, 2]]) {
  uitest('ربط الملزمة ج' + part + ': زر «رجوع» في شريطها يعيد الطالب إلى صفحة الموضوع التي جاء منها في المنصة', async (env) => {
    const { pg, topic, title } = await openBook(env, ch);
    assert.ok(new URL(pg.url()).pathname.endsWith('/physics/app/part' + part + '/index.html'), 'الشرح فتح ' + where(pg));
    assert.strictEqual(await pg.locator('#backBtn').count(), 1, 'لا يوجد زر رجوع في شريط الملزمة');
    await showBar(pg);
    const b = pg.locator('#backBtn'), bx = await b.boundingBox();
    assert.ok((await b.innerText()).includes('رجوع'), 'نص الزر: ' + await b.innerText());
    assert.ok(bx && bx.y >= 0 && bx.x >= 0 && bx.x + bx.width <= 390, 'زر الرجوع خارج الشاشة: ' + JSON.stringify(bx));
    await b.click(); await atPlatform(pg, topic, '«رجوع»');
    assert.strictEqual((await pg.innerText('#view h1')).trim(), title); assert.deepStrictEqual(pg.errors, []);
  });
  uitest('ربط الملزمة ج' + part + ': زر «الرئيسية» يفتح رئيسية كنز الفيزياء لا صفحة الملفات الأربعة', async (env) => {
    const { pg } = await openBook(env, ch); await showBar(pg);
    await pg.click('#homeBtn'); await atPlatform(pg, '#/home', '«الرئيسية»');
    assert.ok((await pg.innerText('.brand')).includes('كنز الفيزياء')); assert.deepStrictEqual(pg.errors, []);
  });
}

uitest('ربط الملزمة: «رجوع» يعيد إلى صفحة الموضوع حتى في متصفح قديم (بلا Navigation API) وخادم يحجب عنوان الصفحة السابقة (Referrer-Policy)', async (env) => {
  const init = () => { try { Object.defineProperty(window, 'navigation', { value: undefined, configurable: true }); } catch (e) {} };
  const strip = async (ctx) => ctx.route('**/physics/', async (r) => { const res = await r.fetch(); await r.fulfill({ response: res, headers: Object.assign({}, res.headers(), { 'referrer-policy': 'no-referrer' }) }); });
  const { pg, topic, title } = await openBook(env, 2, { init, before: strip });
  assert.strictEqual(await pg.evaluate(() => typeof window.navigation), 'undefined'); assert.strictEqual(await pg.evaluate(() => document.referrer), '', 'المحاكاة لم تحجب عنوان الصفحة السابقة');
  await showBar(pg); await pg.click('#backBtn'); await atPlatform(pg, topic, '«رجوع» في متصفح قديم');
  assert.strictEqual((await pg.innerText('#view h1')).trim(), title);
});

uitest('ربط الملزمة: عند اختفاء شريطها (والطالب يقرأ) يبقى زر «رجوع» عائماً ظاهراً ويعيده إلى المنصة', async (env) => {
  const { pg, topic } = await openBook(env, 2);
  await pg.evaluate(() => scrollBy(0, 900)); await pg.waitForFunction(() => document.querySelector('.topbar').classList.contains('hid')); await pg.waitForTimeout(350);
  const f = pg.locator('#navBack'); assert.strictEqual(await f.count(), 1, 'لا يوجد زر رجوع عائم');
  assert.ok(await f.isVisible(), 'زر الرجوع العائم مخفي والشريط مختفٍ'); assert.ok((await f.innerText()).includes('رجوع'));
  const bx = await f.boundingBox(), tg = await pg.locator('#navTog').boundingBox();
  assert.ok(bx.y >= 0 && bx.y + bx.height <= 120 && bx.x >= 0 && bx.x + bx.width <= 390, 'مكان الزر العائم: ' + JSON.stringify(bx));
  assert.ok(bx.height >= 40 && bx.width >= 44, 'الزر العائم صغير على اللمس: ' + JSON.stringify(bx));
  assert.ok(bx.x >= tg.x + tg.width + 8 || bx.x + bx.width <= tg.x - 8, 'الزر العائم يغطي زر ☰');
  await f.click(); await atPlatform(pg, topic, '«رجوع» العائم');
});
uitest('ربط الملزمة: حين يظهر الشريط يختفي الزر العائم، وزرّا «رجوع» و«الرئيسية» فيه بمقاس مريح للمس في سطر واحد', async (env) => {
  const { pg } = await openBook(env, 2); await showBar(pg);
  assert.strictEqual(await pg.locator('#backBtn').count(), 1, 'لا يوجد زر رجوع في شريط الملزمة');
  assert.strictEqual(await pg.locator('#navBack').isVisible(), false, 'الزر العائم ظاهر مع الشريط');
  const b = await pg.locator('#backBtn').boundingBox(), h = await pg.locator('#homeBtn').boundingBox();
  assert.ok(b.height >= 36 && h.height >= 36, 'أزرار الشريط صغيرة على اللمس: ' + b.height + ' و' + h.height);
  assert.ok(Math.abs(b.y - h.y) < 4, 'الزران ليسا في سطر واحد'); assert.ok(b.x > h.x + h.width, 'زر الرجوع ليس في طرف الشريط الأيمن قبل الرئيسية');
});

uitest('ربط الملزمة: مفتوحة مباشرة داخل المنصة (لا من صفحة فيها): «رجوع» يفتح رئيسية كنز الفيزياء ولا يخرج من الموقع', async (env) => {
  const pg = await env.page(); await pg.goto('about:blank'); await pg.goto(env.base + 'app/part1/index.html'); await pg.waitForSelector('#homeBtn', { state: 'attached', timeout: 60000 });
  assert.strictEqual(await pg.evaluate(() => document.referrer), ''); assert.ok(await pg.evaluate(() => history.length) > 1);
  assert.strictEqual(await pg.locator('#backBtn').count(), 1, 'لا يوجد زر رجوع في شريط الملزمة');
  await pg.click('#backBtn'); await atPlatform(pg, '#/home', '«رجوع» بلا صفحة سابقة من المنصة');
});
uitest('ربط الملزمة: إن لم يستجب المتصفح للرجوع (لا صفحة سابقة فعلاً) يفتح الزر رئيسية كنز الفيزياء بعد لحظة', async (env) => {
  const { pg } = await openBook(env, 2); await showBar(pg);
  assert.strictEqual(await pg.locator('#backBtn').count(), 1, 'لا يوجد زر رجوع في شريط الملزمة');
  await pg.evaluate(() => { history.back = () => {}; });
  await pg.click('#backBtn'); await atPlatform(pg, '#/home', '«رجوع» المعطَّل');
});

uitest('ربط الملزمة: صفحة الملفات الأربعة لا تظهر داخل المنصة، بل تحوّل إلى رئيسية كنز الفيزياء', async (env) => {
  const pg = await env.page();
  for (const p of ['app/index.html', 'app/']) { await pg.goto(env.base + p); await atPlatform(pg, '#/home', 'فتح ' + p); }
  // ومنه زر 🏠 في دفتر الواجبات (يشير إلى ../index.html) ينتهي عند المنصة
  assert.ok(/id="hwHome" href="\.\.\/index\.html"/.test(fs.readFileSync(path.join(REPO, 'app/hw/index.html'), 'utf8')), 'زر الرئيسية في دفتر الواجبات تغيّر عنوانه: راجع الربط');
});

uitest('ربط الملزمة: الملزمة التفاعلية المستقلة خارج المنصة تبقى كما هي: الرئيسية صفحة الملفات الأربعة وبلا زر رجوع', async (env) => {
  const pg = await env.page({ user: null }), o = new URL(env.base).origin;
  await pg.goto(o + '/app/index.html'); await pg.waitForSelector('a[href="part1/index.html"]'); await pg.waitForTimeout(600);
  assert.strictEqual(where(pg), '/app/index.html', 'صفحة الملفات الأربعة المستقلة حُوّلت'); assert.strictEqual(await pg.locator('.b a').count(), 4);
  for (const part of [1, 2]) {
    await pg.goto(o + '/app/part' + part + '/index.html'); await pg.waitForSelector('#homeBtn', { state: 'attached', timeout: 60000 });
    assert.strictEqual(await pg.locator('#backBtn').count(), 0, 'زر رجوع في الملزمة المستقلة'); assert.strictEqual(await pg.locator('#navBack').count(), 0);
    assert.strictEqual(await pg.evaluate(() => new URL(document.getElementById('homeBtn').href).pathname), '/app/index.html');
  }
  await pg.click('#homeBtn'); await pg.waitForSelector('a[href="part1/index.html"]'); await pg.waitForTimeout(600);
  assert.strictEqual(where(pg), '/app/index.html'); assert.deepStrictEqual(pg.errors, []);
});

// زر «الواجبات»: موقع المدرسة يخدم مجلد physics/ وحده، فأي رابط نسبي يخرج منه (مثل ../w2/1/) لا يجد صفحته هناك.
const HW = 'https://hasanaldahar-ux.github.io/sharh/'; // عنوان صفحات شرح الواجبات العام (وهو عنوان رموز QR في ملزمة الواجبات)
uitest('ربط الملزمة: زر «الواجبات» في صفحتي الفصل والموضوع يفتح شرح واجبات الفصل على عنوانه العام، ولا رابط يخرج من مجلد المنصة في الموقع نفسه', async (env) => {
  const pg = await env.page(); await pg.go('#/ch/2');
  const check = async (page) => {
    const out = await pg.$$eval('#view a[href]', (as) => as.filter((a) => !a.getAttribute('href').startsWith('#') && new URL(a.href).origin === location.origin && !new URL(a.href).pathname.startsWith('/physics/')).map((a) => a.getAttribute('href')));
    assert.deepStrictEqual(out, [], page + ': روابط تخرج من مجلد المنصة في الموقع نفسه: ' + out.join(' '));
    const hw = pg.locator('#view .acts a:not(.hwb):has-text("الواجبات")');
    assert.strictEqual(await hw.getAttribute('href'), HW + 'w2/1/'); assert.strictEqual(await hw.getAttribute('target'), '_blank'); assert.ok(/noopener/.test(await hw.getAttribute('rel') || ''));
  };
  await check('صفحة الفصل'); await pg.click('#view .path a.pn'); await pg.waitForSelector('#view a[href="#/ch/2"]'); await check('صفحة الموضوع');
});
test('ربط الملزمة: صفحة شرح الواجبات الأولى موجودة لكل فصل في المستودع (w1 … w9)، فزر «الواجبات» لا يشير إلى فراغ', () => {
  for (let ch = 1; ch <= 9; ch++) assert.ok(fs.existsSync(path.join(REPO, 'w' + ch, '1', 'index.html')), 'لا توجد w' + ch + '/1/index.html');
});
