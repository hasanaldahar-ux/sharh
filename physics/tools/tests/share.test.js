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

/* ---------- «تحدَّ صديقك»: بطاقة السؤال صورةً بهوية الملزمة، والنشر في كل التطبيقات ---------- */
const fs = require('fs'), path = require('path');
const PHYS = path.resolve(__dirname, '..', '..'), J = (p) => JSON.parse(fs.readFileSync(path.join(PHYS, p), 'utf8'));
const mcq = (ch) => J(`content/ch${ch}.json`).mcq;
const only = (pg, file, pickFn) => { const d = J(file); return pg.route('**/' + file + '*', (r) => r.fulfill({ contentType: 'application/json; charset=utf-8', body: JSON.stringify(pickFn(d)) })); };
const norm = (s) => String(s).replace(/\s+/g, ' ').trim();
const APPS8 = ['إنستغرام', 'تيك توك', 'سناب شات', 'فيسبوك', 'واتساب', 'تلغرام', 'مسنجر', 'إكس'];
// يسجّل ما يُرسم على البطاقة (النصوص بمواضعها وخطوطها وألوانها، والصور)، ويلتقط ما يُنسخ وما يُشارك
const spy2 = () => {
  window.__t = []; window.__img = [];
  const P = CanvasRenderingContext2D.prototype, ft = P.fillText, di = P.drawImage;
  P.fillText = function (t, x, y, ...a) { window.__t.push({ t: String(t), x, y, font: this.font, fill: String(this.fillStyle) }); return ft.call(this, t, x, y, ...a); };
  P.drawImage = function (im, ...a) { window.__img.push({ src: String((im && im.src) || '').slice(0, 30), a }); return di.call(this, im, ...a); };
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: (t) => { window.__copied = String(t); return Promise.resolve(); } } });
};
// يفتح اختبار فصل محصوراً في سؤال واحد، يجيب بأول خيار، ثم يفتح نافذة التحدي. يعيد: هل كان الجواب صحيحاً
async function openChallenge(env, q, ch, opt = {}) {
  const pg = await env.page(Object.assign({ init: spy2 }, opt.page)); if (opt.share) await pg.addInitScript(() => { navigator.canShare = () => true; navigator.share = async (d) => { window.__shared = { text: d.text || '', url: d.url || '', files: (d.files || []).map((f) => ({ name: f.name, type: f.type, size: f.size })) }; }; });
  await only(pg, `content/ch${ch}.json`, (d) => ({ ...d, mcq: [q] }));
  await pg.go(`#/quiz/${ch}/mcq`); const b = pg.locator('.opts button').first(); await b.click();
  const right = await b.evaluate((x) => x.classList.contains('ok'));
  await pg.evaluate(() => { window.__t.length = 0; window.__img.length = 0; });
  await pg.click('#gch'); await pg.waitForSelector('.gsheet .gprev img');
  return { pg, right };
}
const texts = (pg) => pg.evaluate(() => window.__t.slice());
const copied = async (pg) => { await pg.click('.gsheet #gcp'); return pg.evaluate(() => window.__copied || ''); };
const payload = (url) => { // الرابط القصير: ~ ثم رقم الفصل، ثم ١ إن أجاب المتحدّي صح، ثم بصمة السؤال، ثم (.الاسم)
  const m = /#\/c\/~([1-9])([01])([0-9a-z]{1,7})(?:\.([\w-]+))?$/.exec(url); assert.ok(m, 'ليس رابط تحدٍّ قصيراً: ' + url);
  return { c: +m[1], r: +m[2], h: m[3], n: m[4] ? Buffer.from(m[4].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8') : '' };
};
const Q4 = mcq(1).find((q) => !q.fig && q.o.length === 4), QFIG = mcq(1).find((q) => (q.fig || []).includes('1-37'));

uitest('التحدي: تظهر بطاقة السؤال صورةً بمقاس الستوري، وعليها السؤال وخياراته بحروفها (a)(b)(c)(d) بهوية الملزمة', async (env) => {
  const { pg } = await openChallenge(env, Q4, 1), t = await texts(pg), flat = norm(t.map((x) => x.t).join(' '));
  const im = await pg.locator('.gsheet .gprev img').evaluate(async (i) => { await i.decode(); return [i.naturalWidth, i.naturalHeight]; });
  assert.deepStrictEqual(im, [1080, 1920], 'مقاس صورة البطاقة');
  assert.ok(flat.includes('كنز الفيزياء') && flat.includes('أ. عبد الحسن الدهر'), 'هوية المنصة غير مرسومة: ' + flat.slice(0, 200));
  assert.ok(flat.includes(norm(Q4.q)), 'نص السؤال غير مرسوم كاملاً على البطاقة:\n' + flat);
  const tag = t.find((x) => x.t === 'اختر'); assert.ok(tag, 'شارة «اختر» غير مرسومة');
  assert.ok(/El Messiri/.test(tag.font) && tag.fill === '#ffffff', 'شارة «اختر» ليست بخط العناوين الأبيض: ' + tag.font + ' ' + tag.fill);
  const ql = t.find((x) => norm(Q4.q).startsWith(norm(x.t)) && x.t.length > 8); assert.ok(ql, 'السطر الأول من السؤال غير موجود');
  assert.ok(/Cairo/.test(ql.font) && ql.fill === '#2e1065', 'نص السؤال ليس بخط Cairo ولون الملزمة الداكن: ' + ql.font + ' ' + ql.fill);
  const letters = ['a', 'b', 'c', 'd'].map((l) => t.find((x) => x.t === l)); assert.ok(letters.every(Boolean), 'حروف الخيارات غير مرسومة: ' + t.map((x) => x.t).filter((x) => x.length < 4).join(' '));
  for (let i = 0; i < 4; i++) {
    assert.ok(flat.includes(norm(Q4.o[i])), 'الخيار غير مرسوم: ' + Q4.o[i]);
    const first = t.find((x) => x.t.length > 1 && norm(Q4.o[i]).startsWith(norm(x.t)) && Math.abs(x.y - letters[i].y) < 40);
    assert.ok(first, `الخيار ${i + 1} ليس بجانب حرفه (الخيارات بترتيبها الأصلي)`);
    if (i) assert.ok(letters[i].y > letters[i - 1].y + 30, 'الخيارات ليست مرتبة من الأعلى إلى الأسفل');
  }
  assert.deepStrictEqual(pg.errors, []);
});

uitest('التحدي: البطاقة لا تكشف الجواب الصحيح (كل الخيارات بالشكل نفسه ولا علامة صح)', async (env) => {
  const { pg } = await openChallenge(env, Q4, 1), t = await texts(pg);
  assert.ok(!t.some((x) => /[✓✔✗]/.test(x.t)), 'علامة صح أو خطأ مرسومة على البطاقة');
  const opt = Q4.o.map((o) => t.find((x) => x.t.length > 1 && norm(o).startsWith(norm(x.t)))), let4 = ['a', 'b', 'c', 'd'].map((l) => t.find((x) => x.t === l));
  assert.strictEqual(new Set(opt.map((x) => x.fill + '|' + x.font)).size, 1, 'الخيارات ليست بلون وخط واحد');
  assert.strictEqual(new Set(let4.map((x) => x.fill + '|' + x.font)).size, 1, 'حروف الخيارات ليست بلون وخط واحد');
});

uitest('التحدي: السؤال الذي معه رسم يظهر رسمه على البطاقة بين السؤال والخيارات', async (env) => {
  const { pg } = await openChallenge(env, QFIG, 1), t = await texts(pg), im = await pg.evaluate(() => window.__img.slice());
  const fig = im.find((x) => x.src.startsWith('data:image/svg+xml')); assert.ok(fig, 'الرسم غير مرسوم على البطاقة: ' + JSON.stringify(im.map((x) => x.src)));
  const [, dy, dw, dh] = fig.a, qy = Math.max(...t.filter((x) => norm(QFIG.q).includes(norm(x.t)) && x.t.length > 8).map((x) => x.y)), ay = t.find((x) => x.t === '(a)').y; // خيارات هذا السؤال تسميات الأشكال نفسها
  assert.ok(dw >= 500 && dh >= 120, `الرسم صغير على البطاقة: ${Math.round(dw)}×${Math.round(dh)}`);
  assert.ok(dy > qy && dy + dh < ay, `الرسم ليس بين السؤال والخيارات: السؤال ${qy}، الرسم ${Math.round(dy)}..${Math.round(dy + dh)}، الخيار الأول ${ay}`);
  assert.deepStrictEqual(pg.errors, []);
});

uitest('التحدي: اسم المتحدّي على البطاقة وفي الرابط، ويُحذف منهما عند إطفاء الخيار', async (env) => {
  const { pg } = await openChallenge(env, Q4, 1);
  assert.ok((await texts(pg)).some((x) => x.t.includes('عباس يتحداك')), 'اسم المتحدّي غير مكتوب على البطاقة');
  assert.strictEqual(payload(await copied(pg)).n, 'عباس');
  await pg.evaluate(() => { window.__t.length = 0; }); await pg.click('.gsheet label.switch');
  await pg.waitForFunction(() => window.__t.some((x) => x.t.includes('أتحداك')));
  await pg.waitForSelector('.gsheet .gprev img');
  assert.ok(!(await texts(pg)).some((x) => x.t.includes('عباس')), 'الاسم بقي على البطاقة بعد إطفاء الخيار');
  assert.strictEqual(payload(await copied(pg)).n, '', 'الاسم بقي في الرابط بعد إطفاء الخيار');
});

uitest('نوافذ المشاركة الثلاث (التحدي والنتيجة والدعوة) فيها كل التطبيقات لا واتساب وحده، مع مشاركة الصورة وحفظها ونسخ الرابط', async (env) => {
  const { pg } = await openChallenge(env, Q4, 1);
  const apps = () => pg.locator('.gsheet .gapps button span').allInnerTexts();
  assert.deepStrictEqual(await apps(), APPS8, 'تطبيقات نافذة التحدي');
  for (const [id, label] of [['#gsh', 'مشاركة الصورة'], ['#gdl', 'حفظ الصورة'], ['#gcp', 'نسخ رابط التحدي']]) assert.strictEqual(norm(await pg.locator('.gsheet ' + id).innerText()), label);
  assert.strictEqual(await pg.locator('.gsheet a:has-text("واتساب"), .gsheet .btn:has-text("واتساب")').count(), 0, 'زر واتساب المنفرد ما زال في نافذة التحدي');
  await pg.click('.gsheet .gx'); await pg.evaluate(() => GROW.shareCard({ title: 'اختبار الفصل الأول', pct: 80, line: 'جيد جداً' })); await pg.waitForSelector('.gsheet .gprev img');
  assert.deepStrictEqual(await apps(), APPS8, 'تطبيقات نافذة النتيجة');
  await pg.click('.gsheet .gx'); await pg.evaluate(() => GROW.shareInvite()); await pg.waitForSelector('.gsheet .gprev img');
  assert.deepStrictEqual(await apps(), APPS8, 'تطبيقات نافذة الدعوة');
  const w = await pg.locator('.gsheet .gapps').evaluate((g) => [g.scrollWidth, g.clientWidth]); assert.ok(w[0] <= w[1] + 1, 'صف التطبيقات يخرج عن عرض الهاتف: ' + w);
  assert.deepStrictEqual(pg.errors, []);
});

uitest('التحدي على الهاتف: اختيار تطبيق يشارك صورة البطاقة نفسها، ومعها نص التحدي ورابطه في التطبيقات التي تقبل نصاً', async (env) => {
  const { pg } = await openChallenge(env, Q4, 1, { share: true }), link = await copied(pg);
  await pg.click('.gsheet .gapps button[data-app="ig"]'); await pg.waitForFunction(() => window.__shared);
  let s = await pg.evaluate(() => window.__shared);
  assert.deepStrictEqual(s.files.map((f) => [f.name, f.type]), [['kanz-physics-challenge.png', 'image/png']], 'الملف المشارك');
  assert.ok(s.files[0].size > 30000, 'صورة البطاقة صغيرة جداً: ' + s.files[0].size); assert.strictEqual(s.text, '', 'إنستغرام يأخذ الصورة وحدها');
  assert.ok(norm(await pg.locator('.gsheet #gtip').innerText()).includes('إنستغرام'), 'خطوات إنستغرام غير ظاهرة');
  await pg.evaluate(() => { window.__shared = null; }); await pg.click('.gsheet .gapps button[data-app="wa"]'); await pg.waitForFunction(() => window.__shared);
  s = await pg.evaluate(() => window.__shared);
  assert.ok(s.files.length === 1 && s.text.includes(link) && s.text.includes('عباس يتحداك'), 'واتساب: الصورة مع نص التحدي ورابطه. النص: ' + s.text);
});

uitest('التحدي على حاسوب لا يشارك الصور: تُحفظ البطاقة وتظهر خطوات التطبيق، ومعها رابط إرسال مباشر في واتساب وتلغرام وفيسبوك وإكس', async (env) => {
  const { pg } = await openChallenge(env, Q4, 1, { page: { width: 1192, height: 929 } }), link = await copied(pg), enc = encodeURIComponent(link);
  const pick = async (id) => { const dl = pg.waitForEvent('download', { timeout: 5000 }); await pg.click(`.gsheet .gapps button[data-app="${id}"]`); const d = await dl; assert.strictEqual(d.suggestedFilename(), 'kanz-physics-challenge.png'); return pg.locator('.gsheet #gtip a'); };
  for (const [id, name, start] of [['wa', 'واتساب', 'https://wa.me/?text='], ['tg', 'تلغرام', 'https://t.me/share/url?url='], ['fb', 'فيسبوك', 'https://www.facebook.com/sharer/sharer.php?u='], ['x', 'إكس', 'https://twitter.com/intent/tweet?']]) {
    const a = await pick(id); assert.strictEqual(await a.count(), 1, 'لا رابط إرسال مباشر في ' + name);
    const href = await a.getAttribute('href'); assert.ok(href.startsWith(start) && href.includes(enc), name + ': ' + href);
    assert.ok(norm(await pg.locator('.gsheet #gtip').innerText()).includes(name), 'خطوات ' + name + ' غير ظاهرة');
  }
  for (const id of ['ig', 'tt']) assert.strictEqual(await (await pick(id)).count(), 0, 'تطبيق لا يقبل روابط وُضع له رابط إرسال: ' + id);
  assert.deepStrictEqual(pg.errors, []);
});

uitest('التحدي: الرابط قصير، ورمز QR على البطاقة يُقرأ ويحمل الرابط نفسه', async (env) => {
  const { pg } = await openChallenge(env, Q4, 1), link = await copied(pg);
  assert.ok(/^https:\/\/alumaraa-school\.com\/physics\/\?ref=f1001&src=challenge#\/c\/~[\w.-]+$/.test(link), 'رابط التحدي: ' + link);
  assert.ok(link.length <= 200, 'رابط التحدي طويل (' + link.length + ' حرفاً) فيصعب مسح رمزه');
  await pg.addScriptTag({ url: env.base + 'lib/jsqr.js' });
  const qr = await pg.evaluate(async () => { const im = document.querySelector('.gsheet .gprev img'); await im.decode(); const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; const g = c.getContext('2d'); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, c.width, c.height), r = jsQR(d.data, d.width, d.height); return r ? r.data : ''; });
  assert.strictEqual(qr, link, 'رمز QR على البطاقة لا يحمل رابط التحدي');
});

uitest('التحدي بالرابط القصير: الصديق يفتحه بلا تسجيل فيرى السؤال نفسه واسم المتحدّي، وبعد إجابته يعرف من فاز', async (env) => {
  const { pg, right } = await openChallenge(env, Q4, 1), link = await copied(pg);
  const guest = await env.page({ user: null }); await guest.go(link.slice(link.indexOf('?'))); await guest.waitForSelector('.opts button');
  assert.ok((await guest.locator('h1').innerText()).includes('عباس يتحداك'), 'اسم المتحدّي غير ظاهر عند الصديق');
  assert.strictEqual(norm(await guest.locator('.card .q').innerText()).replace(/^اختر\s*/, ''), norm(Q4.q));
  assert.deepStrictEqual((await guest.locator('.opts button').allInnerTexts()).map((x) => norm(x).replace(/^[a-d]\s+/, '')).sort(), Q4.o.map(norm).sort(), 'خيارات السؤال عند الصديق');
  const ok = guest.locator('.opts button').filter({ hasText: Q4.o[Q4.a] }).first(); await ok.click();
  const vs = norm(await guest.locator('.vs').innerText());
  assert.ok(right ? vs.includes('تعادل') : vs.includes('فزت عليه'), 'نتيجة التحدي عند الصديق: ' + vs);
  assert.deepStrictEqual(guest.errors, []);
});

uitest('التحدي بالرابط القصير: إن تغيّر السؤال بعد إرسال الرابط ظهرت رسالة واضحة ودعوة إلى المنصة', async (env) => {
  const { pg } = await openChallenge(env, Q4, 1), link = await copied(pg);
  const guest = await env.page({ user: null }); await only(guest, 'content/ch1.json', (d) => ({ ...d, mcq: d.mcq.map((q) => (q.q === Q4.q ? { ...q, q: q.q + ' (معدَّل)' } : q)) }));
  await guest.go(link.slice(link.indexOf('?'))); await guest.waitForSelector('#view a.btn');
  assert.ok(norm(await guest.locator('#view').innerText()).includes('تغيّر'), 'لا رسالة واضحة: ' + norm(await guest.locator('#view').innerText()).slice(0, 200));
  assert.strictEqual(await guest.locator('.opts button').count(), 0); assert.deepStrictEqual(guest.errors, []);
});

uitest('بطاقة التحدي تسع كل أسئلة الاختيار في المنصة: لا نص يخرج عن اللوحة ولا عن المنطقة الآمنة للستوري، والخط يبقى مقروءاً', async (env) => {
  const all = []; for (let c = 1; c <= 9; c++) mcq(c).forEach((q, i) => all.push({ c, i, q }));
  const pg = await env.page({ init: spy2 }); await pg.go('#/home');
  const bad = await pg.evaluate(async (all) => {
    const out = [], px = (f) => +(/(\d+(?:\.\d+)?)px/.exec(f) || [0, 0])[1];
    for (const { c, i, q } of all) {
      window.__t.length = 0; await GROW.challengeCard(q, c, true, true);
      const t = window.__t, ch = t.find((x) => x.t.includes('يتحداك')), body = t.filter((x) => x.fill === '#2e1065' || x.fill === '#1e1533'), opts = t.filter((x) => x.fill === '#1e1533');
      const why = [];
      if (!ch) why.push('لا سطر تحدٍّ'); else if (Math.max(...body.map((x) => x.y)) > ch.y - 70) why.push('نص السؤال أو الخيارات ينزل إلى سطر التحدي');
      if (Math.min(...t.map((x) => x.y)) < 250 || Math.max(...t.map((x) => x.y)) > 1675) why.push('نص خارج المنطقة الآمنة: ' + Math.round(Math.min(...t.map((x) => x.y))) + '..' + Math.round(Math.max(...t.map((x) => x.y))));
      if (Math.min(...opts.map((x) => px(x.font))) < 24) why.push('خط الخيارات صغير: ' + Math.min(...opts.map((x) => px(x.font))));
      if (t.some((x) => x.x < 70 || x.x > 1010)) why.push('نص خارج عرض البطاقة');
      if (why.length) out.push(`الفصل ${c} السؤال ${i + 1}: ${why.join('، ')}`);
    }
    return out;
  }, all);
  assert.deepStrictEqual(bad, [], 'أسئلة لا تسعها البطاقة');
  assert.deepStrictEqual(pg.errors, []);
});

uitest('بطاقة التحدي: خيارات هي تسميات الأشكال (a)(b)(c)(d) تُرسم مرة واحدة في صف واحد، بلا تكرار الحرف بجانبها', async (env) => {
  const { pg } = await openChallenge(env, QFIG, 1), t = await texts(pg);
  const lab = ['(a)', '(b)', '(c)', '(d)'].map((l) => t.filter((x) => x.t === l));
  assert.deepStrictEqual(lab.map((l) => l.length), [1, 1, 1, 1], 'كل تسمية تُرسم مرة واحدة');
  assert.strictEqual(new Set(lab.map((l) => Math.round(l[0].y))).size, 1, 'التسميات ليست في صف واحد');
  for (let i = 1; i < 4; i++) assert.ok(lab[i][0].x < lab[i - 1][0].x - 100, 'التسميات ليست مرتبة من اليمين إلى اليسار');
  assert.ok(!t.some((x) => /^[a-d]$/.test(x.t)), 'الحرف مكرر بجانب التسمية');
});
