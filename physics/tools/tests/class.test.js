// فحوص «خانة طلاب الأمراء» (صفّي): الشعبة تأتي تلقائياً من دخول الطالب من نظام الأمراء، والأستاذ يرسل إلى الشعب
// واجباً يومياً أو أسئلة يومية أو امتحاناً يومياً، ويحدد «أين وصلنا» لكل شعبة، ويتابع كل طالب ومن لم يسلّم.
// القسم الأول: الخلفية (server/api.php) على خادم PHP حقيقي. القسم الثاني: الواجهة (الوضع التجريبي).
const assert = require('assert');
const { phpServer } = require('./helpers.js');

const BOYS = 'ثانوية الأمراء للبنين', GIRLS = 'ثانوية الأمراء للبنات';
// أسئلة الواجب مراجع إلى أسئلة المنصة: th سؤال شرح، pr مسألة بمعطياتها، mc سؤال اختيار من متعدد (رقمه في ملف الفصل)
const ITEMS = [
  { k: 'th', ch: 2, id: '2-0', pts: 10, txt: 'أين يستعمل المغناطيس الكهربائي؟' },
  { k: 'pr', ch: 2, id: 'p2-1', pts: 20, txt: 'مسألة', r: null, v: { B: 0 } },
  { k: 'mc', ch: 2, id: '0', pts: 5, txt: 'أي من الأشكال' }];
const TASK = (secs, o) => Object.assign({ kind: 'hw', title: 'واجب يوم الأحد', secs, items: ITEMS, min: 0, due: '2099-01-01 08:00' }, o);
const S = (name, fn) => test('صفّي (الخادم): ' + name, async () => { const srv = await phpServer(); try { await fn(srv); } finally { await srv.stop(); } });
const refuse = async (p, status, re) => { let e = null; try { await p; } catch (x) { e = x; } assert.ok(e, 'كان يجب أن يُرفض الطلب'); assert.strictEqual(e.status, status, 'رمز الرفض: ' + e.message); if (re) assert.match(e.message, re); };

S('الشعب تتكوّن تلقائياً من دخول الطلاب: بنين وبنات وحرف الشعبة، بلا جمع يدوي', async (srv) => {
  const T = await srv.teacher();
  await srv.umaraa(1, 'علي حسن', 'أ', BOYS); await srv.umaraa(2, 'كرار علي', 'أ', BOYS); await srv.umaraa(3, 'زينب علي', 'ب', GIRLS); await srv.student('حسن علي كاظم');
  const L = await srv.api('class_secs', {}, T);
  assert.deepStrictEqual(L.map((x) => [x.sec, x.label, x.n]), [['بنات|ب', 'بنات · ب', 1], ['بنين|أ', 'بنين · أ', 2]]);
  const me = await srv.api('class_me', {}, await srv.umaraa(3, 'زينب علي', 'ب', GIRLS));
  assert.strictEqual(me.sec, 'بنات|ب'); assert.strictEqual(me.label, 'بنات · ب'); assert.deepStrictEqual(me.tasks, []);
  assert.deepStrictEqual(await srv.api('class_me', {}, await srv.student('مهدي صالح عباس')), { sec: null }, 'الطالب العام ليست له خانة');
});

S('الأستاذ يرسل واجباً إلى شعبة فيراه طلابها وحدهم، ويسلّمه الطالب مرة واحدة', async (srv) => {
  const T = await srv.teacher(), A1 = await srv.umaraa(1, 'علي حسن', 'أ', BOYS), B1 = await srv.umaraa(2, 'محمد جاسم', 'ب', BOYS);
  const { id } = await srv.api('task_put', TASK(['بنين|أ']), T); assert.ok(id > 0);
  const mine = (await srv.api('class_me', {}, A1)).tasks; assert.strictEqual(mine.length, 1);
  assert.strictEqual(mine[0].title, 'واجب يوم الأحد'); assert.strictEqual(mine[0].kind, 'hw'); assert.strictEqual(mine[0].n, 3); assert.strictEqual(mine[0].mine, null);
  assert.deepStrictEqual((await srv.api('class_me', {}, B1)).tasks, [], 'شعبة أخرى لا ترى الواجب');
  await refuse(srv.api('task_get', { id }, B1), 404);
  const G = await srv.api('task_get', { id }, A1); assert.deepStrictEqual(G.task.items, ITEMS); assert.strictEqual(G.mine, null);
  const sub = { id, score: 25, total: 35, secs: 600, answers: [{ mine: 'في الجرس', s: 5 }, { mine: '0.5', s: 20 }, { mine: '2', s: 0 }] };
  assert.deepStrictEqual(await srv.api('task_submit', sub, A1), { ok: true, late: false });
  await refuse(srv.api('task_submit', sub, A1), 400, /سلّمت/);
  await refuse(srv.api('task_submit', sub, B1), 404);
  const m = (await srv.api('class_me', {}, A1)).tasks[0].mine; assert.strictEqual(m.score, 25); assert.strictEqual(m.total, 35); assert.strictEqual(m.late, false);
  // الدرجة تدخل معدل الطالب في لوحة الأستاذ (محاولة لكل فصل)
  const at = srv.sql("SELECT chapter, kind, score, total FROM attempts"); assert.deepStrictEqual(at, [{ chapter: 2, kind: 'exam', score: 25, total: 35 }]);
});

S('نتائج الواجب للأستاذ: كل طلاب الشعبة، من سلّم بدرجته وجوابه ومن لم يسلّم، ومن سلّم متأخراً', async (srv) => {
  const T = await srv.teacher(), A1 = await srv.umaraa(1, 'علي حسن', 'أ', BOYS), A2 = await srv.umaraa(2, 'كرار علي', 'أ', BOYS), A3 = await srv.umaraa(3, 'حيدر كاظم', 'أ', BOYS);
  const { id } = await srv.api('task_put', TASK(['بنين|أ'], { kind: 'exam', min: 20 }), T);
  await srv.api('task_submit', { id, score: 30, total: 35, secs: 900, answers: [{ mine: 'جواب', s: 10 }, { mine: '1', s: 20 }, { mine: '0', s: 0 }] }, A1);
  srv.sql(`UPDATE tasks SET due_at = '2000-01-01 08:00:00' WHERE id = ${id}`); // انتهى الموعد
  assert.deepStrictEqual(await srv.api('task_submit', { id, score: 5, total: 35, secs: 100, answers: [] }, A2), { ok: true, late: true });
  const R = await srv.api('task_get', { id }, T);
  assert.strictEqual(R.task.kind, 'exam'); assert.strictEqual(R.task.min, 20);
  const by = Object.fromEntries(R.rows.map((r) => [r.name, r]));
  assert.deepStrictEqual(Object.keys(by).sort(), ['حيدر كاظم', 'علي حسن', 'كرار علي'].sort());
  assert.strictEqual(by['علي حسن'].sub.score, 30); assert.strictEqual(by['علي حسن'].sub.late, false); assert.strictEqual(by['علي حسن'].sub.answers[0].mine, 'جواب');
  assert.strictEqual(by['كرار علي'].sub.late, true); assert.strictEqual(by['حيدر كاظم'].sub, null);
  const L = await srv.api('task_list', {}, T); assert.strictEqual(L[0].id, id); assert.strictEqual(L[0].assigned, 3); assert.strictEqual(L[0].done, 2);
  const g3 = await srv.api('task_get', { id }, A3); assert.strictEqual(g3.task.items.length, 3); assert.strictEqual(g3.mine, null, 'الطالب الذي لم يسلّم يرى الواجب نفسه'); assert.ok(!g3.rows);
});

S('«أين وصلنا»: الأستاذ يحددها لعدة شعب مرة واحدة، ويراها الطالب في خانته', async (srv) => {
  const T = await srv.teacher(), G = await srv.umaraa(3, 'زينب علي', 'أ', GIRLS); await srv.umaraa(4, 'مريم حسن', 'ب', GIRLS);
  await srv.api('reach_put', { secs: ['بنات|أ', 'بنات|ب'], chs: [1, 2, 3, 5], ch: 5, t: '3-5', title: 'الاستقطاب' }, T);
  const me = await srv.api('class_me', {}, G); assert.deepStrictEqual(me.reach, { chs: [1, 2, 3, 5], ch: 5, t: '3-5', title: 'الاستقطاب' });
  const L = await srv.api('class_secs', {}, T); assert.ok(L.every((x) => x.reach && x.reach.ch === 5));
  await refuse(srv.api('reach_put', { secs: ['بنات|أ'], chs: [12], ch: 12, t: 'x' }, T), 400);
});

S('لوحة الشعبة: لكل طالب ما سلّم من الواجبات ومعدلها وما فاته ونشاطه في الأسبوع', async (srv) => {
  const T = await srv.teacher(), A1 = await srv.umaraa(1, 'علي حسن', 'أ', BOYS); await srv.umaraa(2, 'كرار علي', 'أ', BOYS);
  const t1 = (await srv.api('task_put', TASK(['بنين|أ']), T)).id, t2 = (await srv.api('task_put', TASK(['بنين|أ'], { title: 'واجب ثانٍ' }), T)).id;
  await srv.api('task_submit', { id: t1, score: 28, total: 35, secs: 60, answers: [] }, A1);
  srv.sql(`UPDATE tasks SET due_at = '2000-01-01 08:00:00' WHERE id = ${t2}`);
  const V = await srv.api('sec_view', { sec: 'بنين|أ' }, T); assert.strictEqual(V.label, 'بنين · أ');
  const by = Object.fromEntries(V.students.map((r) => [r.name, r]));
  assert.deepStrictEqual([by['علي حسن'].tasks, by['علي حسن'].done, by['علي حسن'].missed, by['علي حسن'].task_pct], [2, 1, 1, 80]);
  assert.deepStrictEqual([by['كرار علي'].done, by['كرار علي'].missed, by['كرار علي'].task_pct], [0, 1, null]);
  assert.strictEqual(by['علي حسن'].week_n, 1);
  assert.deepStrictEqual(V.tasks.map((x) => [x.id, x.done, x.assigned]), [[t2, 0, 2], [t1, 1, 2]]);
});

S('تصحيح الشعبة يدوياً عند الحاجة: ينقل الأستاذ الطالب ولا يُلغي نقله دخولُه التالي', async (srv) => {
  const T = await srv.teacher(); await srv.umaraa(1, 'علي حسن', 'أ', BOYS);
  const id = srv.sql("SELECT id FROM users WHERE name = 'علي حسن'")[0].id;
  await srv.api('sec_fix', { id: String(id), sec: 'بنين|ب' }, T);
  const again = await srv.umaraa(1, 'علي حسن', 'أ', BOYS);
  assert.strictEqual((await srv.api('class_me', {}, again)).sec, 'بنين|ب');
  await srv.api('sec_fix', { id: String(id), sec: '' }, T);
  assert.strictEqual((await srv.api('class_me', {}, again)).sec, 'بنين|أ', 'إلغاء النقل يعيد الشعبة من نظام الأمراء');
});

S('الأوامر للأستاذ وحده، وأسئلة الواجب مراجع صحيحة فقط، وحذف الواجب يحذف تسليماته', async (srv) => {
  const T = await srv.teacher(), A1 = await srv.umaraa(1, 'علي حسن', 'أ', BOYS);
  for (const [a, b] of [['task_put', TASK(['بنين|أ'])], ['task_list', {}], ['class_secs', {}], ['reach_put', { secs: ['بنين|أ'], chs: [1], ch: 1, t: '1-1' }], ['sec_view', { sec: 'بنين|أ' }], ['sec_fix', { id: '1', sec: '' }], ['task_del', { id: 1 }]])
    await refuse(srv.api(a, b, A1), 403);
  for (const a of ['class_me', 'task_get', 'task_submit']) await refuse(srv.api(a, { id: 1 }), 401);
  await refuse(srv.api('task_put', TASK(['بنين|أ'], { items: [{ k: 'th', ch: 2, id: '<script>', pts: 10, txt: '' }] }), T), 400);
  await refuse(srv.api('task_put', TASK(['بنين|أ'], { items: [] }), T), 400);
  await refuse(srv.api('task_put', TASK([], {}), T), 400, /الشعبة/);
  await refuse(srv.api('task_put', TASK(['بنين|أ'], { kind: 'x' }), T), 400);
  await refuse(srv.api('task_put', TASK(['بنين|أ'], { due: 'غداً' }), T), 400, /الموعد/);
  const { id } = await srv.api('task_put', TASK(['بنين|أ']), T);
  await srv.api('task_submit', { id, score: 1, total: 35, secs: 1, answers: [] }, A1);
  await srv.api('task_del', { id }, T);
  assert.deepStrictEqual(srv.sql('SELECT count(*) n FROM task_subs'), [{ n: 0 }]); assert.deepStrictEqual((await srv.api('class_me', {}, A1)).tasks, []);
  assert.strictEqual(srv.sql('SELECT count(*) n FROM attempts')[0].n, 1, 'الدرجة تبقى في سجل الطالب');
});

S('التحضير والامتحانات بأنواعها: الشهري ونصف السنة والوزاري التجريبي (بمسائل الوزاري المحلولة)، ومع التحضير موضوعه وملاحظة الأستاذ', async (srv) => {
  const T = await srv.teacher(), A1 = await srv.umaraa(1, 'علي حسن', 'أ', BOYS);
  const p = (await srv.api('task_put', TASK(['بنين|أ'], { kind: 'prep', topic: { ch: 2, t: '2-2', title: 'تأثير المجالين' }, note: 'اقرأ الموضوع قبل الحصة' }), T)).id;
  for (const kind of ['monthly', 'mid']) await srv.api('task_put', TASK(['بنين|أ'], { kind, min: 60 }), T);
  const WZ = [{ k: 'wz', ch: 2, id: 'w2-10-1', pts: 20, txt: 'ملف عدد لفاته' }, { k: 'th', ch: 2, id: '2-0', pts: 10, txt: 'سؤال وزاري' }];
  await srv.api('task_put', TASK(['بنين|أ'], { kind: 'wz', min: 180, items: WZ }), T);
  const L = (await srv.api('class_me', {}, A1)).tasks; assert.deepStrictEqual(L.map((x) => x.kind), ['wz', 'mid', 'monthly', 'prep']);
  const P = L.find((x) => x.id === p); assert.deepStrictEqual(P.topic, { ch: 2, t: '2-2', title: 'تأثير المجالين' }); assert.strictEqual(P.note, 'اقرأ الموضوع قبل الحصة');
  assert.strictEqual(L[0].min, 180);
  await refuse(srv.api('task_put', TASK(['بنين|أ'], { kind: 'prep', topic: { ch: 2, t: '<b>' } }), T), 400);
});

/* ============================== الواجهة (الوضع التجريبي: الواجبات في ذاكرة المتصفح) ============================== */
const { overflow, norm } = require('./helpers.js');
const U = (name, fn) => uitest('صفّي: ' + name, fn);
const USERS = [{ id: 's1002', kind: 'school', name: 'كرار علي حسين', student_no: '1002', section: 'أ' },
  { id: 's2001', kind: 'school', name: 'زينب علي كاظم', student_no: '2001', section: 'ب', school: GIRLS }];
const PLACED = JSON.stringify({ place: { kind: 'studied', upto: [1], pct: 80, day: '2026-01-01' } });
const cls = (pg) => pg.evaluate(() => JSON.parse(localStorage.getItem('plat-demo-class') || 'null'));
const T0 = (o) => Object.assign({ users: USERS }, o);
// الأستاذ يرسل واجباً يومياً من الفصل الأول إلى شعبة «الأمراء · أ» (طالبان)، ويعيد حالة الواجبات لتُنقل إلى صفحة الطالب
async function sendTask(env, kind = 'hw', more) {
  const t = await env.page(T0({ user: 'teacher' })); await t.go('#/class/new'); await t.waitForSelector('#tkind');
  if (['monthly', 'mid', 'wz'].includes(kind)) { await t.click('#tkind a[data-v="exam"]'); await t.click(`#tex a[data-v="${kind}"]`); } else await t.click(`#tkind a[data-v="${kind}"]`);
  await t.check('#tsecs input[value="الأمراء|أ"]'); await t.check('#tchs input[value="1"]'); await t.waitForSelector('#ttp input', { state: 'attached' });
  if (more) await more(t);
  await t.click('#tpick'); await t.waitForSelector('#tprev .qc'); await t.click('#tsend'); await t.waitForSelector('#trows');
  return { t, st: await cls(t) };
}
const student = (env, st, id = 's1001', o) => env.page(T0(Object.assign({ user: id, store: { 'plat-demo-class': JSON.stringify(st), ['plat-prog:' + id]: PLACED } }, o)));

U('الأستاذ يرى شعبه كما تكوّنت من دخول الطلاب، بلا جمع يدوي، ويجد «صفوفي» في الرئيسية', async (env) => {
  const t = await env.page(T0({ user: 'teacher' })); await t.go('#/home'); await t.waitForSelector('a.tile[href="#/class"]');
  await t.click('a.tile[href="#/class"]'); await t.waitForSelector('.secs .sec');
  const L = await t.$$eval('.secs .sec', (l) => l.map((a) => a.textContent.replace(/\s+/g, ' ').trim()));
  assert.strictEqual(L.length, 2); assert.match(L[0], /الأمراء · أ.*٢ طالب/); assert.match(L[1], /بنات · ب.*١ طالب/);
  assert.match(norm(await t.textContent('#view')), /تتكوّن الشعب تلقائياً/);
  assert.strictEqual(await overflow(t), null); assert.deepStrictEqual(t.errors, []);
});

U('الأستاذ يرسل واجباً يومياً: يختار الشعبة والفصل والمواضيع، ويرى الأسئلة قبل الإرسال، ثم صفحة نتائجه', async (env) => {
  const { t, st } = await sendTask(env);
  assert.strictEqual(st.tasks.length, 1); const T = st.tasks[0];
  assert.strictEqual(T.kind, 'hw'); assert.deepStrictEqual(T.secs, ['الأمراء|أ']); assert.ok(T.items.length >= 3);
  assert.ok(T.items.every((x) => ['th', 'pr', 'mc'].includes(x.k) && x.ch === 1 && x.pts > 0));
  assert.match(T.due_at, /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
  const rows = await t.$$eval('#trows .trow', (l) => l.map((r) => r.textContent.replace(/\s+/g, ' ').trim()));
  assert.strictEqual(rows.length, 2); assert.ok(rows.every((r) => /لم يسلّم/.test(r)), rows.join(' | '));
  assert.strictEqual(await overflow(t), null); assert.deepStrictEqual(t.errors, []);
});

U('الطالب يجد الواجب في رئيسيته وخانته، يحلّه ويسلّمه، فتظهر درجته؛ وشعبة أخرى لا تراه', async (env) => {
  const { st } = await sendTask(env);
  const s = await student(env, st); await s.go('#/home'); await s.waitForSelector('a.task.tnew');
  assert.match(norm(await s.textContent('a.task.tnew')), /واجب يومي من الأستاذ/);
  await s.click('a.task.tnew'); await s.waitForSelector('#tstart');
  assert.match(norm(await s.textContent('#view')), /آخر موعد/);
  await s.click('#tstart'); await s.waitForSelector('#sub');
  assert.ok((await s.$$('.exq.qc')).length >= 3, 'أسئلة الواجب بهوية الملزمة');
  await s.evaluate(() => { document.querySelectorAll('.exq textarea').forEach((x) => (x.value = 'جوابي')); const b = document.querySelector('.exq .opts button'); if (b) b.click(); });
  s.once('dialog', (d) => d.accept()); await s.click('#sub');
  await s.waitForSelector('.self'); await s.$$eval('.self', (l) => l.forEach((g) => g.querySelector('button[data-s="1"]').click()));
  await s.waitForSelector('#sv.ok'); const C = await cls(s); assert.strictEqual(C.subs.length, 1);
  assert.strictEqual(C.subs[0].user, 's1001'); assert.ok(C.subs[0].answers.some((a) => a.mine === 'جوابي'));
  await s.go('#/class'); await s.waitForSelector('.tlist .done');
  assert.match(norm(await s.textContent('.tlist .done')), /٪/);
  assert.strictEqual(await overflow(s), null); assert.deepStrictEqual(s.errors, []);
  const g = await student(env, st, 's2001'); await g.go('#/class'); await g.waitForSelector('#view h1');
  assert.strictEqual((await g.$$('.tlist a')).length, 0); assert.match(norm(await g.textContent('#view')), /بنات · ب/);
});

U('نتائج الواجب للأستاذ: من سلّم بدرجته ويفتح أجوبته، ومن لم يسلّم؛ ولوحة الشعبة تعدّ ما فات كل طالب', async (env) => {
  const { st } = await sendTask(env);
  const s = await student(env, st); await s.go('#/class/t/' + st.tasks[0].id); await s.click('#tstart'); await s.waitForSelector('#sub');
  await s.evaluate(() => document.querySelectorAll('.exq textarea').forEach((x) => (x.value = 'جواب عباس')));
  s.once('dialog', (d) => d.accept()); await s.click('#sub'); await s.waitForSelector('.self');
  await s.$$eval('.self', (l) => l.forEach((g) => g.querySelector('button[data-s="1"]').click())); await s.waitForSelector('#sv.ok');
  const st2 = await cls(s); st2.tasks.push(Object.assign({}, st2.tasks[0], { id: 99, title: 'واجب قديم', due_at: '2000-01-01 08:00:00' }));
  const t = await env.page(T0({ user: 'teacher', store: { 'plat-demo-class': JSON.stringify(st2) } }));
  await t.go('#/class/t/' + st.tasks[0].id); await t.waitForSelector('#trows .trow');
  const rows = await t.$$eval('#trows .trow', (l) => l.map((r) => r.textContent.replace(/\s+/g, ' ').trim()));
  assert.ok(rows.some((r) => /عباس علي حسن.*٪/.test(r)), rows.join(' | ')); assert.ok(rows.some((r) => /كرار علي حسين.*لم يسلّم/.test(r)));
  await t.click('#trows .trow.ok'); await t.waitForSelector('.tans .exmine');
  assert.match(norm(await t.textContent('.tans')), /جواب عباس/);
  await t.go('#/class/s/' + encodeURIComponent('الأمراء|أ')); await t.waitForSelector('.srow');
  const S2 = await t.$$eval('.srow', (l) => l.map((r) => r.textContent.replace(/\s+/g, ' ').trim()));
  assert.ok(S2.some((r) => /عباس علي حسن.*سلّم ١ من ٢.*فاته ١/.test(r)), S2.join(' | '));
  assert.ok(S2.some((r) => /كرار علي حسين.*سلّم ٠ من ٢.*فاته ١/.test(r)), S2.join(' | '));
  assert.strictEqual(await overflow(t), null); assert.deepStrictEqual(t.errors, []);
});

U('«أين وصلنا»: الأستاذ يحددها لعدة شعب، فيراها الطالب في رئيسيته ويأخذ بها اختبار تحديد المستوى', async (env) => {
  const t = await env.page(T0({ user: 'teacher' })); await t.go('#/class/reach'); await t.waitForSelector('#rsecs');
  await t.check('#rsecs input[value="الأمراء|أ"]'); await t.check('#rsecs input[value="بنات|ب"]');
  await t.selectOption('#rch', '2'); await t.waitForSelector('#rt option:nth-child(2)', { state: 'attached' }); await t.selectOption('#rt', { index: 1 });
  await t.click('#rsave'); await t.waitForSelector('.secs .sec');
  const st = await cls(t); assert.strictEqual(st.reach['الأمراء|أ'].ch, 2); assert.deepStrictEqual(st.reach['بنات|ب'].chs, [1, 2]);
  assert.match(norm(await t.textContent('.secs')), /وصلنا/);
  const s = await student(env, st); await s.go('#/home'); await s.waitForSelector('a.task.reach');
  assert.match(norm(await s.textContent('a.task.reach')), /وصلنا في الصف/);
  const p = await env.page(T0({ user: 's1002', store: { 'plat-demo-class': JSON.stringify(st) } })); await p.go('#/placement'); await p.waitForSelector('#view h1');
  await p.waitForSelector('#pok'); assert.match(norm(await p.textContent('#view')), /درستم حتى الآن: ?الفصل الأول، الفصل الثاني/, 'تحديد المستوى يأخذ ما وصلت إليه الشعبة');
});

U('الأسئلة اليومية اختيار من متعدد تُصحَّح فوراً، والامتحان اليومي بوقت', async (env) => {
  const { st } = await sendTask(env, 'quiz'); const T = st.tasks[0];
  assert.ok(T.items.every((x) => x.k === 'mc')); assert.strictEqual(T.min, 0);
  const s = await student(env, st); await s.go('#/class/t/' + T.id); await s.click('#tstart'); await s.waitForSelector('#sub');
  assert.strictEqual(await s.$('#clk'), null, 'الواجب بلا وقت');
  await s.evaluate(() => document.querySelectorAll('.exq .opts').forEach((o) => o.querySelector('button').click()));
  await s.click('#sub'); await s.waitForSelector('#sv.ok'); assert.strictEqual((await cls(s)).subs.length, 1);
  const e = (await sendTask(env, 'exam')).st.tasks[0]; assert.ok(e.min > 0);
});

U('اختيار الشعب: البنون مجموعة والبنات مجموعة، و«كل الشعب» تختار شعب المجموعة كلها', async (env) => {
  const more = [{ id: 's3001', kind: 'school', name: 'علي كريم جاسم', student_no: '3001', section: 'أ', school: BOYS }, { id: 's3002', kind: 'school', name: 'حسن كريم جاسم', student_no: '3002', section: 'ب', school: BOYS }];
  const t = await env.page({ users: USERS.concat(more), user: 'teacher' }); await t.go('#/class/new'); await t.waitForSelector('#tsecs .sgrp');
  const G = await t.$$eval('#tsecs .sgrp', (l) => l.map((g) => g.textContent.replace(/\s+/g, ' ').trim()));
  assert.ok(G.some((g) => /^البنون: كل الشعب شعبة أ .*شعبة ب/.test(g)), G.join(' | ')); assert.ok(G.some((g) => /^البنات: كل الشعب شعبة ب/.test(g)), G.join(' | '));
  await t.check('#tsecs [data-g="بنين"]');
  assert.deepStrictEqual(await t.$$eval('#tsecs input[value]:checked', (l) => l.map((x) => x.value)), ['بنين|أ', 'بنين|ب']);
  assert.strictEqual(await overflow(t), null);
});

U('التحضير: الأستاذ يختار موضوعه ويكتب ملاحظة، والطالب يجد رابط شرح الموضوع قبل أسئلته', async (env) => {
  const { st } = await sendTask(env, 'prep', async (t) => { await t.check('#ttp input >> nth=1'); await t.fill('#tnote', 'اقرأه قبل الحصة'); });
  const T = st.tasks[0]; assert.strictEqual(T.kind, 'prep'); assert.strictEqual(T.topic.ch, 1); assert.ok(T.topic.t && T.topic.title); assert.strictEqual(T.note, 'اقرأه قبل الحصة');
  assert.ok(T.items.every((x) => x.k === 'th'));
  const s = await student(env, st); await s.go('#/home'); await s.waitForSelector('a.task.tnew'); assert.match(norm(await s.textContent('a.task.tnew')), /تحضير من الأستاذ/);
  await s.go('#/class/t/' + T.id); await s.waitForSelector('#tstart');
  assert.strictEqual(await s.getAttribute(`a[href^="#/topic/1/"]`, 'href'), '#/topic/1/' + encodeURIComponent(T.topic.t)); assert.match(norm(await s.textContent('.tnote')), /اقرأه قبل الحصة/);
});

U('الامتحان الوزاري التجريبي: أسئلة الوزاري ومسائله المحلولة بوقت، يكتب الطالب حله ثم يقارنه بالحل', async (env) => {
  const { st } = await sendTask(env, 'wz', async (t) => { await t.check('#tchs input[value="2"]'); });
  const T = st.tasks[0]; assert.strictEqual(T.kind, 'wz'); assert.strictEqual(T.min, 180);
  assert.ok(T.items.some((x) => x.k === 'wz') && T.items.some((x) => x.k === 'th')); assert.deepStrictEqual([...new Set(T.items.map((x) => x.ch))].sort(), [1, 2]);
  const s = await student(env, st); await s.go('#/class/t/' + T.id); await s.click('#tstart'); await s.waitForSelector('#clk');
  await s.evaluate(() => document.querySelectorAll('.exq textarea').forEach((x) => (x.value = 'حلي'))); await s.click('#sub');
  await s.waitForSelector('.self'); await s.$$eval('.self', (l) => l.forEach((g) => g.querySelector('button[data-s="0.5"]').click())); await s.waitForSelector('#sv.ok');
  assert.ok((await s.$$('.wsol')).length >= 1, 'الحل الوزاري يظهر بعد التسليم'); assert.deepStrictEqual(s.errors, []);
});
