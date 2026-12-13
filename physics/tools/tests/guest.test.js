// دخول الزائر (للمدرسين وأولياء الأمور ومن يريد أن يرى المنصة قبل التسجيل):
// نقرة واحدة لاختيار النوع، لا يُحفظ شيء (لا تقدّم ولا درجات ولا بطاقات باسمه)، وشريط يدعوه إلى التسجيل،
// والأستاذ يرى عدد الزوار حسب النوع بلا أسماء.
const assert = require('assert');
const { overflow, norm, phpServer } = require('./helpers.js');
const G = (name, fn) => uitest('دخول الزائر: ' + name, fn);

async function guestIn(env, type = 'teacher', opt = {}) {
  const pg = await env.page(Object.assign({ user: null }, opt)); await pg.go('#/login');
  await pg.click('a[href="#/guest"]'); await pg.waitForSelector('#gtypes');
  await pg.click(`#gtypes button[data-g="${type}"]`); await pg.waitForSelector('#gstrip'); await pg.waitForSelector('#view .tiles, #view .task'); return pg; // تكتمل الرئيسية قبل الانتقال
}

G('رابط «تصفّح كزائر» في صفحة الدخول، ثم اختيار النوع بنقرة واحدة', async (env) => {
  const pg = await env.page({ user: null }); await pg.go('#/login');
  assert.match(norm(await pg.textContent('a[href="#/guest"]')), /تصفّح كزائر/);
  await pg.click('a[href="#/guest"]'); await pg.waitForSelector('#gtypes');
  assert.deepStrictEqual(await pg.$$eval('#gtypes button', (l) => l.map((b) => [b.dataset.g, b.querySelector('b').textContent.trim()])),
    [['teacher', 'مدرّس'], ['parent', 'وليّ أمر'], ['student', 'طالب']]);
  assert.match(norm(await pg.textContent('#view')), /لا يُحفظ شيء/);
  assert.strictEqual(await overflow(pg), null);
  await pg.click('#gtypes button[data-g="parent"]'); await pg.waitForSelector('#gstrip');
  assert.strictEqual(await pg.evaluate(() => location.hash), '#/home', 'لا اختبار تحديد مستوى للزائر');
  assert.match(norm(await pg.textContent('#gstrip')), /تتصفّح كزائر/);
  assert.match(norm(await pg.textContent('#gstrip a')), /سجّل باسمك لتحفظ تقدمك/);
  assert.match(norm(await pg.textContent('#who')), /زائر/);
  assert.strictEqual(await pg.$('#hinv'), null, 'لا دعوة باسمه');
  await pg.waitForSelector('#view .tiles'); assert.strictEqual(await pg.$('.task.diag'), null, 'لا يُدعى الزائر إلى اختبار تحديد المستوى');
  assert.strictEqual(await overflow(pg), null); assert.deepStrictEqual(pg.errors, []);
});

G('الزائر يتنقّل في كل الأقسام والفصول مفتوحة له، والشريط في كل صفحة', async (env) => {
  const pg = await guestIn(env);
  for (const h of ['#/path', '#/ch/5', '#/train', '#/exams', '#/lab', '#/me', '#/wz']) {
    await pg.go(h); await pg.waitForSelector('#gstrip'); assert.strictEqual(await pg.evaluate(() => location.hash), h, h);
  }
  await pg.go('#/path'); assert.strictEqual(await pg.$$eval('#view .lock', (l) => l.length), 0, 'كل الفصول مفتوحة');
  await pg.go('#/exam/daily'); await pg.waitForSelector('#ego'); assert.strictEqual(await pg.$('#ewho'), null, 'لا يرسل ورقة إلى الأستاذ');
  await pg.go('#/teacher'); await pg.waitForSelector('#gstrip'); assert.notStrictEqual(await pg.evaluate(() => location.hash), '#/teacher');
  assert.deepStrictEqual(pg.errors, []);
});

G('لا يُحفظ للزائر شيء: لا تقدّم في الجهاز ولا درجات، ولا زر مشاركة نتيجة ولا تحدٍّ باسمه', async (env) => {
  const pg = await guestIn(env, 'student');
  await pg.go('#/quiz/1/mcq');
  for (let i = 0; i < 40; i++) {
    await pg.waitForSelector('.opts button:not([disabled]), .res');
    if (await pg.$('.res')) break;
    await pg.locator('.opts button').first().click(); await pg.waitForSelector('#nx');
    if (i === 0) assert.strictEqual(await pg.$('#gch'), null, 'لا تحدٍّ باسم الزائر');
    await pg.click('#nx');
  }
  await pg.waitForSelector('.res'); assert.strictEqual(await pg.$('#gshare'), null, 'لا بطاقة نتيجة باسم الزائر');
  const keys = await pg.evaluate(() => Object.keys(localStorage));
  assert.ok(!keys.some((k) => /guest/.test(k)), 'لا شيء للزائر في ذاكرة الجهاز الدائمة: ' + keys.join(','));
  assert.deepStrictEqual(await pg.evaluate(() => JSON.parse(localStorage.getItem('plat-demo')).attempts), []);
  // ما أجاب عنه يبقى في هذه الجلسة فقط (هدف اليوم في الرئيسية)
  await pg.go('#/home'); await pg.waitForSelector('#gstrip');
  assert.deepStrictEqual(pg.errors, []);
});

G('«سجّل باسمك» تُنهي التصفّح كزائر وتفتح صفحة الدخول', async (env) => {
  const pg = await guestIn(env);
  await pg.click('#gstrip a'); await pg.waitForSelector('a[href="#/guest"]');
  assert.strictEqual(await pg.evaluate(() => location.hash), '#/login'); assert.strictEqual(await pg.$('#gstrip'), null);
  await pg.go('#/path'); await pg.waitForFunction(() => location.hash === '#/login'); // لم يعد زائراً: الصفحات تطلب الدخول
});

G('الأستاذ يرى عدد الزوار حسب النوع بلا أسماء', async (env) => {
  const pg = await env.page({ user: 'teacher', init: () => { localStorage.setItem('plat-demo-visits', JSON.stringify([{ day: new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10), src: 'g_teacher', n: 3 }, { day: new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10), src: 'g_parent', n: 2 }])); } });
  await pg.go('#/teacher'); await pg.waitForSelector('#guests');
  const t = norm(await pg.textContent('#guests')); assert.match(t, /٣\s*مدرّس/); assert.match(t, /٢\s*وليّ أمر/); assert.match(t, /٠\s*طالب/);
});

/* ---------- الخادم ---------- */
test('دخول الزائر (الخادم): الزيارة تُعدّ حسب نوع الزائر بلا اسم، وتظهر في إحصاءات الأستاذ', async () => {
  const srv = await phpServer();
  try {
    const T = await srv.teacher();
    for (const s of ['g_teacher', 'g_teacher', 'g_parent', 'g_student']) await srv.api('visit', { src: s });
    const v = (await srv.api('stats', {}, T)).visits;
    const by = {}; v.forEach((x) => (by[x.src] = (by[x.src] || 0) + x.n));
    assert.strictEqual(by.g_teacher, 1, 'مرة لكل جهاز في اليوم'); assert.strictEqual(by.g_parent, 1); assert.strictEqual(by.g_student, 1);
    assert.strictEqual((await srv.sql('SELECT count(*) n FROM users'))[0].n, 1, 'لا حساب للزائر');
  } finally { srv.stop(); }
});
