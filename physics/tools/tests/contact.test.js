// «عن الأستاذ» ومراسلته (الأستاذ 2026-12-15: «لا يوجد باب لمراسلتي ولا لمواقع تواصلي ولا يعرف الطالب عني أي شيء + لا توجد لوحة تحكم لي»،
// و«كيف يصوّر الطالب إجابته ويرسلها»): صفحة #/about فيها تعريف الأستاذ وحساباته (من config.js) وصندوق «راسل الأستاذ»،
// والأستاذ يقرأ الرسائل ويرد من لوحته، والرد يصل إلى الطالب. وزر واضح لإرسال ورقة الامتحان، ودخول الأستاذ ظاهر في صفحة الدخول.
const assert = require('assert');
const { phpServer, norm } = require('./helpers.js');
const S = (name, fn) => test('مراسلة الأستاذ (الخادم): ' + name, async () => { const srv = await phpServer(); try { await fn(srv); } finally { await srv.stop(); } });

S('الطالب يرسل رسالة ويرى محادثته وحده، والأستاذ يقرأ ويرد، والرد يصل إلى الطالب', async (srv) => {
  const T = await srv.teacher(), a = await srv.student('علي حسن كاظم'), b = await srv.student('زينب علي جاسم');
  await assert.rejects(srv.api('msg_send', { body: 'سلام' }), (e) => e.status === 401);
  await assert.rejects(srv.api('msg_send', { body: '   ' }, a), /اكتب/);
  await srv.api('msg_send', { body: 'أستاذ، ما الفرق بين السعة والشحنة؟' }, a);
  await srv.api('msg_send', { body: 'متى الامتحان؟' }, b);
  const ma = await srv.api('msg_mine', {}, a); assert.deepStrictEqual(ma.map((m) => [m.mine, m.body]), [[true, 'أستاذ، ما الفرق بين السعة والشحنة؟']]);
  await assert.rejects(srv.api('msg_inbox', {}, a), (e) => e.status === 403);
  const box = await srv.api('msg_inbox', {}, T); assert.strictEqual(box.length, 2); const ra = box.find((x) => x.name === 'علي حسن كاظم');
  assert.strictEqual(ra.unread, 1); assert.match(ra.last, /السعة/); assert.strictEqual(ra.school, 'إعدادية الكرخ');
  const th = await srv.api('msg_thread', { user: ra.user }, T); assert.strictEqual(th.msgs.length, 1);
  assert.strictEqual((await srv.api('msg_inbox', {}, T)).find((x) => x.user === ra.user).unread, 0, 'قُرئت');
  await srv.api('msg_reply', { user: ra.user, body: 'السعة نسبة الشحنة إلى فرق الجهد.' }, T);
  const ma2 = await srv.api('msg_mine', {}, a); assert.deepStrictEqual(ma2.map((m) => m.mine), [true, false]); assert.match(ma2[1].body, /نسبة الشحنة/);
  assert.strictEqual((await srv.api('msg_mine', {}, b)).length, 1, 'رد الأستاذ لعلي لا يصل إلى زينب');
});
S('حد الرسائل: عشرون رسالة في اليوم لكل طالب، والنص لا يزيد على ألف حرف', async (srv) => {
  const a = await srv.student();
  await assert.rejects(srv.api('msg_send', { body: 'أ'.repeat(1001) }, a), /ألف/);
  for (let i = 0; i < 20; i++) await srv.api('msg_send', { body: 'رسالة ' + i }, a);
  await assert.rejects(srv.api('msg_send', { body: 'زيادة' }, a), /كثيرة/);
});

/* ============================== الواجهة ============================== */
const LINKS = { whatsapp: '9647700000000', telegram: 'dahr_physics', instagram: 'dahr.physics', tiktok: 'dahr.physics', facebook: 'dahr.physics', youtube: '@dahrphysics' };
const withCfg = (links) => `(() => { let c; Object.defineProperty(window, 'PLATFORM_CONFIG', { configurable: true, get: () => c, set: (v) => { c = v; if (c) c.teacher = Object.assign({}, c.teacher, { links: ${JSON.stringify(links)} }); } }); })()`;
const U = (name, fn) => uitest('عن الأستاذ: ' + name, async (env) => { const srv = await phpServer(); try { await fn(env, srv); } finally { await srv.stop(); } });
const as = async (env, srv, token, opt = {}) => { const pg = await env.page(Object.assign({ user: null }, opt));
  const user = token ? await srv.api('me', {}, token) : null;
  await pg.context().addInitScript(([s, id]) => { localStorage.setItem('fahm-php', '1'); if (s && !localStorage.getItem('fahm-session')) localStorage.setItem('fahm-session', s);
    if (id) { const k = 'plat-prog:' + id; if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify({ place: { kind: 'studied', upto: [1], pct: 80, day: '2026-01-01' } })); } }, [token ? JSON.stringify({ token, user }) : '', user ? user.id : '']);
  pg.at = (h) => pg.goto(srv.url + 'physics/index.html' + h); return pg; };

U('صفحة الأستاذ: اسمه وتعريفه وحساباته، ومن الرئيسية يصل إليها الطالب، ويراسله ويرى الرد', async (env, srv) => {
  const T = await srv.teacher(), a = await srv.student('علي حسن كاظم');
  const pg = await as(env, srv, a, { init: withCfg(LINKS) }); await pg.at('#/home'); await pg.waitForSelector('a[href="#/about"]');
  await pg.click('a[href="#/about"]'); await pg.waitForSelector('#about');
  assert.match(norm(await pg.textContent('#about')), /عبد الحسن الدهر/);
  const hrefs = await pg.$$eval('#soc a', (l) => l.map((a) => a.href));
  for (const re of [/wa\.me\/9647700000000/, /t\.me\/dahr_physics/, /instagram\.com\/dahr\.physics/, /tiktok\.com\/@dahr\.physics/, /facebook\.com\/dahr\.physics/, /youtube\.com\/@dahrphysics/]) assert.ok(hrefs.some((h) => re.test(h)), 'رابط ' + re);
  await pg.fill('#msgT', 'أستاذ، عندي سؤال عن المتسعة'); await pg.click('#msgGo');
  await pg.waitForFunction(() => /عندي سؤال عن المتسعة/.test(document.querySelector('#msgs')?.textContent || ''));
  const u = (await srv.api('msg_inbox', {}, T))[0].user; await srv.api('msg_reply', { user: u, body: 'تفضل، اسأل' }, T);
  await pg.reload(); await pg.waitForSelector('#msgs .m.t'); assert.match(norm(await pg.textContent('#msgs .m.t')), /تفضل، اسأل/);
  assert.deepStrictEqual(pg.errors, []);
});
U('بلا روابط في الإعداد: لا أزرار فارغة، وصندوق المراسلة باقٍ', async (env, srv) => {
  const a = await srv.student(); const pg = await as(env, srv, a, { init: withCfg({}) }); await pg.at('#/about'); await pg.waitForSelector('#about');
  assert.strictEqual((await pg.$$('#soc a')).length, 0); assert.ok(await pg.isVisible('#msgT'));
});
U('لوحة الأستاذ: «رسائل الطلاب» بعدد غير المقروء، ويرد منها', async (env, srv) => {
  const T = await srv.teacher(), a = await srv.student('علي حسن كاظم'); await srv.api('msg_send', { body: 'متى الامتحان الشهري؟' }, a);
  const pg = await as(env, srv, T, { width: 1280 }); await pg.at('#/teacher'); await pg.waitForSelector('#inbox .ibx');
  assert.match(norm(await pg.textContent('#inbox')), /رسائل الطلاب/); assert.match(norm(await pg.textContent('#inbox .ibx')), /علي حسن كاظم.*متى الامتحان/);
  await pg.click('#inbox .ibx'); await pg.waitForSelector('#rplT'); await pg.fill('#rplT', 'يوم الأحد'); await pg.click('#rplGo');
  await pg.waitForFunction(() => /يوم الأحد/.test(document.querySelector('#thr')?.textContent || ''));
  assert.match((await srv.api('msg_mine', {}, a))[1].body, /يوم الأحد/); assert.deepStrictEqual(pg.errors, []);
});
U('ورقة الامتحان: بطاقة واضحة في الامتحانات «امتحان يصحّحه الأستاذ» تفتح الامتحان والأستاذ مختار للتصحيح', async (env, srv) => {
  const T = await srv.teacher(); await srv.api('papers_put', { from: 'all' }, T);
  const a = await srv.student(); const pg = await as(env, srv, a); await pg.at('#/exams'); await pg.waitForSelector('a.paperc');
  assert.match(norm(await pg.textContent('a.paperc')), /يصحّحه الأستاذ/); assert.match(norm(await pg.textContent('a.paperc')), /صوّر/);
  await pg.click('a.paperc'); await pg.waitForSelector('#ewho a.on'); assert.strictEqual(await pg.getAttribute('#ewho a.on', 'data-v'), 'tch');
});
U('صفحة الدخول: «دخول الأستاذ» ظاهر، يفتح الدخول برقم الهاتف وكلمة المرور', async (env, srv) => {
  const pg = await as(env, srv, null, { width: 1280 }); await pg.at('#/login'); await pg.waitForSelector('a.tlogin');
  assert.match(norm(await pg.textContent('a.tlogin')), /دخول الأستاذ/); await pg.click('a.tlogin'); await pg.waitForFunction(() => location.hash === '#/public');
});
