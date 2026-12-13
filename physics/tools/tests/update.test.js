// التحديث التلقائي: كل نشر يحمل بصمة جديدة للملفات، والمتصفح الذي يعمل بنسخة أقدم يعيد تحميل الصفحة وحده
// (بلا هذا يبقى الطالب على ملفات قديمة محفوظة في متصفحه أو في صفحة تركها مفتوحة، فلا تصله التعديلات).
const fs = require('fs'), path = require('path'), assert = require('assert');
const PHYS = path.resolve(__dirname, '..', '..'), R = (p) => fs.readFileSync(path.join(PHYS, p), 'utf8');
const ASSETS = ['app.css', 'config.js', 'api.js', 'grow.js', 'app.js'];

test('بصمة النسخة: الصفحة وملف النسخة يحملان بصمة الملفات الحالية، وكل ملفات الصفحة مربوطة بها', () => {
  const v = require('../stamp.js').compute(), html = R('index.html'), HOW = ' (شغّل: node physics/tools/stamp.js)';
  assert.ok(/^[0-9a-f]{10}$/.test(v), 'بصمة غير متوقعة: ' + v);
  assert.ok(html.includes(`data-v="${v}"`), 'index.html لا يحمل البصمة الحالية ' + v + HOW);
  assert.strictEqual(JSON.parse(R('ver.json')).v, v, 'ver.json لا يحمل البصمة الحالية' + HOW);
  for (const f of ASSETS) assert.ok(html.includes(`"${f}?v=${v}"`), f + ' غير مربوط بالبصمة في index.html' + HOW);
});

test('بصمة النسخة تتغير بتغيّر أي ملف يحمّله المتصفح (سكربت أو تنسيق أو محتوى أو رسم) ولا تتغير بغيرها', () => {
  const st = require('../stamp.js'), v = st.compute();
  for (const f of ['index.html', 'app.js', 'app.css', 'grow.js', 'api.js', 'config.js', 'basics.js', 'lib/qrcode.js', 'content/index.json', 'content/ch1.json', 'content/bank/ch2.json', 'content/problems/ch4.json', 'content/figs/1-37.svg'])
    assert.notStrictEqual(st.compute({ [f]: R(f) + ' ' }), v, 'تغيير ' + f + ' لا يغيّر البصمة');
  assert.strictEqual(st.compute({ 'tools/build_figs.js': 'x', 'server/api.php': 'x', 'ver.json': '{"v":"x"}' }), v, 'ملفات لا يحمّلها المتصفح غيّرت البصمة');
  // البصمة المكتوبة داخل index.html نفسها لا تدخل في الحساب، وإلا تغيّرت البصمة كلما كُتبت
  assert.strictEqual(st.compute({ 'index.html': R('index.html').replace(/data-v="[^"]*"/, 'data-v="0000000000"').replace(/\?v=[0-9a-f]+/g, '?v=0000000000') }), v, 'البصمة تعتمد على نفسها');
});

const docs = (pg) => { const n = { c: 0 }; pg.on('request', (r) => { if (r.isNavigationRequest() && r.frame() === pg.mainFrame()) n.c++; }); return n; };
const settle = async (pg) => { await pg.waitForLoadState('load'); await pg.waitForSelector('#view > *'); await pg.waitForTimeout(1200); };

uitest('نسخة أحدث على الخادم: الصفحة التي فُتحت بنسخة قديمة تُعاد وحدها مرة واحدة', async (env) => {
  const pg = await env.page(), n = docs(pg);
  await pg.route('**/ver.json*', (r) => r.fulfill({ contentType: 'application/json', body: '{"v":"feedfeed01"}' }));
  await pg.go('#/home');
  await pg.waitForFunction(() => sessionStorage.getItem('kanz-upd') === 'feedfeed01', null, { timeout: 6000 });
  await settle(pg);
  assert.strictEqual(n.c, 2, 'مرات تحميل الصفحة: ' + n.c + ' (المتوقع: تحميل ثم إعادة واحدة فقط)');
  assert.ok(await pg.locator('#hinv').count(), 'الرئيسية لم تظهر بعد إعادة التحميل');
  assert.deepStrictEqual(pg.errors, []);
});

uitest('النسخة نفسها على الخادم: تسأل الصفحة عن رقم النسخة ولا تُعاد', async (env) => {
  const pg = await env.page(), n = docs(pg); let asked = 0; pg.on('request', (r) => { if (/\/ver\.json/.test(r.url())) asked++; });
  await pg.go('#/home'); await settle(pg);
  assert.ok(asked >= 1, 'الصفحة لم تسأل عن رقم النسخة');
  assert.strictEqual(n.c, 1, 'أُعيدت الصفحة بلا سبب');
  assert.strictEqual(await pg.evaluate(() => sessionStorage.getItem('kanz-upd')), null);
});

uitest('أثناء حل الأسئلة لا تُقطع الصفحة: التحديث ينتظر أول انتقال ثم يُطبَّق', async (env) => {
  let v = null; const pg = await env.page(), n = docs(pg);
  await pg.route('**/ver.json*', (r) => (v ? r.fulfill({ contentType: 'application/json', body: JSON.stringify({ v }) }) : r.continue()));
  await pg.go('#/quiz/1/mcq'); await pg.locator('.opts button').first().click(); // بدأ الطالب الحل
  const before = await pg.locator('#view').innerText();
  v = 'feedfeed02';
  const asked = pg.waitForRequest((r) => /\/ver\.json/.test(r.url()));
  // عاد الطالب إلى الصفحة بعد ساعة: تسأل الصفحة من جديد عن رقم النسخة
  await pg.evaluate(() => { const now = Date.now; Date.now = () => now() + 3600e3; document.dispatchEvent(new Event('visibilitychange')); });
  await asked; await pg.waitForTimeout(800);
  assert.strictEqual(n.c, 1, 'أُعيدت الصفحة والطالب في منتصف الحل');
  assert.strictEqual(await pg.locator('#view').innerText(), before, 'تغيّرت شاشة السؤال');
  await pg.evaluate(() => { location.hash = '#/train'; });
  await pg.waitForFunction(() => sessionStorage.getItem('kanz-upd') === 'feedfeed02', null, { timeout: 6000 });
  await settle(pg);
  assert.strictEqual(n.c, 2, 'مرات تحميل الصفحة: ' + n.c);
  assert.ok(/#\/train$/.test(pg.url()), 'العنوان بعد التحديث: ' + pg.url());
  assert.ok(await pg.locator('.nav a.on').count(), 'الصفحة لم تُعرض بعد التحديث');
  assert.deepStrictEqual(pg.errors, []);
});

uitest('ما يُحمَّل لاحقاً (المحتوى والرسوم والمكتبات وأسئلة الأساسيات) يحمل رقم النسخة فلا يبقى قديماً في المتصفح', async (env) => {
  const b64 = (o) => Buffer.from(JSON.stringify(o), 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const pg = await env.page({ placed: false }), urls = []; pg.on('request', (r) => urls.push(r.url()));
  await pg.go('#/placement'); await pg.click('#pno'); await pg.waitForSelector('h1:has-text("أسئلة الأساسيات")');
  await pg.go('#/c/' + b64({ q: 'سؤال برسم', o: ['a', 'b'], a: 0, f: ['2-57'] })); await pg.waitForSelector('figure.qfig svg');
  await pg.go('#/quiz/1/mcq'); await pg.waitForSelector('.opts button');
  await pg.evaluate(() => GROW.shareInvite()); await pg.waitForSelector('.gsheet .gprev img');
  const kv = await pg.evaluate(() => document.documentElement.dataset.v);
  assert.ok(/^[0-9a-f]{10}$/.test(kv || ''), 'الصفحة لا تحمل رقم نسخة: ' + kv);
  const later = urls.filter((u) => /\/physics\/(content\/|lib\/|basics\.js)/.test(u)).map((u) => u.split('/physics/')[1]);
  for (const want of ['basics.js', 'content/figs/2-57.svg', 'content/ch1.json', 'lib/qrcode.js'])
    assert.ok(later.includes(want + '?v=' + kv), want + ' طُلب بلا رقم النسخة: ' + later.filter((u) => u.startsWith(want)).join(' , '));
  assert.deepStrictEqual(later.filter((u) => !u.endsWith('?v=' + kv)), [], 'ملفات طُلبت بلا رقم النسخة');
  assert.deepStrictEqual(pg.errors, []);
});
