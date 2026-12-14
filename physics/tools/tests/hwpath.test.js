// «مسار الواجبات» (#/hwpath): ملزمة الواجبات بالفصول، ثم مواضيع الفصل كما في فهرس الملزمة، ثم صفحات كل موضوع
// (القوانين، المسائل المحلولة، حل الواجبات). كل صفحة تفتح في الملزمة على رقمها، ومعها رابط شرحها الصوتي.
const assert = require('assert'), fs = require('fs'), path = require('path');
const { PHYS, overflow, norm } = require('./helpers.js');
const MAP = () => JSON.parse(fs.readFileSync(path.join(PHYS, 'content', 'hwmap.json'), 'utf8'));
// فهرس الملزمة نفسها (داخل app/hw/index.html): عنوان كل موضوع ورقم صفحته في ملف PDF
const TOC = () => { const s = fs.readFileSync(path.join(PHYS, '..', 'app', 'hw', 'index.html'), 'utf8'), out = {};
  const re = /"id":"(h[12])".*?"toc":(\{"chapters":\[.*?\],"topics":\[.*?\]\})/g; let m;
  while ((m = re.exec(s))) for (const t of JSON.parse(m[2]).topics) (out[t.ch] = out[t.ch] || []).push(t); return out; };

test('مسار الواجبات (البيانات): لكل فصل مواضيع الملزمة بعناوينها وصفحاتها، وعددها يطابق مواضيع صفحات الشرح', () => {
  const M = MAP(), T = TOC();
  for (let ch = 1; ch <= 9; ch++) {
    const tt = M[ch].tt; assert.ok(Array.isArray(tt) && tt.length, 'الفصل ' + ch + ' بلا مواضيع');
    assert.deepStrictEqual(tt.map((x) => x[0]), T[ch].map((x) => x.title), 'العناوين كما في فهرس الملزمة، الفصل ' + ch);
    assert.deepStrictEqual(tt.map((x) => x[1]), T[ch].map((x) => x.page), 'صفحة PDF لكل موضوع، الفصل ' + ch);
    assert.strictEqual(tt.length, Math.max(...M[ch].pages.map((p) => p[1])), 'عدد المواضيع = مواضيع الصفحات، الفصل ' + ch);
  }
});

uitest('مسار الواجبات: من المسار إلى الفصول، ثم مواضيع الفصل وصفحاتها، وكل صفحة تفتح في الملزمة على رقمها', async (env) => {
  const pg = await env.page();
  await pg.go('#/path'); await pg.waitForSelector('a.hwpath'); assert.strictEqual(await pg.getAttribute('a.hwpath', 'href'), '#/hwpath');
  await pg.click('a.hwpath'); await pg.waitForSelector('.hwch');
  assert.match(norm(await pg.textContent('h1')), /مسار الواجبات/);
  assert.strictEqual(await pg.$$eval('.hwch', (a) => a.length), 9, 'الفصول التسعة');
  assert.strictEqual(await pg.getAttribute('.hwch >> nth=1', 'href'), '#/hwpath/2');
  assert.strictEqual(await overflow(pg), null);
  await pg.click('.hwch >> nth=1'); await pg.waitForSelector('.hwtp');
  const M = MAP()[2];
  assert.strictEqual(await pg.$$eval('.hwtp', (a) => a.length), M.tt.length, 'مواضيع الفصل الثاني');
  assert.match(norm(await pg.textContent('.hwtp >> nth=0')), /القوة الدافعة الكهربائية الحركية/);
  // الموضوع الأول يبدأ من الصفحة ١ (PDF ٥٩ + ١ + ١ = ٦١)؛ صفحاته مقسّمة: القوانين، المسائل المحلولة، حل الواجبات
  assert.strictEqual(await pg.getAttribute('.hwtp >> nth=0 >> a.tpopen', 'href'), 'app/hw/?book=h1&p=61');
  const first = await pg.$$eval('.hwtp:nth-of-type(1) a.hwpg', (a) => a.map((x) => x.getAttribute('href')));
  assert.strictEqual(first.length, M.pages.filter((p) => p[1] === 1).length, 'كل صفحات الموضوع الأول');
  assert.strictEqual(first[0], 'app/hw/?book=h1&p=61');
  const txt = norm(await pg.textContent('.hwtp >> nth=0'));
  assert.match(txt, /القوانين/); assert.match(txt, /المسائل المحلولة/); assert.match(txt, /حل الواجبات/);
  assert.match(await pg.getAttribute('.hwtp >> nth=0 >> a.hwex', 'href'), /\/w2\/1\/$/, 'شرح الصفحة الصوتي');
  assert.strictEqual(await overflow(pg), null);
  await pg.screenshot({ path: '/tmp/hwpath-ch2.png', fullPage: false });
  assert.deepStrictEqual(pg.errors, []);
});

uitest('مسار الواجبات: زر «ملزمة الواجبات» في صفحة الفصل يفتح مسار واجبات الفصل نفسه، والجزء الثاني يبدأ من صفحته', async (env) => {
  const pg = await env.page();
  await pg.go('#/ch/1'); await pg.waitForSelector('.acts a.hwb'); assert.strictEqual(await pg.getAttribute('.acts a.hwb', 'href'), '#/hwpath/1');
  await pg.go('#/hwpath/6'); await pg.waitForSelector('.hwtp');
  assert.strictEqual(await pg.getAttribute('a.hwall', 'href'), 'app/hw/?book=h2&p=25', 'الفصل كله في الملزمة');
  assert.deepStrictEqual(pg.errors, []);
});
