// هوية الملزمة في المنصة: شاشات الأسئلة واللوحة الجانبية (الألوان والخطوط وطريقة عرض السؤال كما في الملزمة)
const fs = require('fs'), path = require('path'), assert = require('assert');
const PHYS = path.resolve(__dirname, '..', '..'), J = (p) => JSON.parse(fs.readFileSync(path.join(PHYS, p), 'utf8'));
const only = (pg, file, pickFn) => pg.route('**/' + file + '*', (r) => r.fulfill({ contentType: 'application/json; charset=utf-8', body: JSON.stringify(pickFn(J(file))) }));
const hex = (h) => { const n = parseInt(h.slice(1), 16); return `rgb(${n >> 16}, ${(n >> 8) & 255}, ${n & 255})`; };
const css = (pg, sel, prop, pseudo) => pg.evaluate(([s, p, ps]) => { const el = document.querySelector(s); if (!el) throw new Error('لا عنصر: ' + s); return getComputedStyle(el, ps || null)[p]; }, [sel, prop, pseudo]);
const fontsReady = (pg) => pg.evaluate(() => document.fonts.ready.then(() => true));
// التباين (WCAG) بين لون النص والخلفية التي يراها القارئ خلفه: تُركَّب الخلفيات نصف الشفافة فوق ما تحتها حتى أول خلفية معتمة
// (أو آخر لون في تدرّج)، وتُحسب شفافية العنصر نفسه. الألوان قد تأتي بصيغة rgb() أو color(srgb …) (ناتج color-mix)
const contrast = async (pg, sel) => { await rest(pg); return pg.evaluate((s) => { // بعد انتهاء حركة الدخول: أثناءها يكون المحتوى نصف شفاف
  const el = document.querySelector(s); if (!el) throw new Error('لا عنصر: ' + s);
  const rgb = (c) => { const n = (c.match(/-?[\d.]+(?:e-?\d+)?/g) || []).map(Number); return /^color\(/.test(c) ? [n[0] * 255, n[1] * 255, n[2] * 255, n[3] === undefined ? 1 : n[3]] : [n[0], n[1], n[2], n[3] === undefined ? 1 : n[3]]; };
  const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const over = (fg, bg) => [0, 1, 2].map((i) => fg[i] * fg[3] + bg[i] * (1 - fg[3])).concat(1);
  const layers = []; let base = null, op = 1;
  for (let n = el; n; n = n.parentElement) { const st = getComputedStyle(n); op *= +st.opacity;
    if (!base) { if (st.backgroundImage !== 'none') { const m = st.backgroundImage.match(/(?:rgba?|color)\([^)]*\)/g); if (m) { base = rgb(m[m.length - 1]); continue; } } const c = rgb(st.backgroundColor); if (c[3] >= 0.99) base = c; else if (c[3] > 0) layers.push(c); } }
  let bg = base || [255, 255, 255, 1]; for (let i = layers.length - 1; i >= 0; i--) bg = over(layers[i], bg);
  const fg = rgb(getComputedStyle(el).color); fg[3] *= op; const a = lum(over(fg, bg)), b = lum(bg); return +((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(2);
}, sel); };
// ينتظر انتهاء الانتقالات والحركات المحدودة: ألوان الأزرار تتحول خلال 0.2 ثانية، والقراءة أثناء التحول تعطي لوناً وسطاً
const rest = (pg) => pg.evaluate(() => Promise.all(document.getAnimations().filter((a) => a.effect && Number.isFinite(a.effect.getComputedTiming().endTime)).map((a) => a.finished.catch(() => {}))).then(() => true));
// هل تخرج الصفحة عن عرض الشاشة؟ (على الهاتف يُصغِّر الخروجُ الصفحةَ كلها أو يجعلها تتحرك جانبياً). يعيد null أو وصف العنصر المتسبب
const overflow = (pg) => pg.evaluate(() => {
  const d = document.documentElement, w = d.clientWidth; if (d.scrollWidth <= w + 1) return null;
  let worst = null; for (const el of document.querySelectorAll('#view *')) { const r = el.getBoundingClientRect(), out = Math.max(-r.left, r.right - w); if (r.width && out > 1 && (!worst || out >= worst.out)) worst = { out, el: el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().replace(/\s+/g, '.') : '') }; }
  return 'عرض المحتوى ' + d.scrollWidth + ' والشاشة ' + w + (worst ? '، أبعد عنصر: ' + worst.el + ' (يخرج ' + Math.round(worst.out) + 'px)' : '');
});
const PURPLE = hex('#2E1065'), GOLD = hex('#F5A623'), CREAM = hex('#FFFBEE');
// ألوان شارات أنواع الأسئلة كما هي في صفحات الملزمة (app/part1 و part2)
const TAGCOL = { 'سؤال': '#6D28D9', 'تعريف': '#1D4ED8', 'علل': '#BE185D', 'ماذا يحصل': '#C2410C', 'علام يعتمد': '#4338CA', 'قارن': '#0F766E', 'نشاط': '#B45309', 'اشتق': '#047857', 'صح/خطأ': '#E11D48', 'اختر': '#7C3AED', 'ما الفائدة': '#0E7490', 'فكّر': '#A16207', 'ارسم': '#92400E', 'وضّح': '#0E7490', 'مسألة': '#5B21B6' };
const arN = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
const norm = (s) => String(s).replace(/\s+/g, ' ').trim();
// اختبار الفصل الأول محصوراً في ثلاثة أسئلة عادية (الأسئلة ٣ إلى ٥: بلا تسميات أشكال ولا خيار «كل الاحتمالات السابقة»)
const quiz1 = async (env, opt) => { const pg = await env.page(opt); await only(pg, 'content/ch1.json', (d) => ({ ...d, mcq: d.mcq.slice(2, 5) })); await pg.go('#/quiz/1/mcq'); await pg.waitForSelector('.opts button'); await fontsReady(pg); return pg; };

uitest('هوية الملزمة: نص السؤال بخط Cairo والعناوين بخط El Messiri، وعنوان الصفحة شريط بنفسجي تحته خط ذهبي', async (env) => {
  const pg = await quiz1(env);
  assert.match(await css(pg, '.card .q', 'fontFamily'), /^"?Cairo/); assert.match(await css(pg, 'main h1', 'fontFamily'), /^"?El Messiri/);
  assert.ok(await pg.evaluate(() => document.fonts.check('700 20px "Cairo"', 'سؤال') && document.fonts.check('700 24px "El Messiri"', 'اختبار')), 'خطا الملزمة لم يُحمَّلا');
  assert.match(await css(pg, 'main h1', 'backgroundImage'), /linear-gradient\(.*rgb\(46, 16, 101\)/); assert.strictEqual(await css(pg, 'main h1', 'color'), 'rgb(255, 255, 255)');
  assert.ok((await css(pg, 'main h1', 'boxShadow')).includes(GOLD), 'لا خط ذهبي تحت العنوان');
  assert.match(await css(pg, '.brand b', 'fontFamily'), /^"?El Messiri/); assert.strictEqual(await css(pg, '.brand b', 'color'), PURPLE);
  assert.deepStrictEqual(pg.errors, []);
});

uitest('سؤال الاختيار كما في الملزمة: شارة «اختر» البنفسجية وشريطها الجانبي، ونص السؤال بنفسجي غامق، والخيارات a b c d', async (env) => {
  const pg = await quiz1(env);
  assert.strictEqual((await pg.locator('.card .q .tag').innerText()).trim(), 'اختر');
  assert.strictEqual(await css(pg, '.card .q .tag', 'backgroundColor'), hex('#7C3AED')); assert.match(await css(pg, '.card .q .tag', 'fontFamily'), /^"?El Messiri/);
  assert.strictEqual(await css(pg, '.card .q', 'color'), PURPLE);
  assert.strictEqual(await css(pg, '.card.qc', 'borderRightColor'), hex('#7C3AED')); assert.ok(parseFloat(await css(pg, '.card.qc', 'borderRightWidth')) >= 3);
  assert.deepStrictEqual(await pg.locator('.opts button .ol').allInnerTexts(), ['a', 'b', 'c', 'd']);
  assert.deepStrictEqual(pg.errors, []);
});

uitest('بعد الجواب: الصحيح أخضر والخطأ قرمزي بألوان الملزمة، والتعليل يبدأ بشارة «ج» الذهبية', async (env) => {
  const pg = await quiz1(env); const q = await pg.locator('.card .q').innerText(), item = J('content/ch1.json').mcq.find((x) => q.includes(x.q));
  const wrong = item.o[(item.a + 1) % item.o.length]; await pg.locator('.opts button', { hasText: wrong }).first().click(); await pg.waitForSelector('.why'); await rest(pg);
  assert.strictEqual(await css(pg, '.opts button.no', 'borderTopColor'), hex('#BE185D')); assert.strictEqual(await css(pg, '.opts button.ok', 'borderTopColor'), hex('#15803D'));
  assert.strictEqual((await pg.locator('.why .jc').innerText()).trim(), 'ج'); assert.strictEqual(await css(pg, '.why .jc', 'backgroundColor'), hex('#FFE3A3'));
  assert.ok((await pg.locator('.why').innerText()).includes(item.why.slice(0, 20)));
  assert.strictEqual(await css(pg, '.why', 'backgroundColor'), CREAM, 'مربع التعليل ليس مربع ملاحظات الملزمة الكريمي'); assert.strictEqual(await css(pg, '.why', 'borderRightColor'), GOLD);
  assert.deepStrictEqual(pg.errors, []);
});

uitest('أسئلة الملزمة: شارة النوع بلونها في الملزمة (علل قرمزي، تعريف أزرق…) مع شريط جانبي بلونها وشارة «وزاري» لسنواته', async (env) => {
  const COL = { 'علل': '#BE185D', 'تعريف': '#1D4ED8', 'ماذا يحصل': '#C2410C', 'قارن': '#0F766E' };
  for (const tag of Object.keys(COL)) {
    const pg = await env.page(); await only(pg, 'content/bank/ch1.json', (d) => ({ ...d, qs: [d.qs.find((q) => q.tag === tag && q.src)] }));
    await pg.go('#/practice/1/all'); await pg.waitForSelector('.card .q .tag');
    assert.strictEqual((await pg.locator('.card .q .tag').innerText()).trim(), tag);
    assert.strictEqual(await css(pg, '.card .q .tag', 'backgroundColor'), hex(COL[tag]), 'لون شارة ' + tag); assert.strictEqual(await css(pg, '.card.qc', 'borderRightColor'), hex(COL[tag]), 'لون شريط ' + tag);
    assert.strictEqual((await pg.locator('.card .q .wz b').innerText()).trim(), 'وزاري'); assert.match(await pg.locator('.card .q .wz').innerText(), /20\d\d/);
    assert.deepStrictEqual(pg.errors, []);
  }
});

uitest('سؤال «اختر» من الملزمة: خياراته تظهر مع السؤال ولا تكشف الجواب الصحيح', async (env) => {
  const pg = await env.page(); await only(pg, 'content/bank/ch1.json', (d) => ({ ...d, qs: d.qs.filter((q) => q.id === '1-40') }));
  await pg.go('#/practice/1/all'); await pg.waitForSelector('.card .q');
  const qo = pg.locator('.card .qo'); await qo.waitFor({ state: 'visible' }); const t = await qo.innerText();
  for (const l of ['(a)', '(b)', '(c)', '(d)']) assert.ok(t.includes(l), 'الخيار ' + l + ' غير ظاهر');
  const marked = await qo.evaluate((el) => [...el.querySelectorAll('*')].filter((x) => { const s = getComputedStyle(x); return s.backgroundColor !== 'rgba(0, 0, 0, 0)' || /✓/.test(x.textContent) || s.boxShadow !== 'none'; }).length);
  assert.strictEqual(marked, 0, 'خيار مميَّز قبل الجواب');
  await pg.click('#show'); assert.ok((await pg.locator('#after .ans').innerText()).includes('✓'), 'الجواب النموذجي يجب أن يحدد الخيار الصحيح');
});

uitest('خيارات هي تسميات أشكال ((a)…(d) أو «الشكل a»…): تبقى بترتيبها في صف واحد من اليمين، بلا حرف مكرر بجانبها', async (env) => {
  for (const [ch, key, want] of [[2, '2-57', ['الشكل a', 'الشكل b', 'الشكل c', 'الشكل d']], [1, '1-37', ['(a)', '(b)', '(c)', '(d)']]]) for (let i = 0; i < 3; i++) {
    const pg = await env.page(); await only(pg, `content/ch${ch}.json`, (d) => ({ ...d, mcq: d.mcq.filter((q) => (q.fig || []).includes(key)) }));
    await pg.go(`#/quiz/${ch}/mcq`); await pg.waitForSelector('.opts button');
    assert.deepStrictEqual((await pg.locator('.opts button .ot').allInnerTexts()).map(norm), want);
    assert.strictEqual(await pg.locator('.opts button .ol').count(), 0, 'حرف مكرر بجانب التسمية');
    const bx = await pg.locator('.opts button').evaluateAll((bs) => bs.map((b) => { const r = b.getBoundingClientRect(); return { x: Math.round(r.left), y: Math.round(r.top), h: Math.round(r.height) }; }));
    assert.strictEqual(new Set(bx.map((b) => b.y)).size, 1, 'التسميات ليست في صف واحد');
    for (let k = 1; k < bx.length; k++) assert.ok(bx[k].x < bx[k - 1].x, 'التسميات ليست مرتبة من اليمين إلى اليسار');
    assert.ok(bx.every((b) => b.h >= 44), 'زر خيار أقصر من ٤٤');
    if (!i) { await pg.locator('.opts button').first().click(); await pg.waitForSelector('#nx'); assert.strictEqual(await pg.locator('.opts button.ok').count(), 1); assert.deepStrictEqual(pg.errors, []); }
  }
});

uitest('خيار يشير إلى ما قبله («كل الاحتمالات السابقة»، «ولا واحدة منها») يبقى آخر الخيارات، وبقية الخيارات يختلط ترتيبها', async (env) => {
  const seen = new Set();
  for (const [ch, k] of [[1, 1], [6, 0]]) for (let i = 0; i < 5; i++) {
    const q = J(`content/ch${ch}.json`).mcq[k], pg = await env.page(); await only(pg, `content/ch${ch}.json`, (d) => ({ ...d, mcq: [d.mcq[k]] }));
    await pg.go(`#/quiz/${ch}/mcq`); await pg.waitForSelector('.opts button');
    const ts = (await pg.locator('.opts button .ot').allInnerTexts()).map(norm);
    assert.strictEqual(ts[ts.length - 1], norm(q.o[q.o.length - 1]), 'الخيار الأخير: ' + ts.join(' | '));
    assert.deepStrictEqual(ts.slice().sort(), q.o.map(norm).sort()); assert.deepStrictEqual(await pg.locator('.opts button .ol').allInnerTexts(), ['a', 'b', 'c', 'd']);
    seen.add(ch + ':' + ts.slice(0, -1).join('|'));
  }
  assert.ok(seen.size > 2, 'بقية الخيارات لا يختلط ترتيبها');
});

uitest('خيار يبدأ برمز لاتيني («XL أكبر من XC») يُقرأ من اليمين كما كُتب، في اختبار الفصل واختبار المستوى وصفحة التحدي', async (env) => {
  // موضع أول رمز وآخر رمز في كل خيار: الأول يجب أن يكون إلى يمين الأخير (وإلا قُرئت الجملة معكوسة المعنى)
  const ends = (pg) => pg.evaluate(() => [...document.querySelectorAll('.opts button')].map((b) => { const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { const m = /^\s*([A-Za-zΔ]\S*) .* ([A-Za-zΔ]\S*)\s*$/.exec(n.data); if (!m) continue; const r = document.createRange(), at = (i, l) => { r.setStart(n, i); r.setEnd(n, i + l); return Math.round(r.getBoundingClientRect().left); };
      return { t: n.data.trim(), first: at(n.data.indexOf(m[1]), m[1].length), last: at(n.data.lastIndexOf(m[2]), m[2].length) }; } return null; }).filter(Boolean));
  const check = async (pg, where) => { const l = await ends(pg); assert.strictEqual(l.length, 3, where + ': ' + JSON.stringify(l)); l.forEach((o) => assert.ok(o.first > o.last, where + ': «' + o.t + '» يُقرأ معكوساً')); };
  const one = (pg) => only(pg, 'content/ch3.json', (d) => ({ ...d, mcq: d.mcq.filter((q) => q.o.includes('XL أكبر من XC')) }));
  const quiz = await env.page(); await one(quiz); await quiz.go('#/quiz/3/mcq'); await quiz.waitForSelector('.opts button'); await check(quiz, 'اختبار الفصل');
  const pl = await env.page({ placed: false }); await one(pl); await pl.go('#/placement'); await pl.click('#pyes'); await pl.check('.chk input[value="3"]'); await pl.click('#pgo'); await pl.waitForSelector('.opts button'); await check(pl, 'اختبار المستوى');
  const q = J('content/ch3.json').mcq.find((x) => x.o.includes('XL أكبر من XC')), h = await quiz.evaluate((t) => GROW.qhash(t), q.q);
  const ch = await env.page({ user: null }); await ch.go('#/c/~30' + h); await ch.waitForSelector('.opts button'); await check(ch, 'صفحة التحدي');
});

uitest('اللوحة الجانبية على الحاسوب بهوية الملزمة: بنفسجي غامق بحافة ذهبية، والقسم الحالي ذهبي، والأسماء بخط El Messiri', async (env) => {
  const pg = await env.page({ width: 1366, height: 768 }); await pg.go('#/train'); await fontsReady(pg);
  const nav = await pg.locator('.nav').boundingBox(); assert.ok(nav.x > 1200 && nav.height > 700, 'اللوحة يجب أن تكون عموداً على اليمين');
  assert.match(await css(pg, '.nav', 'backgroundImage') + (await css(pg, '.nav', 'backgroundColor')), /rgb\(46, 16, 101\)/);
  assert.strictEqual(await css(pg, '.nav', 'borderLeftColor'), GOLD); assert.ok(parseFloat(await css(pg, '.nav', 'borderLeftWidth')) >= 2);
  assert.strictEqual(await css(pg, '.nav a.on', 'backgroundColor'), GOLD); assert.strictEqual(await css(pg, '.nav a.on', 'color'), PURPLE);
  assert.strictEqual((await pg.locator('.nav a.on').innerText()).trim(), 'تدرّب');
  assert.match(await css(pg, '.nav a span', 'fontFamily'), /^"?El Messiri/);
  assert.ok((await contrast(pg, '.nav a:not(.on) span')) >= 4.5 && (await contrast(pg, '.nav a.on span')) >= 4.5, 'تباين أسماء الأقسام ضعيف');
  assert.deepStrictEqual(pg.errors, []);
});

uitest('شريط التنقل في الهاتف بهوية الملزمة نفسها (بنفسجي غامق بحافة ذهبية من الأعلى)', async (env) => {
  const pg = await env.page(); await pg.go('#/train');
  const nav = await pg.locator('.nav').boundingBox(); assert.ok(nav.y > 700 && nav.width >= 389, 'الشريط يجب أن يكون أسفل الشاشة');
  assert.match(await css(pg, '.nav', 'backgroundImage') + (await css(pg, '.nav', 'backgroundColor')), /rgb\(46, 16, 101\)/);
  assert.strictEqual(await css(pg, '.nav', 'borderTopColor'), GOLD); assert.strictEqual(await css(pg, '.nav a.on', 'backgroundColor'), GOLD);
  for (const a of await pg.locator('.nav a').all()) { const b = await a.boundingBox(); assert.ok(b.height >= 44, 'زر تنقل أقصر من ٤٤'); }
});

uitest('التباين كافٍ للقراءة في شاشة السؤال (الوضع الفاتح والليلي)', async (env) => {
  for (const dark of [false, true]) {
    const pg = await quiz1(env, { dark }); const where = dark ? ' (ليلي)' : ' (فاتح)';
    for (const s of ['.card .q', '.opts button .ot', '.opts button .ol', '.prog', 'main h1', 'main > p a', '.brand b', '.brand small']) assert.ok((await contrast(pg, s)) >= 4.5, 'تباين ضعيف: ' + s + where + ' = ' + (await contrast(pg, s)));
    await pg.locator('.opts button').first().click(); await pg.waitForSelector('#nx'); await rest(pg);
    for (const s of ['.why', '#nx', '.opts button.ok .ot']) assert.ok((await contrast(pg, s)) >= 4.5, 'تباين ضعيف: ' + s + where + ' = ' + (await contrast(pg, s)));
  }
});

uitest('الوضع الليلي: الجواب النموذجي (بتنسيق الملزمة) على ورقة بيضاء بحبر داكن', async (env) => {
  const pg = await env.page({ dark: true }); await only(pg, 'content/bank/ch1.json', (d) => ({ ...d, qs: [d.qs.find((q) => q.tag === 'علل' && q.src)] }));
  await pg.go('#/practice/1/all'); await pg.click('#show'); await pg.waitForSelector('#after .ans');
  assert.strictEqual(await css(pg, '#after .ans', 'backgroundColor'), 'rgb(255, 255, 255)'); assert.strictEqual(await css(pg, '#after .ans', 'color'), hex('#1E1533'));
  assert.ok((await contrast(pg, '.card .q')) >= 4.5);
  const p2 = await env.page({ dark: true }); await only(p2, 'content/bank/ch1.json', (d) => ({ ...d, qs: d.qs.filter((q) => q.id === '1-40') }));
  await p2.go('#/practice/1/all'); await p2.waitForSelector('.card .qo');
  assert.strictEqual(await css(p2, '.card .qo', 'backgroundColor'), 'rgb(255, 255, 255)', 'خيارات «اختر» (بحبر الملزمة الداكن) يجب أن تكون على ورقة بيضاء'); assert.strictEqual(await css(p2, '.card .qo', 'color'), hex('#1E1533'));
});

uitest('صفحة مستلم التحدي بهوية الملزمة: شارة «اختر» وشريطها، والخيارات بحروفها وبترتيب بطاقة التحدي نفسه، والتعليل بشارة «ج»', async (env) => {
  const q = J('content/ch1.json').mcq[3], st = await env.page(); await st.go('#/home'); const h = await st.evaluate((t) => GROW.qhash(t), q.q);
  for (let i = 0; i < 4; i++) {
    const pg = await env.page({ user: null }); await pg.go('#/c/~10' + h); await pg.waitForSelector('.opts button'); await fontsReady(pg);
    assert.deepStrictEqual((await pg.locator('.opts button .ot').allInnerTexts()).map(norm), q.o.map(norm), 'ترتيب الخيارات يخالف بطاقة التحدي');
    assert.deepStrictEqual(await pg.locator('.opts button .ol').allInnerTexts(), ['a', 'b', 'c', 'd']);
    if (i) continue;
    assert.strictEqual(norm(await pg.locator('.card .q .tag').innerText()), 'اختر'); assert.strictEqual(await css(pg, '.card .q .tag', 'backgroundColor'), hex(TAGCOL['اختر']));
    assert.strictEqual(await css(pg, '.card.qc', 'borderRightColor'), hex(TAGCOL['اختر'])); assert.strictEqual(await css(pg, '.card .q', 'color'), PURPLE);
    assert.match(await css(pg, 'main h1', 'backgroundImage'), /linear-gradient\(.*rgb\(46, 16, 101\)/); assert.match(await css(pg, '.card .q', 'fontFamily'), /^"?Cairo/);
    assert.strictEqual(await pg.locator('.nav').count(), 0, 'الزائر لا يرى شريط الأقسام');
    await pg.locator('.opts button').nth((q.a + 1) % 4).click(); await pg.waitForSelector('.why .jc'); await rest(pg);
    assert.strictEqual(await css(pg, '.opts button.ok', 'borderTopColor'), hex('#15803D')); assert.strictEqual(await css(pg, '.opts button.no', 'borderTopColor'), hex('#BE185D'));
    assert.strictEqual(await css(pg, '.why', 'backgroundColor'), CREAM); assert.deepStrictEqual(pg.errors, []);
  }
});

uitest('ورقة الامتحان بهوية الملزمة: لكل سؤال رقمه وشارة نوعه وشريط بلونها، والمسألة بشارة «مسألة»، وكذلك في التصحيح', async (env) => {
  const pg = await env.page(); await pg.go('#/exam/daily'); await pg.selectOption('#ech', '1'); await pg.waitForSelector('#etp input');
  for (const c of await pg.locator('#etp input').all()) await c.check();
  await pg.click('#ego'); await pg.waitForSelector('.exq'); await fontsReady(pg);
  const read = () => pg.locator('.exq').evaluateAll((els) => els.map((el) => { const t = el.querySelector('.q .tag, .pq .tag'), cs = (x) => getComputedStyle(x), n = el.querySelector('.exn .qn');
    return { tag: t ? t.textContent.trim() : '', bg: t ? cs(t).backgroundColor : '', bar: cs(el).borderRightColor, w: parseFloat(cs(el).borderRightWidth), num: n ? n.textContent.trim() : '', extra: el.querySelectorAll('.tag').length }; }));
  const check = (rows, where) => {
    assert.ok(rows.length >= 4, 'أسئلة الورقة قليلة: ' + rows.length);
    rows.forEach((r, i) => { assert.ok(TAGCOL[r.tag], where + ': سؤال بلا شارة نوع معروفة: «' + r.tag + '»'); assert.strictEqual(r.bg, hex(TAGCOL[r.tag]), where + ': لون شارة ' + r.tag);
      assert.strictEqual(r.bar, r.bg, where + ': لون الشريط الجانبي'); assert.ok(r.w >= 3, where + ': الشريط الجانبي رفيع'); assert.strictEqual(r.num, 'س' + arN(i + 1), where + ': رقم السؤال'); assert.strictEqual(r.extra, 1, where + ': شارة واحدة لكل سؤال'); });
    assert.ok(rows.some((r) => r.tag === 'مسألة') && rows.some((r) => r.tag !== 'مسألة'), where + ': الورقة الشاملة فيها شرح ومسائل');
  };
  check(await read(), 'الورقة');
  assert.match(await css(pg, '.exq .q', 'fontFamily'), /^"?Cairo/); assert.strictEqual(await css(pg, '.exq .q', 'color'), PURPLE);
  pg.once('dialog', (d) => d.accept()); await pg.click('#sub'); await pg.waitForSelector('.exq .ans');
  check(await read(), 'التصحيح'); assert.deepStrictEqual(pg.errors, []);
});

uitest('صفحة المسألة بهوية الملزمة: شارة «مسألة» وشريطها الجانبي، والحل في مربع الملاحظات الكريمي بحافته الذهبية', async (env) => {
  const pg = await env.page(); await pg.go('#/prob/1/all'); await pg.waitForSelector('.prob .pq'); await fontsReady(pg);
  assert.strictEqual(norm(await pg.locator('.prob .pq .tag').innerText()), 'مسألة'); assert.strictEqual(await css(pg, '.prob .pq .tag', 'backgroundColor'), hex(TAGCOL['مسألة']));
  assert.strictEqual(await css(pg, '.tq.prob', 'borderRightColor'), hex(TAGCOL['مسألة'])); assert.ok(parseFloat(await css(pg, '.tq.prob', 'borderRightWidth')) >= 3);
  assert.match(await css(pg, '.prob .pq', 'fontFamily'), /^"?Cairo/);
  await pg.click('#rev'); await pg.waitForSelector('#sol .why');
  assert.strictEqual(await css(pg, '#sol .why', 'backgroundColor'), CREAM); assert.strictEqual(await css(pg, '#sol .why', 'borderRightColor'), GOLD);
  assert.ok((await contrast(pg, '#sol .why')) >= 4.5 && (await contrast(pg, '.prob .pq')) >= 4.5); assert.deepStrictEqual(pg.errors, []);
});

uitest('أسئلة اليوم (الأستاذ): شارة نوع السؤال وشريط بطاقته بلون النوع في الملزمة، وخيارات «اختر» لا تكشف الجواب على الشاشة', async (env) => {
  const T = { date: new Date().toDateString(), ch: 1, topics: ['5-1'], section: 'أ', per: 1, all: false, used: [], res: {} };
  const pg = await env.page({ user: 'teacher', store: { 'plat-roster': JSON.stringify({ sections: [{ name: 'أ', students: ['طالب تجريبي'] }] }), 'plat-today': JSON.stringify(T) } });
  await only(pg, 'content/bank/ch1.json', (d) => ({ ...d, qs: d.qs.filter((q) => q.id === '1-40') }));
  await pg.go('#/today/s/0'); await pg.waitForSelector('.tq .qq'); await fontsReady(pg);
  assert.strictEqual(norm(await pg.locator('.tq .tag').innerText()), 'اختر'); assert.strictEqual(await css(pg, '.tq .tag', 'backgroundColor'), hex(TAGCOL['اختر']));
  assert.strictEqual(await css(pg, '.tq.qc', 'borderRightColor'), hex(TAGCOL['اختر']));
  const marked = await pg.locator('.tq .qo').evaluate((el) => [...el.querySelectorAll('*')].filter((x) => { const c = getComputedStyle(x); return c.backgroundColor !== 'rgba(0, 0, 0, 0)' || /✓/.test(x.textContent) || c.boxShadow !== 'none'; }).length);
  assert.strictEqual(marked, 0, 'خيار مميَّز على شاشة الصف قبل إظهار الجواب');
  assert.strictEqual(await css(pg, '.dots button.cur', 'outlineColor'), GOLD, 'دائرة السؤال الحالي ليست بذهبي الملزمة');
  await pg.click('#sh'); assert.ok((await pg.locator('.tq .ansz').innerText()).includes('✓')); assert.deepStrictEqual(pg.errors, []);
});

uitest('لون شريط الهاتف العلوي يتبع ترويسة المنصة: أبيض في الوضع الفاتح وبنفسجي ليلي في الوضع الليلي', async (env) => {
  for (const dark of [false, true]) {
    const pg = await env.page({ dark }); await pg.go('#/home');
    const got = await pg.evaluate(() => ({ meta: document.querySelector('meta[name="theme-color"]').content.toLowerCase(), top: getComputedStyle(document.querySelector('.top')).backgroundColor }));
    assert.strictEqual(hex(got.meta), got.top, 'لون الشريط العلوي لا يطابق الترويسة' + (dark ? ' (ليلي)' : ' (فاتح)')); assert.strictEqual(got.meta, dark ? '#1e1140' : '#ffffff');
  }
});

uitest('شارة «وزاري» بسنوات كثيرة تلتف داخل بطاقة السؤال ولا تُخرج الصفحة عن عرض الهاتف', async (env) => {
  const many = (d) => ({ ...d, qs: [d.qs.find((q) => q.id === '1-0')] }); assert.ok(J('content/bank/ch1.json').qs.find((q) => q.id === '1-0').src.split('·').length >= 8, 'السؤال 1-0 لم يعد كثير السنوات');
  const pg = await env.page({ width: 360 }); await only(pg, 'content/bank/ch1.json', many);
  await pg.go('#/practice/1/all'); await pg.waitForSelector('.card .q .wz'); await fontsReady(pg);
  assert.strictEqual(await overflow(pg), null); assert.strictEqual((await pg.locator('.card .q .wz span').count()), 8);
  const tp = await env.page({ user: 'teacher', width: 360 }); await only(tp, 'content/bank/ch1.json', many);
  await tp.go('#/today'); await tp.waitForSelector('#view > *'); await fontsReady(tp);
  assert.strictEqual(await overflow(tp), null);
});

uitest('لا شاشة من شاشات المنصة تخرج عن عرض الهاتف (٣٦٠)', async (env) => {
  // صفحة جديدة لكل شاشة: الانتقال داخل الصفحة نفسها لا يُعلِم بانتهاء رسم الشاشة الجديدة، فيُقاس القديم
  const check = async (opt, hash, sel) => { const pg = await env.page({ width: 360, ...opt }); await pg.go(hash); if (sel) await pg.waitForSelector(sel); await pg.waitForLoadState('networkidle'); await fontsReady(pg);
    assert.strictEqual(await overflow(pg), null, 'الشاشة ' + hash); assert.deepStrictEqual(pg.errors, [], 'خطأ في ' + hash); await pg.context().close(); };
  const st = await env.page({ width: 360 }); await st.go('#/ch/1'); const topic = await st.locator('a[href^="#/topic/"]').first().getAttribute('href'), hsh = await st.evaluate((t) => GROW.qhash(t), J('content/ch1.json').mcq[3].q);
  for (const h of ['#/home', '#/path', '#/ch/1', topic, '#/practice/1/all', '#/lab', '#/train', '#/problems', '#/prob/1/all', '#/exams', '#/exam/daily', '#/exam/monthly', '#/exam/mid', '#/me', '#/quiz/1/mcq', '#/quiz/all/mcq']) await check({}, h);
  await check({ placed: false }, '#/placement');
  for (const h of ['#/teacher', '#/today']) await check({ user: 'teacher' }, h);
  await check({ user: null }, '#/login'); await check({ user: null }, '#/c/~10' + hsh, '.opts button');
});

uitest('صف جواب المسألة (الرمز = الناتج ×10 الأس والوحدة) يبقى داخل بطاقته على هاتف عرضه ٣٦٠: في صفحة المسألة وفي ورقة الامتحان', async (env) => {
  // كل عناصر الصف داخل حدود البطاقة (الصف يُكتب من اليسار، فما يزيد عن العرض يخرج من يسار البطاقة ثم من الشاشة)
  const outside = (pg) => pg.evaluate(() => [...document.querySelectorAll('.pin')].filter((row) => { const box = row.closest('.tq, .card').getBoundingClientRect(); return [...row.children].some((c) => { const r = c.getBoundingClientRect(); return r.left < box.left - 0.5 || r.right > box.right + 0.5; }); }).map((row) => row.innerText.replace(/\s+/g, ' ').trim()));
  const pg = await env.page({ width: 360 });
  for (const it of J('content/problems/ch1.json').items) {
    await pg.go('#/prob/1/all/' + encodeURIComponent(it.id)); await pg.waitForFunction((t) => (document.querySelector('main h1') || {}).textContent === t && document.querySelector('form.pin'), it.title); await fontsReady(pg);
    assert.deepStrictEqual(await outside(pg), [], it.id + ': صف الجواب يخرج عن بطاقة المسألة'); assert.strictEqual(await overflow(pg), null, it.id);
    const w = await pg.locator('#pa').evaluate((el) => el.getBoundingClientRect().width); assert.ok(w >= 64, it.id + ': خانة الناتج ضاقت إلى ' + Math.round(w));
  }
  const ex = await env.page({ width: 360 }); await ex.go('#/exam/monthly'); await ex.selectOption('#ech', '1'); await ex.click('#emode a[data-v="pr"]');
  await ex.click('#ego'); await ex.waitForSelector('.exq .pin'); await fontsReady(ex);
  assert.ok((await ex.locator('.exq .pin').count()) >= 3, 'مسائل الورقة قليلة');
  assert.deepStrictEqual(await outside(ex), [], 'صف الجواب يخرج عن بطاقة السؤال في ورقة الامتحان'); assert.strictEqual(await overflow(ex), null);
  const ws = await ex.locator('.exq .pin input[data-i]').evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().width))); assert.ok(ws.every((w) => w >= 64), 'خانة ناتج ضاقت في الامتحان: ' + ws);
  assert.deepStrictEqual(pg.errors.concat(ex.errors), []);
});

uitest('المسار: دائرة الفصل الحالي بذهبي الملزمة ورقمها بنفسجي غامق، في الوضع الفاتح والليلي', async (env) => {
  for (const dark of [false, true]) {
    const pg = await env.page({ dark }); await pg.go('#/path'); await pg.waitForSelector('.pn.cur .dot'); await fontsReady(pg);
    assert.strictEqual(await css(pg, '.pn.cur .dot', 'backgroundColor'), GOLD, dark ? 'ليلي' : 'فاتح'); assert.strictEqual(await css(pg, '.pn.cur .dot', 'color'), PURPLE, dark ? 'ليلي' : 'فاتح');
    assert.ok((await contrast(pg, '.pn.cur .dot')) >= 4.5);
  }
});

uitest('أسئلة اليوم: مربع اختيار الموضوع لا ينكمش حين يلتف اسم الموضوع على سطرين، والموضوع المختار بحدّ ذهبي الملزمة', async (env) => {
  const pg = await env.page({ user: 'teacher', width: 360 }); await pg.go('#/today'); await pg.waitForSelector('#tps .tp input'); await fontsReady(pg);
  const rows = await pg.locator('#tps .tp').evaluateAll((els) => els.map((el) => { const r = el.querySelector('input').getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), lines: Math.round(el.getBoundingClientRect().height) }; }));
  assert.ok(rows.some((r) => r.lines > 60), 'لا موضوع باسم طويل يلتف على سطرين: الفحص لا يفحص شيئاً');
  assert.deepStrictEqual(rows.filter((r) => r.w !== 22 || r.h !== 22), [], 'مربع اختيار انكمش');
  await pg.locator('#tps .tp input:not([disabled])').first().check(); await rest(pg);
  assert.strictEqual(await css(pg, '#tps .tp.on', 'borderTopColor'), GOLD);
});

uitest('الوضع المنفرد (‎?solo=bank) بقالب الملزمة الفاتح: مربع التعليل كريمي بحبر داكن كبقية الصفحة', async (env) => {
  const pg = await env.page(); await only(pg, 'content/ch1.json', (d) => ({ ...d, mcq: d.mcq.slice(2, 5) }));
  await pg.go('?solo=bank#/quiz/1/mcq'); await pg.waitForSelector('.opts button'); await fontsReady(pg);
  await pg.locator('.opts button').first().click(); await pg.waitForSelector('.why'); await rest(pg);
  assert.strictEqual(await css(pg, '.why', 'backgroundColor'), CREAM); assert.strictEqual(await css(pg, '.why', 'color'), hex('#1E1533'));
  for (const s of ['.why', '.why > b', '.card .q', '.opts button .ot']) assert.ok((await contrast(pg, s)) >= 4.5, 'تباين ضعيف: ' + s + ' = ' + (await contrast(pg, s)));
  assert.deepStrictEqual(pg.errors, []);
});

uitest('مقروء في الوضع الفاتح والليلي: بطاقة الدعوة (ورقة فاتحة في الوضعين) وبطاقات المهام وشريط «ابدأ من هنا» في الرئيسية، وبطاقات الفصول في الامتحانات', async (env) => {
  for (const dark of [false, true]) {
    const where = dark ? ' (ليلي)' : ' (فاتح)', pg = await env.page({ dark }); await pg.go('#/home'); await pg.waitForSelector('.task.invite .go'); await fontsReady(pg);
    for (const s of ['.task.invite b', '.task.invite small', '.task.invite .go', '.task:not(.invite) b', '.task:not(.invite) small', '.task:not(.invite) .go', '.hero2 small', '.hero2 b']) assert.ok((await contrast(pg, s)) >= 4.5, 'تباين ضعيف: ' + s + where + ' = ' + (await contrast(pg, s)));
    const ex = await env.page({ dark }); await ex.go('#/exams'); await ex.waitForSelector('.ch .n'); await fontsReady(ex);
    for (const s of ['.ch .n', '.ch b', '.ch .small']) assert.ok((await contrast(ex, s)) >= 4.5, 'تباين ضعيف في الامتحانات: ' + s + where + ' = ' + (await contrast(ex, s)));
  }
});

/* ------------------------------ البيانات ------------------------------ */
test('خيارات سؤال «اختر» في بنك الملزمة لا تحمل ما يميّز الجواب الصحيح (لا علامة ولا تظليل ولا لون مختلف)، والجواب النموذجي يحدده', () => {
  const strip = (h) => norm(String(h).replace(/<[^>]+>/g, ' ')); let n = 0;
  for (let ch = 1; ch <= 9; ch++) for (const q of J(`content/bank/ch${ch}.json`).qs) {
    if (q.tag !== 'اختر') { assert.ok(!q.o, q.id + ': خيارات في سؤال ليس «اختر»'); continue; }
    n++; assert.ok(q.o, q.id + ': سؤال «اختر» بلا خيارات');
    assert.ok(!/✓|background|box-shadow/.test(q.o), q.id + ': في الخيارات ما يكشف الجواب الصحيح');
    const divs = [...q.o.matchAll(/<div style="([^"]*)">/g)].map((m) => m[1]).slice(1), bs = [...q.o.matchAll(/<b [^>]*style="([^"]*)"[^>]*>\(([a-f])\)<\/b>/g)];
    assert.ok(divs.length >= 2 && new Set(divs).size === 1, q.id + ': خيار بتنسيق يخالف إخوته');
    assert.strictEqual(new Set(bs.map((m) => m[1])).size, 1, q.id + ': حرف خيار بلون يخالف إخوته');
    assert.deepStrictEqual(bs.map((m) => m[2]), 'abcdef'.slice(0, divs.length).split(''), q.id + ': حروف الخيارات');
    assert.ok(!/<span[^>]*>\s*<\/span>/.test(q.o), q.id + ': بقايا علامة الصح (عنصر فارغ)');
    assert.ok(/✓/.test(q.a), q.id + ': الجواب النموذجي لا يحدد الخيار الصحيح');
    assert.strictEqual(strip(q.o), strip(q.a.replace(/✓/g, '')), q.id + ': خيارات السؤال تخالف خيارات الجواب النموذجي');
    // الخيار الصحيح (المعلَّم في الجواب النموذجي) لا يحمل في خيارات السؤال أي تنسيق لا يحمله غيره
    const cut = (h) => h.match(/<div style="[^"]*">[\s\S]*?<\/div>/g) || [], sty = (h) => [...h.matchAll(/style="([^"]*)"/g)].map((m) => m[1]);
    const right = cut(q.a.replace(/^<div[^>]*>/, '')).findIndex((x) => /✓/.test(x)), opts = cut(q.o.replace(/^<div[^>]*>/, ''));
    assert.ok(right >= 0 && opts.length === divs.length, q.id + ': لم يُعرف الخيار الصحيح');
    const others = new Set(opts.filter((x, i) => i !== right).flatMap(sty));
    assert.deepStrictEqual(sty(opts[right]).filter((x) => !others.has(x)), [], q.id + ': الخيار الصحيح يحمل تنسيقاً يميّزه');
  }
  assert.ok(n >= 19, 'أسئلة «اختر» في البنك: ' + n);
});
