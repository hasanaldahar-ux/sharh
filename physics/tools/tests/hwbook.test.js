// ملزمة الواجبات (PDF الجزء الأول h1 والثاني h2) داخل المنصة: تُفتح بتطبيق القلم app/hw/?book=hN&p=<صفحة الملف>
// صفحة الملف = صفحة عنوان الفصل في الملزمة + ١ (صفحة الشعار) + رقم الصفحة المطبوع داخل الفصل (تحقق منه نص الملف)
const assert = require('assert');
const { norm } = require('./helpers.js');
const U = (name, fn) => uitest('ملزمة الواجبات: ' + name, fn);
const hrefs = (pg, sel) => pg.$$eval(sel, (l) => l.map((a) => a.getAttribute('href')));

U('في «المسار» بطاقتان للجزأين، وفي صفحة الفصل زر يفتح مسار واجبات الفصل', async (env) => {
  const pg = await env.page(); await pg.go('#/path'); await pg.waitForSelector('a.hwbk');
  assert.deepStrictEqual(await hrefs(pg, 'a.hwbk'), ['app/hw/?book=h1', 'app/hw/?book=h2']);
  assert.match(norm(await pg.textContent('#view')), /ملزمة الواجبات/);
  await pg.go('#/ch/2'); await pg.waitForSelector('.acts a.hwb'); assert.strictEqual(await pg.getAttribute('.acts a.hwb', 'href'), '#/hwpath/2');
  await pg.go('#/ch/6'); await pg.waitForSelector('.acts a.hwb'); assert.strictEqual(await pg.getAttribute('.acts a.hwb', 'href'), '#/hwpath/6');
  assert.match(norm(await pg.textContent('.acts a.hwb')), /ملزمة الواجبات/); assert.deepStrictEqual(pg.errors, []);
});

U('«أين وصلت» ← المسائل: زر يفتح ملزمة الواجبات على أول صفحة لهذا الدرس', async (env) => {
  const pg = await env.page({ store: { 'plat-prog:s1001': JSON.stringify({ place: { kind: 'studied', upto: [1], pct: 80, day: '2026-01-01' }, at: { ch: 2, t: '5-2' } }) } });
  await pg.go('#/reach/pr'); await pg.waitForSelector('a.hwb');
  assert.strictEqual(await pg.getAttribute('a.hwb', 'href'), 'app/hw/?book=h1&p=61', 'أول درس فيه مسائل من الفصل الثاني يبدأ بالصفحة ١ (صفحة الملف ٦١)');
});

U('تطبيق الملزمة يفتح على الصفحة المطلوبة من الرابط (p)', async (env) => {
  const pg = await env.page({ width: 1200, height: 900 }); await pg.goto(env.base.replace(/physics\/$/, '') + 'app/hw/?book=h1&p=61');
  await pg.waitForFunction(() => document.querySelector('#chSel') && document.querySelector('#chSel').value === '2', null, { timeout: 60000 });
});

// شرح كل صفحة (رمز QR المطبوع): زر «شرح الصفحة» يتبع الصفحة المعروضة، ورمز QR في رأس الصفحة نفسه يُلمس فيفتح شرحها
const W = 'https://hasanaldahar-ux.github.io/sharh/w';
const hwOpen = async (env, q) => { const pg = await env.page({ width: 1200, height: 900 }); await pg.goto(env.base.replace(/physics\/$/, '') + 'app/hw/?' + q); return pg; };
U('زر «شرح الصفحة» يفتح شرح الصفحة المعروضة (الفصل ورقم صفحته المطبوع)', async (env) => {
  const pg = await hwOpen(env, 'book=h1&p=64');
  await pg.waitForFunction((w) => { const a = document.querySelector('#hwSharh'); return a && a.href === w + '2/4/' && getComputedStyle(a).display !== 'none'; }, W, { timeout: 60000 });
  assert.match(norm(await pg.textContent('#hwSharh')), /شرح الصفحة/);
  assert.strictEqual(await pg.getAttribute('#hwSharh', 'target'), '_blank');
});
U('رمز QR في رأس كل صفحة رابط يُلمس، والغلاف بلا زر شرح', async (env) => {
  const pg = await hwOpen(env, 'book=h2&p=1');
  await pg.waitForSelector('.page[data-i="100"] a.qrlink', { state: 'attached', timeout: 60000 });
  assert.strictEqual(await pg.getAttribute('.page[data-i="100"] a.qrlink', 'href'), W + '9/1/');
  assert.strictEqual(await pg.getAttribute('.page[data-i="4"] a.qrlink', 'href'), W + '5/1/');
  assert.strictEqual(await pg.$('.page[data-i="0"] a.qrlink'), null, 'الغلاف ليس صفحة فصل');
  await pg.waitForFunction(() => /^1 \//.test(document.querySelector('#pageInd').textContent));
  assert.strictEqual(await pg.$eval('#hwSharh', (a) => getComputedStyle(a).display), 'none');
});
