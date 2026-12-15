// ضوابط التسجيل (الأستاذ 2026-12-15: «حتى لا يكون الدخول همجياً ومجرد أرقام»، مع بقاء التسجيل سريعاً لروابط التسويق):
// اسم عربي ثلاثي حقيقي، هاتف الطالب ورمز سري من ٤ أرقام (يدخل بهما من أي جهاز)، حد للحسابات لكل جهاز وشبكة،
// والحسابات المشكوك فيها والمدارس الجديدة تظهر للأستاذ ليراجعها. وأول خطوة على الهاتف: تثبيت التطبيق، ثم التسجيل.
const assert = require('assert');
const { phpServer, norm, overflow } = require('./helpers.js');
const S = (name, fn) => test('ضوابط التسجيل (الخادم): ' + name, async () => { const srv = await phpServer(); try { await fn(srv); } finally { await srv.stop(); } });
let n = 0; const ph = () => '0770' + String(1000000 + (++n) + Math.floor(Math.random() * 8e6)).slice(-7);
const Q = (o) => Object.assign({ name: 'علي حسن كاظم', gov: 'بغداد', school: 'إعدادية الكرخ', phone: ph(), pin: '2580', dev: 'd' + Math.random() }, o);

S('الاسم: ثلاث كلمات عربية حقيقية، بلا أرقام ولا حروف لاتينية ولا تكرار ولا كلمات مسيئة', async (srv) => {
  for (const bad of ['ali hasan kadhim', 'علي 123 حسن', 'علي علي علي', 'ااا ببب ججج', 'علي حسن', 'علي حسن حمار', 'ع ح ك'])
    await assert.rejects(srv.api('quick', Q({ name: bad })), /اسم/, 'قُبل: ' + bad);
  const r = await srv.api('quick', Q({ name: '  عبد الحسن   علي كاظم ' })); assert.strictEqual(r.user.name, 'عبد الحسن علي كاظم');
});

S('هاتف الطالب ورمز سري من ٤ أرقام: مطلوبان، والهاتف لا يتكرر، ويدخل بهما من جهاز آخر', async (srv) => {
  const p = ph();
  await assert.rejects(srv.api('quick', Q({ phone: '' })), /هاتف/);
  await assert.rejects(srv.api('quick', Q({ pin: '12' })), /رمز/);
  await assert.rejects(srv.api('quick', Q({ pin: '1111' })), /رمز/, 'رمز سهل التخمين');
  await srv.api('quick', Q({ phone: p, pin: '٢٥٨٠' }));
  await assert.rejects(srv.api('quick', Q({ phone: p, name: 'كرار محمد جاسم' })), /مسجل/);
  const s = await srv.api('signin', { phone: p, password: '2580' }); assert.strictEqual(s.user.name, 'علي حسن كاظم');
  await assert.rejects(srv.api('signin', { phone: p, password: '2581' }), /غير صحيحة/);
});

S('حد التسجيل: ثلاثة حسابات لكل جهاز في اليوم', async (srv) => {
  for (let i = 0; i < 3; i++) await srv.api('quick', Q({ dev: 'same-device', name: 'طالب رقم ' + ['أول', 'ثان', 'ثالث'][i] }));
  await assert.rejects(srv.api('quick', Q({ dev: 'same-device', name: 'طالب رقم رابع' })), /هذا الجهاز/);
});

S('المراجعة: المدرسة الجديدة والجهاز المكرر يظهران للأستاذ، فيقبل أو يحذف، والطالب لا يرى المراجعة', async (srv) => {
  const T = await srv.teacher();
  await srv.api('quick', Q({ school: 'إعدادية الكرخ', name: 'علي حسن كاظم' }));
  await srv.api('quick', Q({ school: 'إعدادية الكرخ', name: 'زيد حسن كاظم' }));
  const a = await srv.api('quick', Q({ school: 'مدرسة الضحك الأهلية', name: 'مصطفى علي جاسم' }));
  await srv.api('quick', Q({ dev: 'dup', name: 'كرار محمد جاسم' })); await srv.api('quick', Q({ dev: 'dup', name: 'حيدر محمد جاسم' }));
  const rv = await srv.api('review', {}, T);
  const why = Object.fromEntries(rv.map((r) => [r.name, r.why]));
  assert.match(why['مصطفى علي جاسم'], /مدرسة جديدة/); assert.match(why['حيدر محمد جاسم'], /الجهاز نفسه/);
  assert.ok(!('زيد حسن كاظم' in why), 'مدرسة معروفة وجهاز جديد: لا مراجعة');
  await assert.rejects(srv.api('review', {}, a.token), (e) => e.status === 403);
  await srv.api('review_ok', { id: rv.find((r) => r.name === 'مصطفى علي جاسم').id }, T);
  await srv.api('review_del', { id: rv.find((r) => r.name === 'حيدر محمد جاسم').id }, T);
  const left = (await srv.api('review', {}, T)).map((r) => r.name); assert.ok(!left.includes('مصطفى علي جاسم') && !left.includes('حيدر محمد جاسم'));
  await assert.rejects(srv.api('me', {}, a.token).then(() => srv.api('review_del', { id: a.user.id }, a.token)), (e) => e.status === 403);
});

/* ============================== الواجهة ============================== */
const U = (name, fn) => uitest('ضوابط التسجيل: ' + name, async (env) => { const srv = await phpServer(); try { await fn(env, srv); } finally { await srv.stop(); } });
const visitor = async (env, srv, opt = {}) => { const pg = await env.page({ user: null, width: opt.width });
  await pg.context().addInitScript(() => localStorage.setItem('fahm-php', '1')); pg.at = (h) => pg.goto(srv.url + 'physics/index.html' + h); return pg; };

U('على الهاتف: الخطوة الأولى تثبيت التطبيق، ثم التسجيل بالاسم والمدرسة وهاتف الطالب والرمز السري', async (env, srv) => {
  const pg = await visitor(env, srv); await pg.at('#/login'); await pg.waitForSelector('#step1');
  assert.match(norm(await pg.textContent('#steps')), /ثبّت التطبيق.*سجّل.*الإشعارات/);
  assert.ok(await pg.isVisible('#step1 #ins1'), 'زر التثبيت'); assert.ok(!(await pg.isVisible('#qf')), 'التسجيل بعد التثبيت');
  assert.strictEqual(await overflow(pg), null);
  await pg.click('#step1 .later'); await pg.waitForSelector('#qf', { state: 'visible' });
  await pg.fill('#qn', 'زينب علي حسين'); await pg.selectOption('#qg', 'البصرة'); await pg.fill('#qs', 'ثانوية العشار'); await pg.fill('#qp', '07712345678'); await pg.fill('#qpin', '2580');
  await pg.click('#qgo'); await pg.waitForFunction(() => /#\/(home|placement)/.test(location.hash));
  const s = await srv.api('signin', { phone: '07712345678', password: '2580' }); assert.strictEqual(s.user.name, 'زينب علي حسين');
  assert.deepStrictEqual(pg.errors, []);
});

U('في الحاسوب لا خطوة تثبيت، والخطأ في الاسم يظهر قبل الإرسال', async (env, srv) => {
  const pg = await visitor(env, srv, { width: 1280 }); await pg.at('#/login'); await pg.waitForSelector('#qf');
  assert.ok(!(await pg.$('#step1')) || !(await pg.isVisible('#step1')));
  await pg.fill('#qn', 'ali hasan kadhim'); await pg.selectOption('#qg', 'البصرة'); await pg.fill('#qs', 'ثانوية العشار'); await pg.fill('#qp', '07712345678'); await pg.fill('#qpin', '2580');
  await pg.click('#qgo'); await pg.waitForSelector('#qerr:not([hidden])'); assert.match(norm(await pg.textContent('#qerr')), /بالعربية/);
});

U('لوحة الأستاذ: قسم «حسابات للمراجعة» بزرّي «قبول» و«حذف»', async (env, srv) => {
  const T = await srv.api('setup', { code: (await srv.api('status'), require('fs').readFileSync(srv.dir + '/SETUP-CODE.txt', 'utf8').trim()), name: 'الأستاذ', phone: '07700000000', password: '12345678' });
  await srv.api('quick', Q({ school: 'مدرسة لم يكتبها أحد', name: 'مصطفى علي جاسم' }));
  const pg = await env.page({ user: null, width: 1280 });
  await pg.context().addInitScript((s) => { localStorage.setItem('fahm-php', '1'); localStorage.setItem('fahm-session', s); }, JSON.stringify(T));
  await pg.goto(srv.url + 'physics/index.html#/teacher'); await pg.waitForSelector('#rvw .rvi');
  assert.match(norm(await pg.textContent('#rvw')), /مصطفى علي جاسم.*مدرسة جديدة/);
  pg.once('dialog', (d) => d.accept()); await pg.click('#rvw .rvi .rvdel'); await pg.waitForFunction(() => !document.querySelector('#rvw .rvi'));
  assert.deepStrictEqual(await srv.api('review', {}, T.token), []);
});
