// فحص صورة الستوري (النتيجة والدعوة). النصوص تُرسم على canvas، فنسجّل كل ما يُكتب عليه ونفحصه.
const assert = require('assert');
const spy = () => { window.__txt = []; window.__y = {}; const f = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function (t, x, y, ...a) { window.__txt.push(String(t)); window.__y[String(t)] = y; return f.call(this, t, x, y, ...a); }; };
const drawn = (pg) => pg.evaluate(() => window.__txt.slice());
const yOf = (pg, t) => pg.evaluate((t) => window.__y[t], t);
const PANEL_END = 1240; // أسفل اللوحة البيضاء في الصورة (١٠٨٠×١٩٢٠)

uitest('صورة الدعوة: لا تحمل عبارة «يدعوك صديقك…» ولا خيار كتابة الاسم', async (env) => {
  const pg = await env.page({ init: spy }); await pg.go('#/home');
  await pg.click('#hinv'); await pg.waitForSelector('.gsheet .gprev img');
  const t = await drawn(pg);
  assert.ok(t.includes('ادرس الفيزياء معي'), 'لم تُرسم صورة الدعوة: ' + t.join(' | '));
  assert.strictEqual(await pg.locator('.gsheet #gname').count(), 0, 'خيار كتابة الاسم ما زال ظاهراً في نافذة الدعوة');
  assert.ok(!t.some((x) => x.includes('يدعوك')), 'العبارة ما زالت تُرسم: ' + t.filter((x) => x.includes('يدعوك')));
  assert.deepStrictEqual(pg.errors, []);
});

uitest('صورة الدعوة: مربع الرابط يقترب من اللوحة بعد حذف سطر الاسم (لا فراغ كبير مكانه)', async (env) => {
  const pg = await env.page({ init: spy }); await pg.go('#/home');
  await pg.click('#hinv'); await pg.waitForSelector('.gsheet .gprev img');
  const y = await yOf(pg, 'ادخل من رابطي وابدأ الآن'); assert.ok(y > PANEL_END + 120 && y < PANEL_END + 190, 'موضع نص الرابط: ' + y);
});

uitest('بطاقة النتيجة: يبقى خيار كتابة الاسم ويظهر «بطل اليوم» عند تفعيله', async (env) => {
  const pg = await env.page({ init: spy }); await pg.go('#/home');
  await pg.evaluate(() => GROW.shareCard({ title: 'اختبار الفصل الأول', pct: 80, line: 'جيد جداً' })); await pg.waitForSelector('.gsheet .gprev img');
  assert.ok(!(await drawn(pg)).some((x) => x.includes('بطل اليوم')), 'الاسم يظهر قبل أن يطلبه الطالب');
  await pg.evaluate(() => { window.__txt.length = 0; }); await pg.click('.gsheet label.switch');
  await pg.waitForFunction(() => window.__txt.some((x) => x.includes('بطل اليوم: عباس')));
  await pg.waitForSelector('.gsheet .gprev img');
  const yn = await yOf(pg, 'بطل اليوم: عباس'), yc = await yOf(pg, 'تكَدر تجيب أعلى؟ جرّب نفسك');
  assert.ok(yn > PANEL_END + 40 && yc - yn > 120, `سطر الاسم ${yn} ونص الرابط ${yc}: يجب ألا يتراكبا`);
  assert.deepStrictEqual(pg.errors, []);
});
