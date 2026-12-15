// الحفظ في الهاتف (sw.js): بعد أول فتح تُحفظ ملفات المنصة والملزمة في ذاكرة التطبيق مشفّرة بمفتاح خاص بحساب الطالب
// (من الخادم: ckey)، فتفتح فوراً وتعمل بلا إنترنت، ولا يُنزَّل عند التحديث إلا ما تغيّر. النسخة المحفوظة لا تُقرأ خارج التطبيق.
const assert = require('assert');
const { phpServer } = require('./helpers.js');

test('الحفظ في الهاتف (الخادم): مفتاح التشفير للحساب وحده، ثابت له، ومختلف بين طالبين، ولا يُعطى بلا تسجيل', async () => {
  const srv = await phpServer(); try {
    const A = await srv.student('علي حسن كاظم'), B = await srv.student('كرار محمد جاسم');
    const a1 = (await srv.api('ckey', {}, A)).k, a2 = (await srv.api('ckey', {}, A)).k, b = (await srv.api('ckey', {}, B)).k;
    assert.strictEqual(Buffer.from(a1, 'base64').length, 32); assert.strictEqual(a1, a2); assert.notStrictEqual(a1, b);
    await assert.rejects(srv.api('ckey', {}), (e) => e.status === 401);
  } finally { await srv.stop(); }
});

async function student(env, srv) {
  const tok = await srv.api('quick', { name: 'علي حسن كاظم', gov: 'بغداد', school: 'إعدادية الكرخ', phone: srv.sphone(), pin: '2580' });
  const pg = await env.page({ user: null });
  await pg.context().addInitScript((s) => { localStorage.setItem('fahm-php', '1'); if (!localStorage.getItem('fahm-session') && !sessionStorage.getItem('__out')) localStorage.setItem('fahm-session', s); }, JSON.stringify(tok));
  await pg.context().addInitScript(() => { const s = localStorage.getItem('fahm-session'); if (!s) return; const k = 'plat-prog:' + JSON.parse(s).user.id; if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify({ place: { kind: 'studied', upto: [1], pct: 80, day: '2026-01-01' } })); });
  pg.at = (p) => pg.goto(srv.url + 'physics/' + p);
  return pg;
}
// ما في ذاكرة التطبيق: لكل ملف محفوظ أول بايتاته (هل تبدو نصاً أو PDF مقروءاً؟)
const stored = (pg) => pg.evaluate(async () => { const c = await caches.open('kanz-enc'), out = {};
  for (const r of await c.keys()) { const b = new Uint8Array(await (await c.match(r)).arrayBuffer()); out[new URL(r.url).pathname] = { n: b.length, head: new TextDecoder('latin1').decode(b.slice(0, 64)), all: new TextDecoder().decode(b.slice(0, 4000)) }; }
  return out; });
const ready = (pg) => pg.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller && window.__kanzOff === 'ready', null, { timeout: 20000 });

uitest('الحفظ في الهاتف: بعد أول فتح تُحفظ المنصة مشفّرة وتفتح بلا إنترنت، وملزمة الواجبات كذلك، وتُمسح عند الخروج', async (env) => {
  const srv = await phpServer(); try {
    const pg = await student(env, srv);
    await pg.at('index.html#/home'); await ready(pg);
    await pg.reload(); await ready(pg); await pg.waitForSelector('#view > *');
    await pg.goto(srv.url + 'physics/index.html#/path'); await pg.waitForSelector('a.hwbk');
    // ملزمة الواجبات (PDF) تُحفظ بعد أول فتح
    const pdf = await pg.evaluate(async () => { const b = new Uint8Array(await (await fetch('app/hw/books/h2.pdf')).arrayBuffer()); return new TextDecoder('latin1').decode(b.slice(0, 5)); });
    assert.strictEqual(pdf, '%PDF-');
    await pg.waitForFunction(async () => !!(await (await caches.open('kanz-enc')).match(location.origin + '/physics/app/hw/books/h2.pdf')), null, { timeout: 20000, polling: 300 });
    let st = await stored(pg);
    for (const p of ['/physics/index.html', '/physics/app.js', '/physics/content/index.json', '/physics/app/hw/books/h2.pdf']) assert.ok(st[p], 'محفوظ: ' + p + ' (' + Object.keys(st).join(' ') + ')');
    // مشفّرة: لا نص مقروء ولا بداية PDF
    for (const [p, x] of Object.entries(st)) { assert.ok(!/<html|function|%PDF|كنز|الفيزياء|"ch"/.test(x.head + x.all), 'مقروء بلا مفتاح: ' + p); }
    // بلا إنترنت: المنصة تفتح من الذاكرة
    await pg.context().setOffline(true);
    await pg.goto(srv.url + 'physics/index.html#/path'); await pg.waitForSelector('a.hwbk', { timeout: 15000 });
    const pdf2 = await pg.evaluate(async () => { const b = new Uint8Array(await (await fetch('app/hw/books/h2.pdf')).arrayBuffer()); return [b.length, new TextDecoder('latin1').decode(b.slice(0, 5))]; });
    assert.strictEqual(pdf2[1], '%PDF-'); assert.ok(pdf2[0] > 1e6);
    await pg.context().setOffline(false);
    // الخروج يمسح المفتاح والملفات
    await pg.evaluate(() => sessionStorage.setItem('__out', '1'));
    await pg.goto(srv.url + 'physics/index.html#/me'); await pg.waitForSelector('#out, #out2');
    await pg.click((await pg.$('#out2')) ? '#out2' : '#out');
    await pg.waitForFunction(async () => (await (await caches.open('kanz-enc')).keys()).length === 0, null, { timeout: 10000, polling: 300 });
    assert.deepStrictEqual(pg.errors, []);
  } finally { await srv.stop(); }
});

uitest('الحفظ في الهاتف: ملزمة الواجبات داخل المنصة بلا زر حفظ أو تنزيل', async (env) => {
  const pg = await env.page({ width: 1200, height: 900 }); await pg.goto(env.base + 'app/hw/?book=h1');
  await pg.waitForSelector('[data-act="save"]', { state: 'attached' });
  assert.strictEqual(await pg.$eval('[data-act="save"]', (b) => getComputedStyle(b).display), 'none');
});
