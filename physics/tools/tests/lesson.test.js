// «درس الموضوع» (نمط الدرس المتصل، lessons/<الفصل>-<الموضوع>/): محاضرة، ثم القوانين واحداً واحداً (لمن؟ كيف؟ مشاكله)،
// ثم خلاصة القوانين، ثم المسائل الوزارية محلولة بالصوت، ثم واجب للتحقق. يُفتح من «مسار الواجبات» ومن «المسائل» في «أين وصلت».
const assert = require('assert'), fs = require('fs'), path = require('path');
const { PHYS, overflow, norm } = require('./helpers.js');
const PLACED = { place: { kind: 'studied', upto: [1], pct: 80, day: '2026-01-01' } };
const withAt = (at) => ({ store: { 'plat-prog:s1001': JSON.stringify(Object.assign({}, PLACED, { at })) } });

test('درس الموضوع (الملفات): صفحة الدرس موجودة، وكل خطوة لها شرح، وملفات الصوت إن وُجدت مرقمة بخطواته', () => {
  const s = fs.readFileSync(path.join(PHYS, 'lessons', '1-1', 'index.html'), 'utf8');
  const segs = s.match(/<div class="seg"/g) || []; assert.ok(segs.length >= 15, 'خطوات الدرس');
  assert.strictEqual((s.match(/class="seg"[^>]*data-n="[^"]{20,}"/g) || []).length, segs.length, 'لكل خطوة شرح مسموع');
  for (const t of ['المحاضرة', 'القوانين', 'الخلاصة', 'المسألة 1', 'المسألة 2', 'المسألة 3', 'تدرّب']) assert.ok(s.includes(`data-t="${t}"`), t);
  const au = path.join(PHYS, 'lessons', '1-1', 'audio');
  if (fs.existsSync(au)) for (const f of fs.readdirSync(au)) { const m = f.match(/^(\d\d)[nq]\.mp3$/); assert.ok(m && +m[1] < segs.length, f); }
});

uitest('درس الموضوع: زر «درس الموضوع كاملاً» في مسار واجبات الفصل الأول (الموضوع الأول فقط) وفي «المسائل» لدرس السعة', async (env) => {
  const pg = await env.page();
  await pg.go('#/hwpath/1'); await pg.waitForSelector('.hwtp');
  assert.strictEqual(await pg.$$eval('.hwtp a.lesson', (l) => l.length), 1, 'درس واحد جاهز');
  assert.strictEqual(await pg.getAttribute('.hwtp >> nth=0 >> a.lesson', 'href'), 'lessons/1-1/');
  assert.strictEqual(await overflow(pg), null);
  const p2 = await env.page(withAt({ ch: 1, t: '3-1' })); await p2.go('#/reach/pr'); await p2.waitForSelector('a.lesson');
  assert.match(norm(await p2.textContent('a.lesson')), /درس الموضوع كاملاً/);
  const p3 = await env.page(withAt({ ch: 2, t: '5-2' })); await p3.go('#/reach/pr'); await p3.waitForSelector('.rpages');
  assert.strictEqual(await p3.$('a.lesson'), null, 'لا درس لمواضيع لم تُبنَ بعد');
  assert.deepStrictEqual([...pg.errors, ...p2.errors, ...p3.errors], []);
});

uitest('درس الموضوع: الصفحة تعمل على الهاتف، والقفز إلى المسألة الأولى يكتب الحل كاملاً، وزر العودة إلى الكنز', async (env) => {
  const pg = await env.page();
  await pg.goto(env.base + 'lessons/1-1/'); await pg.waitForSelector('#chips button');
  assert.strictEqual(await pg.$$eval('#chips button', (l) => l.length), 7);
  assert.strictEqual(await pg.getAttribute('#kback', 'href'), '../../#/hwpath/1');
  await pg.selectOption('#spd', '40'); // فوري (الصوت ملغى حالياً)
  await pg.click('#chips button >> nth=3'); await pg.waitForFunction(() => document.querySelectorAll('.part.show').length >= 5, null, { timeout: 15000 });
  assert.match(norm(await pg.textContent('.part >> nth=3')), /C = 17\.7 pF/);
  assert.strictEqual(await overflow(pg), null);
  await pg.click('#chips button >> nth=6'); await pg.fill('.ex input >> nth=0', '2.5'); await pg.fill('.ex input >> nth=1', '2.5'); await pg.click('[data-exchk]');
  assert.match(norm(await pg.textContent('.ex .fb')), /ممتاز/);
  assert.deepStrictEqual(pg.errors, []);
});

uitest('خرائط الموضوع (الفصل الثالث، الموضوع الأول): الزر في مسار الواجبات، والأقسام السبعة، وشجرة الحل، والأنماط، والاختبار', async (env) => {
  const pg = await env.page();
  await pg.go('#/hwpath/3'); await pg.waitForSelector('.hwtp');
  assert.strictEqual(await pg.getAttribute('.hwtp >> nth=0 >> a.lesson', 'href'), 'lessons/3-1/');
  assert.match(norm(await pg.textContent('.hwtp >> nth=0 >> a.lesson')), /خرائط الموضوع/);
  const p2 = await env.page();
  await p2.goto(env.base + 'lessons/3-1/'); await p2.waitForSelector('#tabs button');
  assert.strictEqual(await p2.$$eval('#tabs button', (l) => l.length), 7);
  assert.strictEqual(await p2.getAttribute('#kback', 'href'), '../../#/hwpath/3');
  await p2.click('#tabs button >> nth=2');
  await p2.click('#a1 [data-v=L]'); await p2.click('#a2 [data-v=ef]'); await p2.click('#a3o [data-v=I]');
  assert.match(norm(await p2.textContent('#path')), /XL = 2πfL/);
  assert.match(norm(await p2.textContent('#path')), /تيار مؤثر/);
  await p2.click('#tabs button >> nth=4');
  assert.strictEqual(await p2.$$eval('.pat', (l) => l.length), 3);
  const a = await p2.evaluate(() => { const p = __lesson.P[1]; return p.gen().a > 0; }); assert.ok(a);
  await p2.click('#tabs button >> nth=6');
  for (let i = 0; i < 6; i++) { const k = await p2.evaluate((i) => __lesson.Q[i][3], i); await p2.click(`.mq >> nth=${i} >> button >> nth=${k}`); }
  assert.match(norm(await p2.textContent('#score')), /6 من 6/);
  assert.strictEqual(await overflow(p2), null);
  assert.deepStrictEqual([...pg.errors, ...p2.errors], []);
});
