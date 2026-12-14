// فحوص «أين وصلت»: كل طالب (من الأمراء أو غيرهم) يحدد الدرس الذي وصل إليه، فتظهر له أيقونات الدرس:
// الشرح، المسائل (أمثلة الكتاب ومسائله من ملزمة الواجبات)، اختبر نفسك، وزاريات الدرس (كلاميات ومسائل).
// طالب الأمراء يبدأ من موضع شعبته («أين وصلنا» عند الأستاذ) ويستطيع تغييره، والأستاذ يرى في لوحة الشعبة من تأخر عنها.
const assert = require('assert'), fs = require('fs'), path = require('path');
const { phpServer, overflow, norm, PHYS } = require('./helpers.js');
const BOYS = 'ثانوية الأمراء للبنين';
const MAP = () => JSON.parse(fs.readFileSync(path.join(PHYS, 'content', 'hwmap.json'), 'utf8'));

test('أين وصلت (البيانات): خريطة مسائل الدروس محدّثة، وكل درس فيها يشير إلى صفحات موجودة من ملزمة الواجبات', () => {
  const { build } = require('../build_hwmap.js'); assert.strictEqual(fs.readFileSync(path.join(PHYS, 'content', 'hwmap.json'), 'utf8'), build(), 'شغّل node physics/tools/build_hwmap.js');
  const M = MAP(); assert.deepStrictEqual(Object.keys(M).map(Number), [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  for (const ch in M) { const bank = JSON.parse(fs.readFileSync(path.join(PHYS, 'content', 'bank', 'ch' + ch + '.json'), 'utf8')), nums = bank.topics.map((t) => t.num);
    for (const [t, l] of Object.entries(M[ch].topics)) { assert.ok(nums.includes(t), 'درس غير موجود ' + t); for (const n of l) assert.ok(M[ch].pages.some((p) => p[1] === n), ch + ': ' + t + ' → ' + n); } }
  // الفصل الثاني: الدرس 5-2 (القوة الدافعة الحركية) = الموضوع الأول في ملزمة الواجبات (الصفحات ١ إلى ٦)
  assert.deepStrictEqual(M[2].pages.filter((p) => p[1] === 1).map((p) => p[0]), [1, 2, 3, 4, 5, 6]);
  assert.deepStrictEqual(M[2].pages.find((p) => p[0] === 3).slice(1, 3), [1, 'ex']); assert.deepStrictEqual(M[2].pages.find((p) => p[0] === 5).slice(1, 3), [1, 'hw']);
});

test('أين وصلت (الخادم): لوحة الشعبة تُظهر لكل طالب الدرس الذي حدده لنفسه', async () => {
  const srv = await phpServer(); try {
    const T = await srv.teacher(), A1 = await srv.umaraa(1, 'علي حسن', 'أ', BOYS); await srv.umaraa(2, 'كرار علي', 'أ', BOYS);
    await srv.api('progress_put', { data: { at: { ch: 2, t: '5-2' }, days: {} } }, A1);
    const V = await srv.api('sec_view', { sec: 'بنين|أ' }, T), by = Object.fromEntries(V.students.map((r) => [r.name, r]));
    assert.deepStrictEqual(by['علي حسن'].at, { ch: 2, t: '5-2' }); assert.strictEqual(by['كرار علي'].at, null);
  } finally { await srv.stop(); }
});

/* ============================== الواجهة ============================== */
const U = (name, fn) => uitest('أين وصلت: ' + name, fn);
const prog = (pg, id = 's1001') => pg.evaluate((k) => JSON.parse(localStorage.getItem(k) || 'null'), 'plat-prog:' + id);
const PLACED = { place: { kind: 'studied', upto: [1], pct: 80, day: '2026-01-01' } };
const withAt = (at, more) => ({ store: { 'plat-prog:s1001': JSON.stringify(Object.assign({}, PLACED, at ? { at } : {}, more)) } });

U('في الرئيسية «أين وصلت» مكان «حسابي» المكرر (حسابي في الشريط السفلي)', async (env) => {
  const pg = await env.page(); await pg.go('#/home'); await pg.waitForSelector('a.tile[href="#/reach"]');
  assert.strictEqual(await pg.$('.tiles a.tile[href="#/me"]'), null); assert.match(norm(await pg.textContent('a.tile[href="#/reach"]')), /أين وصلت/);
  assert.ok(await pg.$('.nav a[href="#/me"]'), 'حسابي باقٍ في الشريط السفلي');
});

U('يختار الطالب الفصل ثم الدرس بترتيب الملزمة، فتظهر أيقونات الدرس الخمس', async (env) => {
  const pg = await env.page(); await pg.go('#/reach'); await pg.waitForSelector('.rchs a');
  await pg.click('.rchs a[data-ch="2"]'); await pg.waitForSelector('.rtps button');
  const tps = await pg.$$eval('.rtps button', (l) => l.map((b) => b.dataset.t)); assert.deepStrictEqual(tps.slice(0, 3), ['1-2', '2-2', '3-2'], 'بترتيب الملزمة');
  await pg.click('.rtps button[data-t="5-2"]'); await pg.waitForSelector('.ricons');
  assert.deepStrictEqual((await prog(pg)).at, { ch: 2, t: '5-2' });
  const I = await pg.$$eval('.ricons a', (l) => l.map((a) => [a.id, a.textContent.replace(/\s+/g, ' ').trim(), a.getAttribute('href')]));
  assert.deepStrictEqual(I.map((x) => x[0]), ['rk-book', 'rk-pr', 'rk-test', 'rk-wz', 'rk-en']);
  assert.match(I[0][1], /الشرح/); assert.match(I[1][1], /المسائل/); assert.match(I[2][1], /اختبر نفسك/); assert.match(I[3][1], /وزاريات الدرس/); assert.match(I[4][1], /إثرائي/); assert.strictEqual(I[4][2], '#/reach/en');
  assert.strictEqual(I[2][2], '#/practice/2/5-2'); assert.match(norm(await pg.textContent('#view')), /القوة الدافعة الكهربائية الحركية/);
  assert.strictEqual(await overflow(pg), null); assert.deepStrictEqual(pg.errors, []);
  await pg.go('#/home'); await pg.waitForSelector('a.tile[href="#/reach"]'); assert.match(norm(await pg.textContent('a.tile[href="#/reach"]')), /القوة الدافعة/);
});

U('المسائل: قوانين الدرس وأمثلة الكتاب المحلولة وحل مسائل الكتاب من ملزمة الواجبات، ومسائل بتصحيح فوري', async (env) => {
  const pg = await env.page(withAt({ ch: 2, t: '5-2' })); await pg.go('#/reach/pr'); await pg.waitForSelector('.rpages');
  const G = await pg.$$eval('.rpages h2', (l) => l.map((h) => h.textContent.trim())); assert.deepStrictEqual(G, ['القوانين وطريقة الحل', 'أمثلة الكتاب (المسائل المحلولة)', 'مسائل الكتاب (حل الواجبات)']);
  const hrefs = await pg.$$eval('.rpages a', (l) => l.map((a) => a.getAttribute('href')));
  assert.ok(hrefs.includes('https://hasanaldahar-ux.github.io/sharh/w2/3/') && hrefs.includes('https://hasanaldahar-ux.github.io/sharh/w2/5/'), hrefs.join(' '));
  assert.ok(await pg.$('a[href="#/prob/2/5-2"]'), 'مسائل المنصة بتصحيح فوري');
  assert.strictEqual(await overflow(pg), null); assert.deepStrictEqual(pg.errors, []);
});

U('وزاريات الدرس: قسمان، الكلاميات الوزارية والمسائل الوزارية، وكلٌّ يفتح أسئلته', async (env) => {
  const pg = await env.page(withAt({ ch: 2, t: '5-2' })); await pg.go('#/reach/wz'); await pg.waitForSelector('#rwth');
  assert.match(norm(await pg.textContent('#rwth')), /الكلاميات الوزارية.*[١-٩]/); assert.match(norm(await pg.textContent('#rwpr')), /المسائل الوزارية.*[١-٩]/);
  await pg.click('#rwpr'); await pg.waitForSelector('.qc'); assert.match(norm(await pg.textContent('#view')), /ساق/);
  await pg.go('#/reach/wz'); await pg.waitForSelector('#rwth'); await pg.click('#rwth'); await pg.waitForSelector('.qc'); assert.deepStrictEqual(pg.errors, []);
});

U('طالب الأمراء يبدأ من موضع شعبته ويستطيع أن يحدد موضعه إن كان متأخراً؛ والأستاذ يرى من تأخر عن الشعبة', async (env) => {
  const cls = JSON.stringify({ seq: 0, tasks: [], subs: [], reach: { 'الأمراء|أ': { chs: [1, 2], ch: 2, t: '8-2', title: 'الفيض المغناطيسي' } } });
  const pg = await env.page({ store: { 'plat-demo-class': cls } }); await pg.go('#/reach'); await pg.waitForSelector('.ricons');
  assert.match(norm(await pg.textContent('#view')), /حسب شعبتك/); assert.match(norm(await pg.textContent('#view')), /الفيض المغناطيسي/);
  await pg.click('#rchg'); await pg.waitForSelector('.rtps button'); await pg.click('.rtps button[data-t="5-2"]'); await pg.waitForSelector('.ricons');
  assert.match(norm(await pg.textContent('#view')), /شعبتك وصلت إلى.*الفيض المغناطيسي/);
  const P = await prog(pg);
  const t = await env.page({ user: 'teacher', store: { 'plat-demo-class': cls, 'plat-prog:s1001': JSON.stringify(P) } });
  await t.go('#/class/s/' + encodeURIComponent('الأمراء|أ')); await t.waitForSelector('.srow');
  assert.match(norm(await t.textContent('.srow')), /موضعه: الفصل الثاني.*متأخر عن الشعبة/);
});

U('حين يتقن الطالب درسه تسأله المنصة «هل انتقلت إلى الدرس التالي؟»، ومهمة اليوم تتبع موضعه', async (env) => {
  const pg0 = await env.page(); await pg0.go('#/home'); await pg0.waitForSelector('a.tile[href="#/reach"]');
  const ids = await pg0.evaluate(async () => (await (await fetch('content/bank/ch2.json')).json()).qs.filter((q) => q.t === '5-2').map((q) => q.id));
  const m = Object.fromEntries(ids.map((k) => [k, 4]));
  const pg = await env.page(withAt({ ch: 2, t: '5-2' }, { m })); await pg.go('#/reach'); await pg.waitForSelector('#rnext');
  await pg.click('#rnext'); await pg.waitForFunction(async () => (JSON.parse(localStorage.getItem('plat-prog:s1001')).at || {}).t === '6-2');
  const p2 = await env.page(withAt({ ch: 2, t: '9-2' })); await p2.go('#/home'); await p2.waitForSelector('.task[href^="#/practice/"]');
  assert.strictEqual(await p2.getAttribute('.task[href^="#/practice/"]', 'href'), '#/practice/2/' + encodeURIComponent('9-2'));
});

/* ============================== إثرائي ============================== */
const EN = (ch) => JSON.parse(fs.readFileSync(path.join(PHYS, 'content', 'enrich', 'ch' + ch + '.json'), 'utf8'));
test('إثرائي (البيانات): الملفات محدّثة من مصادرها، ولكل درس من الفصول الثلاثة الأولى أسئلة ومسائل إثرائية', () => {
  const { build } = require('../build_enrich.js'), B = build();
  for (const ch in B) assert.strictEqual(fs.readFileSync(path.join(PHYS, 'content', 'enrich', 'ch' + ch + '.json'), 'utf8'), B[ch], 'شغّل node physics/tools/build_enrich.js');
  const ids = new Set();
  for (const ch of [1, 2, 3]) { const E = EN(ch), bank = JSON.parse(fs.readFileSync(path.join(PHYS, 'content', 'bank', 'ch' + ch + '.json'), 'utf8'));
    for (const it of E.items) { assert.ok(bank.topics.some((t) => t.num === it.t), 'درس غير موجود ' + it.t); assert.ok(!ids.has(it.id), 'مكرر ' + it.id); ids.add(it.id);
      assert.ok(['th', 'pr'].includes(it.k)); assert.ok(it.q.length > 20 && it.a.length > 10, it.id); assert.ok(!/\$/.test(it.q + it.a), 'رمز $ متبقٍ في ' + it.id); }
    for (const tp of bank.topics) assert.ok(E.items.some((x) => x.t === tp.num), 'لا إثرائي للدرس ' + tp.num);
    assert.ok(E.items.filter((x) => x.k === 'pr').length >= 8, 'مسائل الفصل ' + ch); }
});

U('إثرائي: قسمان، أسئلة إثرائية ومسائل إثرائية للدرس، وتقييمها لا يدخل دفتر الأخطاء', async (env) => {
  const pg = await env.page(withAt({ ch: 1, t: '4-1' })); await pg.go('#/reach/en'); await pg.waitForSelector('#reth');
  assert.match(norm(await pg.textContent('#view')), /العازل الكهربائي/); assert.match(norm(await pg.textContent('#reth')), /أسئلة إثرائية.*[١-٩]/); assert.match(norm(await pg.textContent('#repr')), /مسائل إثرائية.*[١-٩]/);
  await pg.click('#repr'); await pg.waitForSelector('.qc'); assert.match(norm(await pg.textContent('.qc .tag')), /مسألة إثرائية/);
  assert.ok(await pg.$('.qc .mth'), 'الرموز في سطر من اليسار إلى اليمين');
  await pg.click('#show'); await pg.waitForSelector('.ans'); await pg.click('.self button[data-s="0"]');
  const P = await prog(pg); assert.deepStrictEqual(P.wrong || {}, {}, 'الإثرائي لا يدخل دفتر الأخطاء'); assert.strictEqual(Object.values(P.en || {})[0], 0);
  assert.strictEqual(await overflow(pg), null); assert.deepStrictEqual(pg.errors, []);
});
