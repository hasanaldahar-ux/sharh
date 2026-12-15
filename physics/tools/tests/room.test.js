// المسابقة المباشرة (غرفة حتى عشرة طلاب): الخادم server/api.php (room_*) والواجهة #/room
const assert = require('assert');
const { phpServer, norm, overflow } = require('./helpers.js');

const S = (name, fn) => test('المسابقة المباشرة (الخادم): ' + name, async () => { const srv = await phpServer(); try { await fn(srv); } finally { await srv.stop(); } });
// تقديم ساعة الغرفة: الأوقات مخزنة بالثواني، فطرح ثوانٍ منها كمرور الوقت
const later = (srv, code, sec) => { srv.sql(`UPDATE rooms SET cur_at = cur_at - ${sec}, all_at = CASE WHEN all_at IS NULL THEN NULL ELSE all_at - ${sec} END WHERE code = '${code}'`);
  srv.sql(`UPDATE room_players SET cur_at = cur_at - ${sec}, all_at = CASE WHEN all_at IS NULL THEN NULL ELSE all_at - ${sec} END WHERE room = (SELECT id FROM rooms WHERE code = '${code}') AND cur_at IS NOT NULL`); };
const ansOf = (srv, code, i) => srv.sql(`SELECT qs FROM rooms WHERE code = '${code}'`).map((r) => JSON.parse(r.qs)[i])[0];
const J = (ch) => require('../../content/ch' + ch + '.json');
const correct = (srv, code, i) => { const r = ansOf(srv, code, i); return J(r[0]).mcq[r[1]].a; };

S('ينشئ الطالب غرفة برمز من أربعة أرقام، ويدخلها صديقه، ولا يُعرض الجواب قبل انتهاء السؤال', async (srv) => {
  const A = await srv.student('علي حسن كاظم'), B = await srv.student('كرار محمد جاسم');
  const r = await srv.api('room_new', { chs: [2], n: 5, secs: 20 }, A); assert.match(r.code, /^\d{4}$/);
  const peek = await srv.api('room_peek', { code: r.code }); assert.strictEqual(peek.owner, 'علي'); assert.deepStrictEqual(peek.chs, [2]); assert.strictEqual(peek.players, 1);
  let v = await srv.api('room', { code: r.code }, B); assert.strictEqual(v.joined, false, 'لم يدخل بعد');
  v = await srv.api('room_join', { code: r.code }, B); assert.strictEqual(v.phase, 'wait'); assert.deepStrictEqual(v.players.map((p) => p.name).sort(), ['علي', 'كرار']);
  assert.strictEqual(v.players.find((p) => p.name === 'كرار').school, 'إعدادية الكرخ');
  await assert.rejects(srv.api('room_start', { code: r.code }, B), /صاحب الغرفة/);
  v = await srv.api('room_start', { code: r.code }, A); assert.strictEqual(v.phase, 'count');
  later(srv, r.code, 3); v = await srv.api('room', { code: r.code }, B);
  assert.strictEqual(v.phase, 'q'); assert.strictEqual(v.i, 0); assert.ok(v.q.q.length > 5); assert.strictEqual(v.q.o.length, 4);
  assert.strictEqual(v.q.a, undefined, 'لا جواب قبل انتهاء السؤال'); assert.strictEqual(v.q.why, undefined);
  assert.ok(v.left > 15 && v.left <= 20);
});

S('النقاط للإجابة الصحيحة ومعها مكافأة السرعة، والسؤال ينتهي حين يجيب الجميع', async (srv) => {
  const A = await srv.student('علي حسن كاظم'), B = await srv.student('كرار محمد جاسم');
  const { code } = await srv.api('room_new', { chs: [2], n: 5, secs: 20 }, A); await srv.api('room_join', { code }, B);
  await srv.api('room_start', { code }, A); later(srv, code, 3);
  const a0 = correct(srv, code, 0);
  let v = await srv.api('room_ans', { code, i: 0, k: a0 }, A); assert.strictEqual(v.phase, 'q', 'ينتظر الآخر');
  await assert.rejects(srv.api('room_ans', { code, i: 0, k: a0 }, A), /أجبت/);
  later(srv, code, 10); v = await srv.api('room_ans', { code, i: 0, k: (a0 + 1) % 4 }, B);
  assert.strictEqual(v.phase, 'r', 'أجاب الجميع فظهر الجواب'); assert.strictEqual(v.q.a, a0); assert.ok('why' in v.q);
  const by = Object.fromEntries(v.players.map((p) => [p.name, p]));
  assert.ok(by['علي'].score > 900 && by['علي'].score <= 1000, 'أجاب فوراً: قرابة الألف ' + by['علي'].score); assert.strictEqual(by['كرار'].score, 0);
  assert.strictEqual(v.my.ok, false); assert.strictEqual(v.my.k, (a0 + 1) % 4);
  later(srv, code, 5); v = await srv.api('room', { code }, A); assert.strictEqual(v.phase, 'q'); assert.strictEqual(v.i, 1);
  later(srv, code, 25); v = await srv.api('room', { code }, A); assert.strictEqual(v.i, 2, 'انتهى وقت السؤال الثاني بلا إجابات فانتقلت الغرفة');
  later(srv, code, 200); v = await srv.api('room', { code }, B); assert.strictEqual(v.phase, 'done'); assert.strictEqual(v.players[0].name, 'علي', 'الأعلى أولاً');
  assert.strictEqual(v.players[0].ok, 1);
});

S('الغرفة لا تتسع لأكثر من عشرة، ولا تُدخل بلا تسجيل، ولا يرى الأسئلة من لم يدخلها', async (srv) => {
  const A = await srv.student('علي حسن كاظم'); const { code } = await srv.api('room_new', { chs: [1, 2], n: 10, secs: 15 }, A);
  await assert.rejects(srv.api('room_join', { code }), /سجّل/);
  for (let k = 0; k < 9; k++) await srv.api('room_join', { code }, await srv.student('طالب رقم ' + ['أول', 'ثان', 'ثالث', 'رابع', 'خامس', 'سادس', 'سابع', 'ثامن', 'تاسع'][k]));
  await assert.rejects(srv.api('room_join', { code }, await srv.student('طالب رقم عاشر')), /ممتلئة/);
  await srv.api('room_start', { code }, A); later(srv, code, 3);
  const out = await srv.student('طالب من خارج'); const v = await srv.api('room', { code }, out);
  assert.strictEqual(v.joined, false); assert.strictEqual(v.q, undefined);
  await assert.rejects(srv.api('room_new', { chs: [], n: 5, secs: 20 }, A), /اختر/);
  await assert.rejects(srv.api('room_join', { code: '0000' }, A), /غير موجودة/);
});

S('من يفتح الرابط بعد بدء المسابقة يلعب الأسئلة نفسها وحده، ويدخل ترتيب الغرفة', async (srv) => {
  const A = await srv.student('علي حسن كاظم'), B = await srv.student('كرار محمد جاسم'), L = await srv.student('زينب علي حسين');
  const { code } = await srv.api('room_new', { chs: [3], n: 5, secs: 20 }, A); await srv.api('room_join', { code }, B);
  await srv.api('room_start', { code }, A); later(srv, code, 300);
  let v = await srv.api('room_join', { code }, L); assert.strictEqual(v.late, true); assert.strictEqual(v.phase, 'count');
  later(srv, code, 3); v = await srv.api('room', { code }, L); assert.strictEqual(v.phase, 'q'); assert.strictEqual(v.i, 0);
  v = await srv.api('room_ans', { code, i: 0, k: correct(srv, code, 0) }, L); assert.strictEqual(v.phase, 'r', 'وحده: ينتهي السؤال بإجابته');
  later(srv, code, 500); v = await srv.api('room', { code }, L); assert.strictEqual(v.phase, 'done');
  assert.strictEqual(v.players[0].name, 'زينب'); assert.strictEqual(v.players[0].late, true);
});

S('«إعادة المسابقة»: غرفة جديدة بالإعدادات نفسها وأسئلة جديدة، فيها كل من لعب، ويصل رمزها إلى الجميع', async (srv) => {
  const A = await srv.student('علي حسن كاظم'), B = await srv.student('كرار محمد جاسم');
  const { code } = await srv.api('room_new', { chs: [2], n: 5, secs: 20 }, A); await srv.api('room_join', { code }, B);
  await assert.rejects(srv.api('room_again', { code }, B), /بعد انتهائها/);
  await srv.api('room_start', { code }, A); later(srv, code, 500);
  const r = await srv.api('room_again', { code }, B); assert.match(r.code, /^\d{4}$/); assert.notStrictEqual(r.code, code);
  assert.strictEqual((await srv.api('room_again', { code }, A)).code, r.code, 'ضغطة الثاني تدخل الغرفة نفسها');
  assert.strictEqual((await srv.api('room', { code }, A)).next, r.code);
  const v = await srv.api('room', { code: r.code }, A); assert.strictEqual(v.phase, 'wait'); assert.strictEqual(v.players.length, 2); assert.strictEqual(v.owner, false, 'صاحبها من أعادها');
  assert.strictEqual(v.n, 5); assert.deepStrictEqual(v.chs, [2]);
});

S('لوحة الأستاذ: عدد المسابقات ومن لعب فيها، ومن دخل المنصة من رابط مسابقة', async (srv) => {
  const T = await srv.teacher(), A = await srv.student('علي حسن كاظم');
  const me = await srv.api('me', {}, A);
  const B = (await srv.api('quick', { name: 'كرار محمد جاسم', gov: 'البصرة', school: 'إعدادية العشار', phone: srv.sphone(), pin: '2580', ref: me.ref, src: 'room' })).token;
  const { code } = await srv.api('room_new', { chs: [2], n: 5, secs: 20 }, A); await srv.api('room_join', { code }, B);
  const s = await srv.api('stats', {}, T); assert.strictEqual(s.rooms.n, 1); assert.strictEqual(s.rooms.players, 2);
  assert.strictEqual(s.by_src.find((x) => x.src === 'room').n, 1);
  assert.strictEqual(s.inviters[0].name, 'علي حسن كاظم');
});

/* ============================== الواجهة (على خادم php حقيقي، لكل لاعب متصفح مستقل) ============================== */
const U = (name, fn) => uitest('المسابقة المباشرة: ' + name, async (env) => { const srv = await phpServer(); try { await fn(env, srv); } finally { await srv.stop(); } });
async function player(env, srv, name, opt = {}) {
  const tok = name ? (await srv.api('quick', { name, gov: 'بغداد', school: 'إعدادية الكرخ', phone: srv.sphone(), pin: '2580', dev: 'p' + Math.random() })) : null;
  const pg = await env.page({ user: null, width: opt.width });
  await pg.context().addInitScript((s) => { localStorage.setItem('fahm-php', '1'); if (s && !localStorage.getItem('fahm-session')) localStorage.setItem('fahm-session', s); }, tok ? JSON.stringify(tok) : '');
  if (tok) await pg.context().addInitScript(() => { const k = 'plat-prog:' + JSON.parse(localStorage.getItem('fahm-session')).user.id; if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify({ place: { kind: 'studied', upto: [1], pct: 80, day: '2026-01-01' } })); });
  pg.at = (hash) => pg.goto(srv.url + 'physics/index.html' + hash);
  return pg;
}

U('صاحب الغرفة يختار الفصل وعدد الأسئلة، ويرسل الرابط، وصديقه يدخل، ثم يلعبان معاً حتى التتويج', async (env, srv) => {
  const A = await player(env, srv, 'علي حسن كاظم'), B = await player(env, srv, 'كرار محمد جاسم');
  await A.at('#/train'); await A.waitForSelector('a[href="#/room"]'); await A.click('a[href="#/room"]');
  await A.waitForSelector('#rnew'); await A.click('#rch [data-c="2"]'); await A.click('#rn [data-n="5"]'); await A.click('#rnew');
  await A.waitForSelector('#rcode'); const code = norm(await A.textContent('#rcode')).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g, '');
  assert.match(code, /^\d{4}$/); assert.ok(await A.$('#rshare'), 'زر إرسال الرابط');
  await B.at('#/room/' + code); await B.waitForSelector('#rjoin'); assert.match(norm(await B.textContent('#view')), /علي يدعوك/);
  await B.click('#rjoin'); await B.waitForSelector('.rpl li:nth-child(2)');
  await A.waitForSelector('.rpl li:nth-child(2)', { timeout: 6000 }); await A.click('#rstart');
  for (const pg of [A, B]) await pg.waitForSelector('.rq .opts button', { timeout: 9000 });
  assert.match(norm(await B.textContent('.rq')), /السؤال ١ من ٥/); assert.ok(await B.$('.rq .tag'), 'شارة نوع السؤال بهوية الملزمة');
  await A.click('.rq .opts button[data-k="0"]'); await B.click('.rq .opts button[data-k="1"]');
  for (const pg of [A, B]) await pg.waitForSelector('.rq .opts button.ok', { timeout: 6000 });
  assert.ok(await A.$('.rboard'), 'ترتيب بعد كل سؤال'); assert.deepStrictEqual(A.errors, []); assert.deepStrictEqual(B.errors, []);
  assert.strictEqual(await overflow(B), null);
  srv.sql(`UPDATE rooms SET cur = 5 WHERE code = '${code}'`); // تخطي بقية الأسئلة
  for (const pg of [A, B]) await pg.waitForSelector('.rpod', { timeout: 6000 });
  assert.ok(await A.$('#ragain'), '«إعادة المسابقة»'); assert.match(norm(await A.textContent('#ragain')), /إعادة المسابقة/); assert.ok(await A.$('#rshr'), 'شارك النتيجة');
  await B.click('#ragain'); await B.waitForSelector('#rstart, .rwait', { timeout: 6000 });
  await A.waitForFunction((c) => !location.hash.endsWith(c), code, { timeout: 6000 }); assert.notStrictEqual(A.url().split('/').pop(), code, 'انتقل الآخر إلى الغرفة الجديدة وحده');
});

U('من يفتح رابط الغرفة بلا حساب يُطلب منه الاسم الثلاثي والمحافظة والمدرسة، ثم يدخل الغرفة نفسها ويُحسب لصاحبها', async (env, srv) => {
  const A = await player(env, srv, 'علي حسن كاظم'); await A.at('#/room'); await A.waitForSelector('#rnew'); await A.click('#rnew');
  await A.waitForSelector('#rcode'); const link = await A.evaluate(() => window.__roomLink);
  assert.match(link, /[?&]ref=f/); assert.match(link, /src=room/); assert.match(link, /#\/room\/\d{4}$/);
  const N = await player(env, srv, null); await N.goto(link.replace(/^https?:\/\/[^/]+\/physics\//, srv.url + 'physics/index.html'));
  await N.waitForSelector('#qf'); assert.match(norm(await N.textContent('#view')), /علي يدعوك/);
  assert.strictEqual(await N.$('a[href="#/guest"]'), null, 'لا دخول كزائر إلى المسابقة');
  await N.fill('#qn', 'زينب علي حسين'); await N.selectOption('#qg', 'البصرة'); await N.fill('#qs', 'ثانوية البنات'); await N.fill('#qp', '07719876543'); await N.fill('#qpin', '2580'); await N.click('#qgo');
  await N.waitForSelector('#rjoin'); await N.click('#rjoin'); await N.waitForSelector('.rpl li:nth-child(2)');
  const u = srv.sql("SELECT u.src, r.name inviter FROM users u JOIN users r ON r.id = u.ref_by WHERE u.name = 'زينب علي حسين'")[0];
  assert.deepStrictEqual(u, { src: 'room', inviter: 'علي حسن كاظم' });
});

U('زر المسابقة في الرئيسية: يراه الطالب أول ما يدخل، تحت «أكمل من حيث توقفت» مباشرة، ويفتح إنشاء الغرفة', async (env, srv) => {
  const A = await player(env, srv, 'علي حسن كاظم'); await A.at('#/home'); await A.waitForSelector('#view .hero2');
  const next = await A.evaluate(() => { const h = document.querySelector('#view .hero2'); let n = h.nextElementSibling; return n && n.getAttribute('href'); });
  assert.strictEqual(next, '#/room', 'أول ما بعد «أكمل من حيث توقفت»');
  assert.match(norm(await A.textContent('#view a.task.rhome')), /مسابقة مباشرة/);
  await A.click('#view a.task.rhome'); await A.waitForSelector('#rnew'); assert.deepStrictEqual(A.errors, []);
});
