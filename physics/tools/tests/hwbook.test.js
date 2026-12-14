// ملزمة الواجبات (PDF الجزء الأول h1 والثاني h2) داخل المنصة: تُفتح بتطبيق القلم app/hw/?book=hN&p=<صفحة الملف>
// صفحة الملف = صفحة عنوان الفصل في الملزمة + ١ (صفحة الشعار) + رقم الصفحة المطبوع داخل الفصل (تحقق منه نص الملف)
const assert = require('assert');
const { norm } = require('./helpers.js');
const U = (name, fn) => uitest('ملزمة الواجبات: ' + name, fn);
const hrefs = (pg, sel) => pg.$$eval(sel, (l) => l.map((a) => a.getAttribute('href')));

U('في «المسار» بطاقتان للجزأين، وفي صفحة الفصل زر يفتح الملزمة على أول صفحة منه', async (env) => {
  const pg = await env.page(); await pg.go('#/path'); await pg.waitForSelector('a.hwbk');
  assert.deepStrictEqual(await hrefs(pg, 'a.hwbk'), ['app/hw/?book=h1', 'app/hw/?book=h2']);
  assert.match(norm(await pg.textContent('#view')), /ملزمة الواجبات/);
  await pg.go('#/ch/2'); await pg.waitForSelector('.acts a.hwb'); assert.strictEqual(await pg.getAttribute('.acts a.hwb', 'href'), 'app/hw/?book=h1&p=59');
  await pg.go('#/ch/6'); await pg.waitForSelector('.acts a.hwb'); assert.strictEqual(await pg.getAttribute('.acts a.hwb', 'href'), 'app/hw/?book=h2&p=25');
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
