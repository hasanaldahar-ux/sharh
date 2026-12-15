// لوحة التحكم (الأستاذ 2026-12-16: «اعطني لوحة تحكم كاملة لإدارة التطبيق من داخله»):
// إعدادات الموقع من داخل التطبيق (تعريف الأستاذ وحساباته، إعلان في رئيسية الطلاب، موعد الامتحان الوزاري، فتح التسجيل أو إغلاقه)
// وإدارة الطلاب (تفاصيل الطالب، إيقاف حسابه وإعادته، تغيير رمزه السري، حذفه). الخادم: site، site_put، u_info، u_admin
const assert = require('assert');
const { phpServer, norm } = require('./helpers.js');
const S = (name, fn) => test('لوحة التحكم (الخادم): ' + name, async () => { const srv = await phpServer(); try { await fn(srv); } finally { await srv.stop(); } });

S('إعدادات الموقع: الأستاذ وحده يحفظها، وكل زائر يقرؤها', async (srv) => {
  const T = await srv.teacher(), a = await srv.student();
  const d = await srv.api('site'); assert.strictEqual(d.signup, 'open'); assert.deepStrictEqual(d.ann, null);
  const site = { teacher: { name: 'أ. عبد الحسن الدهر', title: 'ماجستير فيزياء', bio: 'نبذة قصيرة', links: { whatsapp: '07700000000', instagram: '@dahr', telegram: '', tiktok: '', facebook: '', youtube: '', bad: 'x' } },
    ann: { text: 'امتحان الفصل الثالث يوم الأحد', link: '#/exams' }, examDate: '2027-06-10', signup: 'closed' };
  await assert.rejects(srv.api('site_put', site, a), (e) => e.status === 403);
  await srv.api('site_put', site, T);
  const r = await srv.api('site');
  assert.strictEqual(r.teacher.bio, 'نبذة قصيرة'); assert.strictEqual(r.teacher.links.instagram, '@dahr'); assert.ok(!('bad' in r.teacher.links));
  assert.strictEqual(r.ann.text, 'امتحان الفصل الثالث يوم الأحد'); assert.strictEqual(r.examDate, '2027-06-10'); assert.strictEqual(r.signup, 'closed');
  await assert.rejects(srv.api('site_put', { examDate: 'غداً' }, T), /التاريخ/);
  await assert.rejects(srv.api('site_put', { ann: { text: 'x', link: 'javascript:alert(1)' } }, T), /الرابط/);
});
S('التسجيل المغلق: لا حساب جديد، ومن عنده حساب يدخل', async (srv) => {
  const T = await srv.teacher(); const ph = srv.sphone();
  await srv.api('quick', { name: 'حسن علي كاظم', gov: 'بغداد', school: 'إعدادية الكرخ', phone: ph, pin: '2580', dev: 'd1' });
  await srv.api('site_put', { signup: 'closed' }, T);
  await assert.rejects(srv.api('quick', { name: 'زيد علي كاظم', gov: 'بغداد', school: 'إعدادية الكرخ', phone: srv.sphone(), pin: '2580', dev: 'd2' }), /التسجيل مغلق/);
  assert.ok((await srv.api('signin', { phone: ph, password: '2580' })).token);
});
S('إدارة الطالب: تفاصيله، إيقافه يخرجه ويمنع دخوله، إعادته، رمز سري جديد، حذفه', async (srv) => {
  const T = await srv.teacher(); const ph = srv.sphone();
  const tok = (await srv.api('quick', { name: 'علي حسن كاظم', gov: 'بغداد', school: 'إعدادية الكرخ', phone: ph, pin: '2580', dev: 'd1' })).token;
  const id = +(await srv.api('me', {}, tok)).id;
  await assert.rejects(srv.api('u_info', { user: id }, tok), (e) => e.status === 403);
  const inf = await srv.api('u_info', { user: id }, T); assert.strictEqual(inf.user.name, 'علي حسن كاظم'); assert.strictEqual(inf.user.blocked, 0); assert.ok(Array.isArray(inf.attempts));
  await srv.api('u_admin', { user: id, op: 'block' }, T);
  await assert.rejects(srv.api('me', {}, tok), /موقوف|الجلسة/);
  await assert.rejects(srv.api('signin', { phone: ph, password: '2580' }), /موقوف/);
  await srv.api('u_admin', { user: id, op: 'unblock' }, T);
  const np = await srv.api('u_admin', { user: id, op: 'pin' }, T); assert.match(np.pin, /^\d{4}$/);
  await assert.rejects(srv.api('signin', { phone: ph, password: '2580' }), /غير صحيحة/);
  assert.ok((await srv.api('signin', { phone: ph, password: np.pin })).token);
  await assert.rejects(srv.api('u_admin', { user: +(await srv.api('me', {}, T)).id, op: 'del' }, T), /الأستاذ/);
  await srv.api('u_admin', { user: id, op: 'del' }, T);
  assert.strictEqual(srv.sql('SELECT count(*) n FROM users WHERE id = ' + id)[0].n, 0);
});

/* ============================== الواجهة ============================== */
const U = (name, fn) => uitest('لوحة التحكم: ' + name, async (env) => { const srv = await phpServer(); try { await fn(env, srv); } finally { await srv.stop(); } });
const as = async (env, srv, token, opt = {}) => { const pg = await env.page(Object.assign({ user: null }, opt));
  const user = token ? await srv.api('me', {}, token) : null;
  await pg.context().addInitScript(([s, id]) => { localStorage.setItem('fahm-php', '1'); if (s && !localStorage.getItem('fahm-session')) localStorage.setItem('fahm-session', s);
    if (id) { const k = 'plat-prog:' + id; if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify({ place: { kind: 'studied', upto: [1], pct: 80, day: '2026-01-01' } })); } }, [token ? JSON.stringify({ token, user }) : '', user ? user.id : '']);
  pg.at = (h) => pg.goto(srv.url + 'physics/index.html' + h); return pg; };

U('الإعدادات من داخل التطبيق: حسابات الأستاذ والإعلان تظهر للطالب فوراً', async (env, srv) => {
  const T = await srv.teacher(), a = await srv.student();
  const pg = await as(env, srv, T); await pg.at('#/teacher'); await pg.waitForSelector('nav.adm');
  await pg.click('nav.adm a[href="#/admin/site"]'); await pg.waitForSelector('#siteF');
  await pg.fill('#s_instagram', '@dahr.physics'); await pg.fill('#s_whatsapp', '07701112222'); await pg.fill('#s_bio', 'مدرس الفيزياء منذ عشرين سنة');
  await pg.fill('#s_ann', 'امتحان الفصل الثالث يوم الأحد'); await pg.click('#siteGo'); await pg.waitForFunction(() => /حُفظت/.test(document.body.textContent));
  assert.strictEqual((await srv.api('site')).teacher.links.instagram, '@dahr.physics');
  const ps = await as(env, srv, a); await ps.at('#/home'); await ps.waitForSelector('.ann');
  assert.match(norm(await ps.textContent('.ann')), /امتحان الفصل الثالث يوم الأحد/);
  await ps.at('#/about'); await ps.waitForSelector('#soc a');
  const hrefs = await ps.$$eval('#soc a', (l) => l.map((x) => x.href)); assert.ok(hrefs.some((h) => /instagram\.com\/dahr\.physics/.test(h))); assert.ok(hrefs.some((h) => /wa\.me\/9647701112222/.test(h)), hrefs.join(' '));
  assert.match(norm(await ps.textContent('#about')), /منذ عشرين سنة/);
  assert.deepStrictEqual(pg.errors, []); assert.deepStrictEqual(ps.errors, []);
});
U('الطلاب: بحث، وفتح الطالب، وإيقافه، ورمز سري جديد يظهر للأستاذ', async (env, srv) => {
  const T = await srv.teacher(); await srv.student('علي حسن كاظم'); await srv.student('زينب علي جاسم');
  const pg = await as(env, srv, T); await pg.at('#/admin/users'); await pg.waitForSelector('#ul .ur');
  assert.strictEqual((await pg.$$('#ul .ur')).length, 2);
  await pg.fill('#uq', 'زينب'); await pg.waitForFunction(() => document.querySelectorAll('#ul .ur').length === 1);
  await pg.click('#ul .ur'); await pg.waitForSelector('#ud');
  assert.match(norm(await pg.textContent('#ud')), /زينب علي جاسم/);
  pg.on('dialog', (d) => d.accept());
  await pg.click('#ud [data-op="block"]'); await pg.waitForFunction(() => /موقوف/.test(document.querySelector('#ud').textContent));
  assert.strictEqual(srv.sql("SELECT blocked FROM users WHERE name = 'زينب علي جاسم'")[0].blocked, 1);
  await pg.click('#ud [data-op="pin"]'); await pg.waitForFunction(() => /الرمز السري الجديد/.test(document.querySelector('#ud').textContent));
  assert.deepStrictEqual(pg.errors, []);
});
U('لوحة التحكم على الهاتف لا تخرج عن عرض الشاشة', async (env, srv) => {
  const { overflow } = require('./helpers.js');
  const T = await srv.teacher(); await srv.student();
  const pg = await as(env, srv, T, { width: 360 });
  for (const h of ['#/teacher', '#/admin/site', '#/admin/users']) { await pg.at(h); await pg.waitForSelector('nav.adm'); await pg.waitForTimeout(400); assert.strictEqual(await overflow(pg), null, h); }
});
