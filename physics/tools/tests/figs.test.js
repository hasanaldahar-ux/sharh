// فحص رسومات الأسئلة (التشغيل: node physics/tools/tests/run.js)
const fs = require('fs'), path = require('path'), assert = require('assert'), vm = require('vm');
const PHYS = path.resolve(__dirname, '..', '..'), FIGS = path.join(PHYS, 'content', 'figs');
const J = (p) => JSON.parse(fs.readFileSync(path.join(PHYS, p), 'utf8'));
const KEY = /^[1-9]-[\w~-]{1,16}$/, CITE = /الشكل(?:ين)?\s*\(/;
const bank = (ch) => J(`content/bank/ch${ch}.json`).qs, mcq = (ch) => J(`content/ch${ch}.json`).mcq;
const CHS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const wz = (ch) => J(`content/wz/ch${ch}.json`).items; // المسائل الوزارية: رسم الدائرة مع السؤال والمخطط مع الحل
const allKeys = () => { const s = new Set(); for (const ch of CHS) { bank(ch).concat(wz(ch)).forEach((q) => [].concat(q.fig || [], q.afig || []).forEach((k) => s.add(k))); mcq(ch).forEach((q) => (q.fig || []).forEach((k) => s.add(k))); } return [...s]; };
const basics = () => { const w = {}; vm.runInNewContext(fs.readFileSync(path.join(PHYS, 'basics.js'), 'utf8'), { window: w }); return w.BASICS; };

/* ------------------------------ البيانات ------------------------------ */
test('كل شكل مذكور في سؤال له ملف svg سليم وآمن', () => {
  const keys = allKeys(); assert.ok(keys.length > 100, 'عدد الأشكال المستعملة قليل: ' + keys.length);
  for (const k of keys) {
    assert.match(k, KEY, 'مفتاح شكل غير مقبول: ' + k);
    const f = path.join(FIGS, k + '.svg'); assert.ok(fs.existsSync(f), 'ملف الشكل غير موجود: ' + k);
    const s = fs.readFileSync(f, 'utf8');
    assert.match(s, /^<svg[^>]*\sviewBox="/, k + ': بلا viewBox'); assert.match(s, /\sdata-cap="[^"]{4,}"/, k + ': بلا تعليق'); assert.match(s, /\sdata-w="\d+"/, k + ': بلا عرض طبيعي');
    if (!/-x/.test(k)) assert.match(s, /data-cap="الشكل/, k + ': شكل من الملزمة بلا رقمه');
    assert.doesNotMatch(s, /<script|<foreignObject|\son\w+\s*=|href\s*=\s*["'](?!#)/i, k + ': فيه محتوى غير آمن');
    assert.doesNotMatch(s.slice(0, s.indexOf('>')), /\s(width|height)=/, k + ': له مقاس ثابت');
  }
});
test('لا ملفات أشكال زائدة بلا سؤال', () => {
  const keys = new Set(allKeys());
  for (const f of fs.readdirSync(FIGS)) assert.ok(keys.has(f.replace(/\.svg$/, '')), 'ملف زائد: ' + f);
});
test('سؤال اتجاه التيار المحتث (الفصل الثاني): رقم الشكل بالأرقام ومعه الشكل (57)', () => {
  const q = mcq(2).find((x) => x.q.startsWith('أي من الأشكال الآتية')); assert.ok(q, 'السؤال غير موجود');
  assert.ok(q.q.includes('الشكل (57)'), q.q); assert.deepStrictEqual(q.fig, ['2-57']);
});
test('كل سؤال اختيار يذكر شكلاً، أو يصف دائرة مرسومة في الملزمة، معه شكله', () => {
  for (const ch of CHS) for (const q of mcq(ch)) if (CITE.test(q.q)) assert.ok(q.fig && q.fig.length, 'بلا شكل: ' + q.q.slice(0, 60));
  const want = { 1: ['1-37'], 2: ['2-57', '2-58', '2-59', '2-60', '2-61'] };
  for (const ch in want) assert.deepStrictEqual(mcq(ch).flatMap((q) => q.fig || []).sort(), want[ch]);
});
test('لا أرقام مكتوبة بالحروف في أسئلة الاختيار', () => {
  const bad = /ألفين|مئت(?:ين|ان)|و(?:عشرين|ثلاثين|خمسين|ثمانين|ثمانون)|ثلاثين|عشرون|أربعة عشر|اثن[اي] عشر|مايكروفاراد|أتساع|باي راديان|زائد|واحداً على جذر/;
  for (const ch of CHS) mcq(ch).forEach((q, i) => [q.q, q.why || '', ...q.o].forEach((t) => assert.doesNotMatch(t, bad, `الفصل ${ch} السؤال ${i}: ${t}`)));
});
test('كل سؤال في البنك يذكر شكلاً برقمه معه شكله', () => {
  for (const ch of CHS) for (const q of bank(ch)) if (CITE.test(q.q)) assert.ok(q.fig && q.fig.length, q.id + ' بلا شكل: ' + q.q.slice(0, 60));
});
test('سؤالا مخطط KEmax مع التردد: مع السؤال مخطط بلا تسميات (لا يكشف الجواب)، ومع الجواب شكل الملزمة', () => {
  for (const head of ['في مخطط KEmax', 'عند رسم العلاقة بين الطاقة الحركية العظمى']) {
    const q = bank(6).find((x) => x.q.startsWith(head)); assert.ok(q, 'السؤال غير موجود: ' + head);
    assert.deepStrictEqual(q.fig, ['6-x44']); assert.deepStrictEqual(q.afig, ['6-8']);
  }
  const s = fs.readFileSync(path.join(FIGS, '6-x44.svg'), 'utf8');
  assert.doesNotMatch(s.replace(/data-cap="[^"]*"|aria-label="[^"]*"/g, ''), /hf|−w|>w<|f<tspan[^>]*>0|عتبة|بلانك|دالة الشغل/, 'المخطط المرافق للسؤال يكشف الجواب');
});
test('رسم المتسعات التسع: ثلاثة فروع في كل منها ثلاث متسعات', () => {
  const q = bank(1).find((x) => x.q.startsWith('إذا طلب منك ربط تسع متسعات')); assert.deepStrictEqual(q.afig, ['1-x53']);
  const s = fs.readFileSync(path.join(FIGS, '1-x53.svg'), 'utf8');
  assert.strictEqual((s.match(/10μF/g) || []).length, 9, 'عدد المتسعات المسماة'); assert.strictEqual((s.match(/data-plate=/g) || []).length, 18, 'عدد الصفائح');
});
test('سؤال تأثير المقاومة في منحني القدرة المتوسطة: المنحني مع الجواب', () => {
  const q = bank(3).find((x) => x.q.startsWith('وضح تأثير مقدار مقاومة الدائرة المتوالية الربط')); assert.ok(q); assert.deepStrictEqual(q.afig, ['3-39']);
});
test('أسئلة «ارسم» ومع الرسم: في جوابها رسم', () => {
  const need = /ارسم|مع الرسم|مع رسم|برسم|بمخطط|وضح ذلك مع الرسم/;
  const miss = []; for (const ch of CHS) for (const q of bank(ch)) if ((q.tag === 'ارسم' || need.test(q.q)) && !/<svg/.test(q.a || '') && !(q.afig || []).length) miss.push(q.id);
  assert.deepStrictEqual(miss, [], 'أجوبة بلا رسم: ' + miss);
});
test('لا أزرار محاكاة معطلة في أجوبة البنك', () => {
  for (const ch of CHS) for (const q of bank(ch)) assert.doesNotMatch(q.a || '', /figbadge/, q.id);
});
test('أسئلة الأساسيات الهندسية والكهربائية مرسومة', () => {
  const B = basics(), heads = ['مساحة مستطيل', 'دائرة قطرها', 'قانون مساحة الدائرة', 'قانون حجم الأسطوانة', 'مصباح يمر فيه تيار', 'في ربط المقاومات على التوالي', 'في ربط المقاومات على التوازي', 'مقاومتان 4 Ω و 6 Ω', 'مقاومتان كل منهما 6 Ω'];
  for (const h of heads) { const q = B.find((x) => x.q.startsWith(h)); assert.ok(q, 'السؤال غير موجود: ' + h); assert.match(q.svg || '', /^<svg[^>]*\sviewBox="[^"]+"[^>]*>[\s\S]+<\/svg>$/, 'بلا رسم: ' + h); assert.doesNotMatch(q.svg, /<script|\son\w+\s*=/i); }
  assert.strictEqual(B.filter((x) => x.svg).length, heads.length);
  assert.strictEqual(B.length, 19); B.forEach((q) => assert.strictEqual(q.o.length, 4));
});
test('أرقام التعداد في نص السؤال ليست ملتصقة بالكلمة التي بعدها («(1) في دائرة…» لا «1في دائرة…»)', () => {
  const GLUE = /(^|[\s:؟.،])[1-9](?=[\u0621-\u064A])/;
  for (const ch of CHS) { for (const q of bank(ch)) assert.doesNotMatch(q.q, GLUE, q.id + ': ' + q.q.slice(0, 80)); for (const q of mcq(ch)) assert.doesNotMatch(q.q, GLUE, 'اختيار ف' + ch + ': ' + q.q.slice(0, 80)); }
});

/* ------------------------------ الواجهة ------------------------------ */
// نحصر ملف المحتوى في سؤال الرسم نفسه (كما هو في ملفات المنصة) ليظهر أولاً، والباقي يعمل بكود المنصة الحقيقي
const only = (pg, file, pickFn) => { const d = J(file); return pg.route('**/' + file + '*', (r) => r.fulfill({ contentType: 'application/json; charset=utf-8', body: JSON.stringify(pickFn(d)) })); };
const box = async (loc) => { const b = await loc.boundingBox(); assert.ok(b, 'العنصر غير ظاهر'); return b; };
// الرسم ظاهر بحجم مقروء، داخل بطاقة السؤال، بين نص السؤال وما بعده
async function figShown(pg, key, { after, before, cap } = {}) {
  const fig = pg.locator(`figure.qfig[data-fig="${key}"]`); await fig.locator('svg').first().waitFor({ state: 'visible', timeout: 5000 });
  const f = await box(fig.locator('svg').first()); assert.ok(f.width >= 180 && f.height >= 60, `الرسم ${key} صغير جداً: ${Math.round(f.width)}×${Math.round(f.height)}`);
  assert.ok(f.x >= 0 && f.x + f.width <= 390.5, `الرسم ${key} يخرج عن عرض الهاتف: ${Math.round(f.x)}..${Math.round(f.x + f.width)}`);
  if (after) { const a = await box(pg.locator(after).first()); assert.ok(f.y >= a.y + a.height - 1, `الرسم ${key} يجب أن يأتي بعد ${after}`); }
  if (before) { const b = await box(pg.locator(before).first()); assert.ok(f.y + f.height <= b.y + 1, `الرسم ${key} يجب أن يأتي قبل ${before}`); }
  if (cap) assert.ok((await fig.locator('figcaption').innerText()).includes(cap), `تعليق الرسم ${key} لا يحمل «${cap}»`);
  return fig;
}

uitest('اختبار المستوى (فصول الطالب): سؤال «أي من الأشكال» يعرض الشكل (57) بين السؤال والخيارات', async (env) => {
  const pg = await env.page({ placed: false }); await only(pg, 'content/ch2.json', (d) => ({ ...d, mcq: d.mcq.filter((q) => (q.fig || []).includes('2-57')) }));
  await pg.go('#/placement'); await pg.click('#pyes'); await pg.check('.chk input[value="2"]'); await pg.click('#pgo');
  await pg.waitForSelector('.opts button');
  assert.ok((await pg.locator('.card .q').innerText()).includes('الشكل (57)'));
  await figShown(pg, '2-57', { after: '.card .q', before: '.card .opts', cap: 'الشكل (57)' });
  assert.deepStrictEqual(pg.errors, []);
});

uitest('اختبار المستوى (الأساسيات): سؤال مساحة المستطيل معه رسم المستطيل، والسؤال الذي لا يحتاج رسماً بلا رسم', async (env) => {
  const pg = await env.page({ placed: false }); await pg.go('#/placement'); await pg.click('#pno'); await pg.waitForSelector('.opts button');
  assert.strictEqual(await pg.locator('figure.qfig').count(), 0, 'سؤال الوحدات الأول لا يحتاج رسماً');
  for (let i = 0; i < 19 && !(await pg.locator('.card .q').innerText()).includes('مستطيل'); i++) { await pg.locator('.opts button').first().click(); await pg.click('#nx'); await pg.waitForSelector('.opts button:not(:disabled)'); }
  assert.ok((await pg.locator('.card .q').innerText()).includes('مستطيل'), 'لم نصل إلى سؤال المستطيل');
  const svg = pg.locator('.card figure.qfig svg'); await svg.waitFor({ state: 'visible' });
  assert.ok((await svg.getAttribute('aria-label')).includes('مستطيل'));
  const f = await box(svg), q = await box(pg.locator('.card .q')), o = await box(pg.locator('.card .opts'));
  assert.ok(f.width >= 180 && f.y >= q.y + q.height - 1 && f.y + f.height <= o.y + 1, 'رسم المستطيل يجب أن يكون بين السؤال والخيارات');
  assert.deepStrictEqual(pg.errors, []);
});

uitest('اختبار الفصل: سؤال الشكل (37) يعرض دوائر المتسعات الأربع', async (env) => {
  const pg = await env.page(); await only(pg, 'content/ch1.json', (d) => ({ ...d, mcq: d.mcq.filter((q) => (q.fig || []).includes('1-37')) }));
  await pg.go('#/quiz/1/mcq'); await pg.waitForSelector('.opts button');
  await figShown(pg, '1-37', { after: '.card .q', before: '.card .opts', cap: 'الشكل (37)' });
  assert.deepStrictEqual(pg.errors, []);
});

uitest('التدريب: رسم السؤال مع السؤال، ورسم الجواب لا يظهر إلا بعد إظهار الجواب', async (env) => {
  const pg = await env.page(); await only(pg, 'content/bank/ch6.json', (d) => ({ ...d, qs: d.qs.filter((q) => q.id === '6-44') }));
  await pg.go('#/practice/6/all'); await pg.waitForSelector('#show');
  await figShown(pg, '6-x44', { after: '.card .q', before: '#show' });
  assert.strictEqual(await pg.locator('figure.qfig[data-fig="6-8"]').count(), 0, 'شكل الجواب ظهر قبل إظهار الجواب');
  await pg.click('#show');
  await figShown(pg, '6-8', { after: '.card .q', cap: 'الشكل (8)' });
  assert.ok(await pg.locator('#after figure.qfig[data-fig="6-8"]').count(), 'شكل الجواب يجب أن يكون داخل الجواب');
  assert.deepStrictEqual(pg.errors, []);
});

uitest('الامتحان اليومي: رسم السؤال في الورقة، ورسما السؤال والجواب في التصحيح', async (env) => {
  const pg = await env.page(); await only(pg, 'content/bank/ch6.json', (d) => ({ ...d, qs: d.qs.filter((q) => q.id === '6-44') }));
  await pg.go('#/exam/daily'); await pg.selectOption('#ech', '6'); await pg.waitForSelector('#etp input');
  await pg.check('#etp input[value="3-6"]'); await pg.click('#emode a[data-v="th"]'); await pg.click('#ego');
  await pg.waitForSelector('.exq textarea');
  await figShown(pg, '6-x44', { after: '.exq .q', before: '.exq textarea' });
  pg.once('dialog', (d) => d.accept()); await pg.click('#sub'); await pg.waitForSelector('.exq .ans');
  await figShown(pg, '6-x44', { after: '.exq .q', before: '.exq .exmine' });
  await figShown(pg, '6-8', { after: '.exq .exmine', cap: 'الشكل (8)' });
  assert.deepStrictEqual(pg.errors, []);
});

uitest('أسئلة اليوم (الأستاذ): الرسم مع السؤال، ورسم الجواب مع الجواب عند إظهاره', async (env) => {
  const T = { date: new Date().toDateString(), ch: 6, topics: ['3-6'], section: 'أ', per: 1, all: false, used: [], res: {} };
  const pg = await env.page({ user: 'teacher', store: { 'plat-roster': JSON.stringify({ sections: [{ name: 'أ', students: ['طالب تجريبي'] }] }), 'plat-today': JSON.stringify(T) } });
  await only(pg, 'content/bank/ch6.json', (d) => ({ ...d, qs: d.qs.filter((q) => q.id === '6-44') }));
  await pg.go('#/today/s/0'); await pg.waitForSelector('.tq .qq');
  await figShown(pg, '6-x44', { after: '.tq .qq', before: '.judge' });
  assert.ok(!(await pg.locator('figure.qfig[data-fig="6-8"]').isVisible()), 'شكل الجواب ظاهر قبل «إظهار الجواب»');
  await pg.click('#sh'); await figShown(pg, '6-8', { after: '.tq .qq', before: '.judge' });
  assert.deepStrictEqual(pg.errors, []);
});

uitest('التحدي: رابط سؤال فيه رسم يحمل الرسم، فيراه الصديق بلا تسجيل', async (env) => {
  const pg = await env.page(); await only(pg, 'content/ch1.json', (d) => ({ ...d, mcq: d.mcq.filter((q) => (q.fig || []).includes('1-37')) }));
  await pg.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: (t) => { window.__copied = String(t); return Promise.resolve(); } } }));
  await pg.go('#/quiz/1/mcq'); await pg.locator('.opts button').first().click(); await pg.click('#gch'); await pg.waitForSelector('.gsheet .gprev img');
  await pg.click('.gsheet #gcp'); const url = await pg.evaluate(() => window.__copied), hash = url.slice(url.indexOf('#'));
  assert.match(hash, /^#\/c\//, 'رابط التحدي: ' + url);
  const guest = await env.page({ user: null }); await guest.go(hash); await guest.waitForSelector('.opts button');
  await figShown(guest, '1-37', { after: '.card .q', before: '.card .opts', cap: 'الشكل (37)' });
  assert.deepStrictEqual(guest.errors, []);
});

uitest('التحدي: مفتاح رسم غير سليم في الرابط يُهمل ولا يُطلب من الخادم', async (env) => {
  const pg = await env.page({ user: null }); const asked = []; pg.on('request', (r) => { if (/\.svg(\?|$)/.test(r.url())) asked.push(r.url()); });
  const enc = (o) => Buffer.from(JSON.stringify(o), 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  await pg.go('#/c/' + enc({ q: 'سؤال للتجربة؟', o: ['أ', 'ب'], a: 0, f: ['../../app/x', 'http://evil.example/a', '1-37<img>', 7] })); await pg.waitForSelector('.opts button');
  assert.strictEqual(await pg.locator('figure.qfig').count(), 0); assert.deepStrictEqual(asked, []);
  assert.deepStrictEqual(pg.errors, []);
});

uitest('تكبير الرسم: الضغط عليه يفتحه كاملاً بأكبر مقاس تسعه الشاشة (العريض بطول الهاتف)، والضغط مرة أخرى يغلقه', async (env) => {
  const pg = await env.page(); await only(pg, 'content/ch1.json', (d) => ({ ...d, mcq: d.mcq.filter((q) => (q.fig || []).includes('1-37')) }));
  await pg.go('#/quiz/1/mcq'); const fig = await figShown(pg, '1-37'); const small = await box(fig.locator('svg').first());
  await fig.click(); const big = pg.locator('.figbox svg'); await big.waitFor({ state: 'visible' });
  const b = await box(big);
  assert.ok(b.x >= 0 && b.y >= 0 && b.x + b.width <= 390.5 && b.y + b.height <= 844.5, 'الرسم المكبّر يخرج عن الشاشة: ' + JSON.stringify(b));
  assert.ok(Math.max(b.width, b.height) >= 1.8 * small.width, `الرسم العريض يجب أن يكبر بطول الهاتف: ${Math.round(Math.max(b.width, b.height))} مقابل ${Math.round(small.width)}`);
  assert.strictEqual(await pg.locator('.opts button.ok').count(), 0, 'التكبير يجب ألا يجيب عن السؤال');
  await pg.locator('.figbox').click(); await pg.waitForSelector('.figbox', { state: 'detached' });
  assert.deepStrictEqual(pg.errors, []);
});

uitest('تكبير الرسم على الحاسوب: يملأ الشاشة بلا تدوير ولا خروج عنها', async (env) => {
  const pg = await env.page({ width: 1366, height: 768 }); await only(pg, 'content/ch1.json', (d) => ({ ...d, mcq: d.mcq.filter((q) => (q.fig || []).includes('1-37')) }));
  await pg.go('#/quiz/1/mcq'); await pg.locator('figure.qfig[data-fig="1-37"] svg').waitFor({ state: 'visible' }); const small = await box(pg.locator('figure.qfig[data-fig="1-37"] svg'));
  await pg.click('figure.qfig[data-fig="1-37"]'); const big = pg.locator('.figbox svg'); await big.waitFor({ state: 'visible' }); const b = await box(big);
  assert.ok(b.x >= 0 && b.y >= 0 && b.x + b.width <= 1366.5 && b.y + b.height <= 768.5, 'الرسم المكبّر يخرج عن الشاشة: ' + JSON.stringify(b));
  assert.ok(b.width > b.height && b.width >= 1.2 * small.width, `على الحاسوب يبقى الرسم أفقياً وأكبر: ${Math.round(b.width)}×${Math.round(b.height)} مقابل ${Math.round(small.width)}`);
  await pg.keyboard.press('Escape'); await pg.waitForSelector('.figbox', { state: 'detached' });
  assert.deepStrictEqual(pg.errors, []);
});

uitest('الوضع الليلي: الرسم على ورقة بيضاء حتى تبقى خطوطه الداكنة مقروءة', async (env) => {
  // الشكل (57) بلا خلفية خاصة به (بعض أشكال الملزمة لها بطاقة فاتحة)، فخلفيته هي ورقة الرسم نفسها
  const pg = await env.page({ dark: true }); await only(pg, 'content/ch2.json', (d) => ({ ...d, mcq: d.mcq.filter((q) => (q.fig || []).includes('2-57')) }));
  await pg.go('#/quiz/2/mcq'); const fig = await figShown(pg, '2-57');
  assert.strictEqual(await pg.evaluate(() => document.documentElement.getAttribute('data-theme')), 'dark');
  const bg = await fig.evaluate((el) => { for (let n = el.querySelector('svg'); n && n !== document.body; n = n.parentElement) { const c = getComputedStyle(n).backgroundColor; if (c !== 'rgba(0, 0, 0, 0)') return c; } return ''; });
  assert.strictEqual(bg, 'rgb(255, 255, 255)', 'خلفية الرسم في الوضع الليلي: ' + bg);
});

uitest('تعذّر تحميل الرسم: تظهر ملاحظة واضحة، وزر إعادة المحاولة يجلبه', async (env) => {
  const pg = await env.page(); await only(pg, 'content/ch1.json', (d) => ({ ...d, mcq: d.mcq.filter((q) => (q.fig || []).includes('1-37')) }));
  let n = 0; await pg.route('**/content/figs/1-37.svg*', (r) => (n++ ? r.continue() : r.abort()));
  await pg.go('#/quiz/1/mcq'); const fig = pg.locator('figure.qfig[data-fig="1-37"]');
  await fig.locator('button').waitFor({ state: 'visible' }); assert.ok((await fig.innerText()).includes('تعذّر تحميل الرسم'));
  await fig.locator('button').click(); await figShown(pg, '1-37', { cap: 'الشكل (37)' });
  assert.deepStrictEqual(pg.errors, []);
});
