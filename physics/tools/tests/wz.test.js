// تدريب الوزاريات: بنك المسائل الوزارية (مبني من صفحات شرح الواجبات wN/) وصفحة اختيار الفصول والنوع وجولات التدريب
const fs = require('fs'), path = require('path'), assert = require('assert');
const ROOT = path.resolve(__dirname, '..', '..', '..'), PHYS = path.join(ROOT, 'physics');
const WZ = (ch) => JSON.parse(fs.readFileSync(path.join(PHYS, 'content', 'wz', `ch${ch}.json`), 'utf8'));
const text = (h) => String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const pagesOf = (ch) => fs.readdirSync(path.join(ROOT, 'w' + ch)).filter((d) => /^\d+$/.test(d)).map(Number).sort((a, b) => a - b);
const pageHtml = (ch, pg) => fs.readFileSync(path.join(ROOT, 'w' + ch, String(pg), 'index.html'), 'utf8');
// عناوين بطاقات المسائل في صفحة الشرح بترتيبها: [العنوان، الوسم]. (قراءة مستقلة عن أداة البناء)
const heads = (ch, pg) => [...pageHtml(ch, pg).matchAll(/<div class="st">([^<]*)<span>([^<]*)<\/span><\/div>/g)].map((m) => [m[1].trim(), m[2].trim()]);
const isWz = (label) => /وزاري/.test(label) && !/غير وزاري/.test(label);
const SITS = /^\d{4}( [^·،]+)?(·\d{4}( [^·،]+)?)*$/; // «2015 د1·2021 أ·2026 د1»: دورات تفصلها «·» كما في بنك أسئلة الشرح

/* ------------------------------ البيانات ------------------------------ */
test('بنك المسائل الوزارية يضم كل مسألة وزارية في صفحات شرح الواجبات (الفصول التسعة) بمعرّف فريد وسؤال وحل وسنوات ورودها', () => {
  const ids = new Set(); let total = 0;
  for (let ch = 1; ch <= 9; ch++) {
    const d = WZ(ch); assert.strictEqual(d.ch, ch);
    const want = pagesOf(ch).flatMap((pg) => heads(ch, pg).map(([t, l], k) => ({ id: `w${ch}-${pg}-${k}`, pg, t, l })).filter((x) => isWz(x.l)));
    assert.deepStrictEqual(d.items.map((x) => `${x.id} ${x.pg} ${x.t}`), want.map((x) => `${x.id} ${x.pg} ${x.t}`), 'مسائل الفصل ' + ch);
    for (const it of d.items) {
      assert.ok(!ids.has(it.id), 'معرّف مكرر ' + it.id); ids.add(it.id);
      assert.ok(text(it.q).length >= 30, 'نص المسألة قصير أو مفقود: ' + it.id); assert.ok(text(it.a).length >= 40, 'الحل مفقود: ' + it.id);
      assert.match(it.src, SITS, 'سنوات الورود: ' + it.id + ' ' + it.src); if (it.sim !== undefined) assert.match(it.sim, SITS, 'الورود المشابه: ' + it.id);
      if (it.book !== undefined) assert.match(it.book, /^(مثال|مسألة) \d+ من الكتاب$/, it.id);
    }
    total += d.items.length;
  }
  assert.ok(total >= 270, 'عدد المسائل الوزارية ' + total);
});

test('نص المسألة وحلها بوسوم العرض فقط: لا أزرار ولا سكربتات ولا خصائص، وأصنافها لا تتصادم مع أصناف المنصة', () => {
  const CLS = ['wm', 'wm ww', 'wx', 'wl', 'wb', 'wr', 'wt', 'wn', 'wf']; // بدائل m, m mw, mx, ln, lb, rq, tx, sn, ans في صفحات الشرح
  const css = fs.readFileSync(path.join(PHYS, 'app.css'), 'utf8').split('/* مسائل الوزاريات')[0]; // ما قبل تنسيق هذه الصفحة
  for (const c of ['wm', 'ww', 'wx', 'wl', 'wb', 'wr', 'wt', 'wn', 'wf']) assert.ok(!new RegExp('\\.' + c + '(?![\\w-])').test(css), 'الصنف .' + c + ' مستعمل في المنصة لغرض آخر');
  for (let ch = 1; ch <= 9; ch++) for (const it of WZ(ch).items) {
    for (const [name, h] of [['q', it.q], ['a', it.a]]) for (const t of h.match(/<[^>]*>/g) || []) {
      const m = /^<\/(div|span)>$|^<(div|span)(?: class="([^"]*)")?>$/.exec(t); assert.ok(m, `وسم غير مسموح في ${it.id}.${name}: ${t}`);
      if (m[3] !== undefined) assert.ok(CLS.includes(m[3]), `صنف غير معروف في ${it.id}.${name}: ${m[3]}`);
    }
    assert.ok(!/<div/.test(it.q), 'نص المسألة فقرة واحدة: ' + it.id);
    const open = (it.a.match(/<(div|span)\b/g) || []).length, close = (it.a.match(/<\/(div|span)>/g) || []).length; assert.strictEqual(open, close, 'وسوم غير متوازنة في حل ' + it.id);
  }
});

test('نص المسألة كما هو في صفحة الشرح حرفاً بحرف، وليس في قطعة الرموز اللاتينية ما ليس منها: لا قوس ناقص ولا رقم فرع ولا علامة ترقيم', () => {
  const flat = (h) => text(h).replace(/\s+/g, '');
  for (let ch = 1; ch <= 9; ch++) for (const it of WZ(ch).items) {
    const [, pg, k] = it.id.split('-').map(Number), html = pageHtml(ch, pg);
    const sq = [...html.matchAll(/<div class="st">[^<]*<span>[^<]*<\/span><\/div>(?:<div class="sq">([\s\S]*?)<\/div>(?=<button class="show">|<div class="sb">))?/g)][k][1];
    assert.strictEqual(flat(it.q), flat(sq), 'نص المسألة تغيّر: ' + it.id);
    if (!/تكملة الحل/.test(it.a)) assert.ok(flat(html).includes(flat(it.a)), 'نص الحل ليس كما في الصفحة: ' + it.id);
    // قطعة الرموز (wm) تُعرض من اليسار إلى اليمين معزولة عما حولها، فلا يبقى فيها من علامات الجملة العربية شيء، وإلا ظهر في غير موضعه
    for (const f of ['q', 'a']) for (const m of it[f].matchAll(/<span class="wm[^"]*">([^<]*)<\/span>(.?)/g)) {
      const t = m[1], at = ` في ${it.id}.${f}: «${t}»`; let d = 0, ok = true; for (const c of t) { if (c === '(') d++; else if (c === ')' && --d < 0) ok = false; }
      assert.ok(ok && d === 0, 'قوس داخل الرمز يقابله قوس خارجه (يظهر مقلوباً)' + at);
      assert.ok(t && !/^[\s.:،؛؟]|[\s.:،؛؟]$/.test(t), 'فراغ أو علامة ترقيم في طرف الرمز' + at);
      assert.ok(!/[.:،؟]\s+(?:\d|[a-d])$/.test(t) || !/[.\-–)]/.test(m[2]), 'رقم الفرع بعد نهاية الجملة داخل الرمز («(30V). 1» ثم «-»: يظهر الرقم قبل المقدار)' + at);
      assert.ok(!/[.:،؟]\s+\((?:\d|[a-d])\)$/.test(t), 'رمز الفرع «(a)» بعد نهاية الجملة داخل الرمز' + at);
      assert.ok(!/^\d+[:.]\s/.test(t), 'رقم الخطوة داخل الرمز («2: C1»: يظهر الرقم بعد الرمز)' + at);
    }
  }
});

test('المعادلة كلها في قطعة رموز واحدة: لا حرف رمزي (ℓ φ α ′) ولا جذر ولا علامة مقارنة خارج القطعة ملاصقاً لها، ولا تبدأ القطعة بعلامة «=» أو سهم «⇐» يخص الكلام العربي قبلها', () => {
  // ما بقي خارج القطعة من المعادلة يظهر في الجهة الأخرى منها («ℓ» ثم «= 1.6 m» تظهر «= 1.6 m ℓ»)، وعلامة «=» أو السهم في أول القطعة يظهر في طرفها البعيد عن الكلام الذي قبله («متصلة ⇐ ΔVT ثابت» تظهر «متصلة ΔVT ⇐ ثابت»)
  const G = '\\u0370-\\u03FF\\u2100-\\u214F\\u2032\\u2033\\u221A-\\u221C≈≠≤≥', near = (s, m) => `«${text(s.slice(Math.max(0, m.index - 40), m.index + m[0].length + 40))}»`;
  for (let ch = 1; ch <= 9; ch++) for (const it of WZ(ch).items) for (const f of ['q', 'a']) {
    const s = it[f]; let m;
    if ((m = new RegExp(`[${G}]\\s*<span class="wm`).exec(s))) assert.fail(`رمز من المعادلة خارج قطعتها (قبلها) في ${it.id}.${f}: ` + near(s, m));
    if ((m = new RegExp(`<span class="wm[^"]*">[^<]*</span>\\s*[${G}]`).exec(s))) assert.fail(`رمز من المعادلة خارج قطعتها (بعدها) في ${it.id}.${f}: ` + near(s, m));
    for (const x of s.matchAll(/<span class="wm[^"]*">([^<]*)<\/span>/g)) assert.ok(!/^[=≈≠≤≥⇐⇒←→]/.test(x[1]), `القطعة تبدأ بعلامة تخص ما قبلها في ${it.id}.${f}: «${x[1]}»`);
  }
});

test('المسألة التي يكمل حلها في الصفحة التالية («تكملة المسألة المحلولة») تأتي بحلها كاملاً، والتكملة ليست مسألة وحدها', () => {
  const items = WZ(1).items, by = (id) => items.find((x) => x.id === id);
  // [المسألة، صفحة التكملة، جملة من حل التكملة]
  for (const [id, pg, part] of [['w1-18-1', 19, 'Ceqk = C1 + Ck2'], ['w1-34-1', 35, null], ['w1-39-1', 40, null]]) {
    const cont = /<div class="st">(تكملة[^<]*)<span>([^<]*)<\/span><\/div><div class="sb">([\s\S]*?)<\/div><\/div>\s*\n/.exec(pageHtml(1, pg)); assert.ok(cont, 'لا تكملة في الصفحة ' + pg);
    const it = by(id); assert.ok(it, 'لا مسألة ' + id);
    const first = text(/<span class="mx">([\s\S]*?)<\/span>/.exec(cont[3])[1]); // أول معادلة في التكملة
    assert.ok(text(it.a).includes(first), `حل ${id} ينقصه ما في الصفحة ${pg}: ${first}`); if (part) assert.ok(text(it.a).includes(part));
    assert.ok(text(it.a).includes(cont[2].trim()), 'عنوان التكملة «' + cont[2] + '» غير ظاهر في الحل');
    assert.ok(!items.some((x) => x.pg === pg && /تكملة/.test(x.t)), 'التكملة مسألة مستقلة في الصفحة ' + pg);
  }
  // لا بطاقات أخرى بلا نص سؤال: إن أُضيفت تكملة جديدة في صفحات الشرح وجب أن تُدمج مع مسألتها
  let n = 0; for (let ch = 1; ch <= 9; ch++) for (const pg of pagesOf(ch)) n += (pageHtml(ch, pg).match(/<div class="st">[^<]*<span>[^<]*<\/span><\/div><div class="sb">/g) || []).length;
  assert.strictEqual(n, 3, 'بطاقات بلا نص سؤال في صفحات الشرح');
});

test('وسم البطاقة يُفكّ إلى دورات الورود والورود المشابه ومرجع الكتاب', () => {
  const { parseLabel } = require('../build_wz.js');
  assert.deepStrictEqual(parseLabel('وزاري 2015 د1 ، 2021 أ ، 2026 د1'), { src: '2015 د1·2021 أ·2026 د1' });
  assert.deepStrictEqual(parseLabel('وزاري 2007'), { src: '2007' });
  assert.deepStrictEqual(parseLabel('مثال 1 من الكتاب ، وزاري 2026 ت'), { src: '2026 ت', book: 'مثال 1 من الكتاب' });
  assert.deepStrictEqual(parseLabel('وزاري 2026 ت (مسألة 2 من الكتاب)'), { src: '2026 ت', book: 'مسألة 2 من الكتاب' });
  assert.deepStrictEqual(parseLabel('وزاري 2022 ت تط ، ورد مشابهاً 2024 د2'), { src: '2022 ت تط', sim: '2024 د2' });
  assert.deepStrictEqual(parseLabel('وزاري 2021 د3 تط ، ورد أيضاً 2026 ت'), { src: '2021 د3 تط·2026 ت' }); // «ورد أيضاً»: السؤال نفسه
  assert.deepStrictEqual(parseLabel('وزاري 2024 د1 أ (محاولات)'), { src: '2024 د1 أ محاولات' });
  assert.deepStrictEqual(parseLabel('وزاري 2024 د2 تط (محاولات) ، 2013 د3 ، ورد مشابهاً 2020 ت أ ، 2021 د2 تكميلي تط'), { src: '2024 د2 تط محاولات·2013 د3', sim: '2020 ت أ·2021 د2 تكميلي تط' });
  assert.deepStrictEqual(parseLabel('مسألة 1 من الكتاب ، وزاري 2020 ت أ ، ورد أيضاً 2017 د1 أ خ ، 2019 د1 أ'), { src: '2020 ت أ·2017 د1 أ خ·2019 د1 أ', book: 'مسألة 1 من الكتاب' });
  assert.strictEqual(parseLabel('مسألة 5 من الكتاب (غير وزاري)'), null); assert.strictEqual(parseLabel('سؤال إضافي (غير وزاري)'), null); assert.strictEqual(parseLabel('مثال 1 من الكتاب'), null);
});

test('ملفات بنك المسائل الوزارية مطابقة لما تبنيه الأداة الآن من صفحات الشرح (لم تتقادم ولم تُعدَّل باليد)', () => {
  const built = require('../build_wz.js').build();
  for (let ch = 1; ch <= 9; ch++) assert.deepStrictEqual(WZ(ch), built[ch], 'الفصل ' + ch + ': شغّل node physics/tools/build_wz.js');
});

/* ----- رسوم المسائل: شكل الدائرة مع نص المسألة (fig) والمخطط الطوري أو الرسم المطلوب مع الحل (afig) ----- */
const allItems = () => [1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((ch) => WZ(ch).items);
const FIGDIR = path.join(PHYS, 'content', 'figs'), figSvg = (k) => fs.readFileSync(path.join(FIGDIR, k + '.svg'), 'utf8');
const figText = (svg) => svg.replace(/<tspan font-size=[^>]*>[^<]*<\/tspan>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); // ما كُتب على الرسم بلا أدلة الرموز (C₁)
const nums = (t) => new Set(String(t).match(/\d+(?:\.\d+)?/g) || []);

test('كل مسألة وزارية يحيل نصها إلى شكل («كما في الشكل»، «من الشكل (19-a)») معها رسم الشكل مع السؤال', () => {
  const need = allItems().filter((x) => /(?:في|من) الشكل|\(الشكل/.test(text(x.q)));
  assert.strictEqual(need.length, 12, 'تغيّر عدد المسائل التي تحيل إلى شكل');
  for (const x of need) assert.ok(Array.isArray(x.fig) && x.fig.length, x.id + ' بلا رسم: ' + text(x.q).slice(0, 60));
  const ids = new Set(need.map((x) => x.id)); for (const x of allItems()) if (x.fig) assert.ok(ids.has(x.id), x.id + ' معها رسم ونصها لا يحيل إلى شكل');
});

test('كل مسألة يطلب نصها مخططاً أو رسماً، أو يصف حلها المخطط بالكلمات، معها الرسم مع الحل', () => {
  const need = allItems().filter((x) => /مخطط|رسم/.test(text(x.q)) || /المخطط:|مخطط الممانعة:|الرسم:|نرسم/.test(text(x.a)));
  assert.strictEqual(need.length, 27, 'تغيّر عدد المسائل التي تطلب مخططاً');
  for (const x of need) assert.ok(Array.isArray(x.afig) && x.afig.length, x.id + ' بلا رسم في الحل: ' + text(x.q).slice(0, 60));
  const ids = new Set(need.map((x) => x.id)); for (const x of allItems()) if (x.afig) assert.ok(ids.has(x.id), x.id + ' مع حلها رسم ونصها لا يطلبه');
});

test('الرسم الذي يذكر النص رقمه في الملزمة هو شكل الملزمة نفسه: (19-a) و(41) و(43)', () => {
  const by = Object.fromEntries(allItems().map((x) => [x.id, x]));
  assert.deepStrictEqual(by['w1-44-0'].fig, ['1-19-a']); assert.deepStrictEqual(by['w1-44-1'].fig, ['1-41']); assert.deepStrictEqual(by['w1-45-0'].fig, ['1-43']);
  for (const k of ['1-19-a', '1-41', '1-43']) assert.match(figSvg(k), /data-cap="الشكل \(/, k);
});

test('رسم دائرة المسألة يحمل قيم المسألة نفسها: كل سعة في النص مكتوبة على الرسم، ولا رقم على الرسم ليس في النص', () => {
  for (const x of allItems().filter((i) => i.fig)) {
    const q = text(x.q), on = nums(x.fig.map((k) => figText(figSvg(k))).join(' ')), inQ = nums(q);
    for (const m of q.matchAll(/(\d+(?:\.\d+)?)\s*μF/g)) assert.ok(on.has(m[1]), `${x.id}: السعة ${m[1]}μF ليست على الرسم`);
    for (const n of on) assert.ok(inQ.has(n), `${x.id}: على الرسم ${n} وليس في نص المسألة`);
  }
});

test('المخطط الطوري في الحل يحمل أرقام الحل نفسها، وأضلاعه مثلث قائم صحيح (الوتر² = مجموع مربعي الضلعين)', () => {
  const ph = allItems().filter((i) => i.afig && i.id.startsWith('w3-')); assert.strictEqual(ph.length, 26);
  for (const x of ph) {
    assert.strictEqual(x.afig.length, 1, x.id); const svg = figSvg(x.afig[0]), on = nums(figText(svg)), inA = nums(text(x.a));
    assert.ok(on.size >= 2, x.id + ': المخطط بلا قيم'); for (const n of on) assert.ok(inA.has(n), `${x.id}: على المخطط ${n} وليس في الحل`);
    const tri = /data-tri="([\d.]+) ([\d.]+) ([\d.]+)"/.exec(svg); assert.ok(tri, x.id + ': المخطط لا يذكر أضلاعه');
    const [a, b, c] = tri.slice(1).map(Number); assert.ok(Math.abs(a * a + b * b - c * c) < 1e-6 * c * c, `${x.id}: ${a}² + ${b}² ≠ ${c}²`);
    for (const n of [a, b, c]) if (n) assert.ok(on.has(String(n)), `${x.id}: الضلع ${n} غير مكتوب على المخطط`);
  }
});

test('رسوم المسائل المضافة (tools/figs-extra) مطابقة لما ترسمه الأداة الآن (لم تُعدَّل باليد)', () => {
  const { draw } = require('../wz_figs.js'), d = draw(), dir = path.join(PHYS, 'tools', 'figs-extra');
  assert.ok(Object.keys(d).length >= 30, 'عدد الرسوم قليل');
  for (const k in d) assert.strictEqual(fs.readFileSync(path.join(dir, k + '.svg'), 'utf8'), d[k], k + ': شغّل node physics/tools/wz_figs.js');
  for (const f of fs.readdirSync(dir)) if (/-xw/.test(f)) assert.ok(d[f.replace(/\.svg$/, '')], 'ملف رسم زائد: ' + f);
});

/* ------------------------------ الواجهة ------------------------------ */
const { J, only, hex, css, fontsReady, contrast, rest, overflow, arN, norm } = require('./helpers.js');
const BANK = (ch) => J(`content/bank/ch${ch}.json`).qs.filter((q) => q.src); // أسئلة الشرح التي وردت وزارياً
const sitsN = (x) => x.src.split('·').length;                                // عدد دورات الورود
const inYear = (x, y) => (x.src + '·' + (x.sim || '')).includes(y);
const num = (s) => +String(s).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d]/g, '');
const prog = (pg) => pg.evaluate(() => JSON.parse(localStorage.getItem('plat-prog:s1001') || '{}'));
// يجيب عن بطاقة الجولة الحالية (يظهر الجواب ثم يقيّم نفسه) ويعيد معرّفها ونوعها. s: 2 صح، 1 جزئياً، 0 لم أعرف
async function answer(pg, s = 2) {
  await pg.waitForSelector('.card.qc #show'); const c = pg.locator('.card.qc');
  const out = { id: await c.getAttribute('data-id'), pr: /\bwzp\b/.test(await c.getAttribute('class')) };
  await pg.click('#show'); await pg.waitForSelector('.self button'); await pg.click(`.self button[data-s="${s}"]`); return out;
}
// يجيب عن الجولة كلها حتى بطاقة النتيجة
async function round(pg, s = 2) { const out = []; for (;;) { await pg.waitForSelector('.card.qc #show, .card.res'); if (await pg.locator('.card.res').count()) return out; out.push(await answer(pg, typeof s === 'function' ? s(out.length) : s)); } }

uitest('صفحة «تدرّب»: بطاقة «تدريب الوزاريات» تقود إلى اختيار الفصول والنوع، ولم تعد الوزاريات قائمة سنوات لكل الكتاب', async (env) => {
  const pg = await env.page(); await pg.go('#/train'); await pg.waitForSelector('.tiles');
  const a = pg.locator('#view a[href="#/wz"]'); assert.strictEqual(await a.count(), 1); assert.match(await a.innerText(), /تدريب الوزاريات/);
  assert.strictEqual(await pg.locator('#view a[href^="#/practice/wz/"]').count(), 0, 'ما زالت قائمة السنوات لكل الكتاب');
  await a.click(); await pg.waitForSelector('#wgo'); assert.match(await pg.locator('main h1').innerText(), /تدريب الوزاريات/);
  assert.ok(await pg.locator('.nav a[data-k="train"].on').count(), 'قسم التدريب غير مميَّز في شريط الأقسام');
  assert.deepStrictEqual(pg.errors, []);
});

uitest('اختيار الفصول والنوع: مربع لكل فصل مع عدد وزارياته و«كل الفصول»، والنوع شامل أو شرح فقط أو مسائل فقط، والمجموع يتبع الاختيار', async (env) => {
  const pg = await env.page(); await pg.go('#/wz'); await pg.waitForSelector('#wgo');
  const th = (chs) => chs.reduce((n, ch) => n + BANK(ch).length, 0), pr = (chs) => chs.reduce((n, ch) => n + WZ(ch).items.length, 0);
  const checked = () => pg.locator('#wchs input[name=wc]:checked').evaluateAll((l) => l.map((x) => +x.value));
  const sum = async () => ({ th: (await pg.locator('#wnth').count()) ? num(await pg.locator('#wnth').innerText()) : 0, pr: (await pg.locator('#wnpr').count()) ? num(await pg.locator('#wnpr').innerText()) : 0 });
  assert.deepStrictEqual(await pg.locator('#wchs input[name=wc]').evaluateAll((l) => l.map((x) => +x.value)), [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  assert.deepStrictEqual(await checked(), [1], 'الفصل الذي درسه الطالب (من اختبار المستوى) يأتي مختاراً');
  const l4 = norm(await pg.locator('#wchs label', { has: pg.locator('input[value="4"]') }).innerText());
  assert.ok(l4.includes('الفصل الرابع') && l4.includes(arN(th([4])) + ' شرح') && l4.includes(arN(pr([4])) + ' مسائل'), 'سطر الفصل الرابع: ' + l4);
  assert.deepStrictEqual(await pg.locator('#wmode a').allInnerTexts(), ['شامل', 'شرح فقط', 'مسائل فقط']); assert.strictEqual(await pg.locator('#wmode a.on').innerText(), 'شامل');
  assert.deepStrictEqual(await sum(), { th: th([1]), pr: pr([1]) });
  await pg.locator('#wchs input[value="4"]').check(); assert.deepStrictEqual(await sum(), { th: th([1, 4]), pr: pr([1, 4]) });
  await pg.click('#wmode a[data-v="pr"]'); assert.deepStrictEqual(await sum(), { th: 0, pr: pr([1, 4]) });
  await pg.click('#wmode a[data-v="th"]'); assert.deepStrictEqual(await sum(), { th: th([1, 4]), pr: 0 });
  await pg.locator('#wall').check(); assert.deepStrictEqual(await checked(), [1, 2, 3, 4, 5, 6, 7, 8, 9]); assert.deepStrictEqual(await sum(), { th: th([1, 2, 3, 4, 5, 6, 7, 8, 9]), pr: 0 });
  await pg.locator('#wchs input[value="9"]').uncheck(); assert.strictEqual(await pg.locator('#wall').isChecked(), false, '«كل الفصول» بقيت مؤشَّرة بعد إزالة فصل');
  await pg.locator('#wall').check(); await pg.locator('#wall').uncheck(); assert.deepStrictEqual(await checked(), []);
  await pg.click('#wgo'); await pg.waitForSelector('#toast:not([hidden])'); assert.match(await pg.locator('#toast').innerText(), /اختر فصلاً/); assert.ok(await pg.locator('#wgo').count(), 'بدأ التدريب بلا فصل');
  assert.deepStrictEqual(pg.errors, []);
});

uitest('شرح فقط من فصل واحد: عشرة أسئلة كلها من وزاريات ذلك الفصل بشارة «وزاري» وسنواتها، وتبدأ بالأكثر وروداً', async (env) => {
  const pg = await env.page(); await pg.go('#/wz'); await pg.waitForSelector('#wgo');
  await pg.click('#wmode a[data-v="th"]'); await pg.click('#wgo'); await pg.waitForSelector('.card.qc #show');
  assert.match(await pg.locator('main h1').innerText(), /وزاريات الفصل الأول/);
  const bank = BANK(1), seen = [];
  for (let i = 0; i < 10; i++) {
    assert.ok(norm(await pg.locator('.prog').innerText()).includes('السؤال ' + arN(i + 1) + ' من ' + arN(10)));
    const id = await pg.locator('.card.qc').getAttribute('data-id'), q = bank.find((x) => x.id === id); assert.ok(q, 'ليس من وزاريات الفصل الأول: ' + id); assert.ok(!seen.includes(q), 'سؤال مكرر في الجولة'); seen.push(q);
    assert.strictEqual(await pg.locator('.card.qc .q .wz b').innerText(), 'وزاري'); assert.deepStrictEqual(await pg.locator('.card.qc .q .wz > span').allInnerTexts(), q.src.split('·').map((y) => y.trim()));
    await answer(pg);
  }
  await pg.waitForSelector('.card.res'); assert.strictEqual(norm(await pg.locator('.card.res .big').innerText()), arN(10) + ' / ' + arN(10));
  const tenth = bank.map(sitsN).sort((a, b) => b - a)[9]; assert.ok(seen.every((q) => sitsN(q) >= tenth), 'الجولة الأولى ليست من الأكثر وروداً: ' + seen.map(sitsN));
  assert.deepStrictEqual(pg.errors, []);
});

uitest('مسائل فقط: ثلاث مسائل وزارية بنصها وسنوات ورودها، والحل خطوة بخطوة لا يظهر إلا بعد الضغط، والتقييم يُحفظ ولا يدخل دفتر الأخطاء', async (env) => {
  const pg = await env.page(); await pg.go('#/wz/go/1/pr/all'); await pg.waitForSelector('.card.wzp');
  const items = WZ(1).items, got = [];
  for (let i = 0; i < 3; i++) {
    await pg.waitForSelector('.card.wzp #show'); const id = await pg.locator('.card.wzp').getAttribute('data-id'), it = items.find((x) => x.id === id); assert.ok(it, 'ليست من مسائل الفصل الأول الوزارية: ' + id); got.push(it);
    assert.strictEqual(norm(await pg.locator('.card.wzp .pq .tag').innerText()), 'مسألة');
    assert.ok(norm(await pg.locator('.card.wzp .pq').innerText()).replace(/\s/g, '').includes(text(it.q).replace(/\s/g, '').slice(0, 40)), 'نص المسألة غير ظاهر: ' + id);
    assert.deepStrictEqual(await pg.locator('.card.wzp .pq .wz:not(.sim) > span').allInnerTexts(), it.src.split('·'));
    assert.strictEqual(await pg.locator('.wsol').count(), 0, 'الحل ظاهر قبل الضغط');
    await pg.click('#show'); await pg.waitForSelector('.wsol');
    const box = /<span class="wf">([\s\S]*?)<\/span>/.exec(it.a); if (box) assert.ok(norm(await pg.locator('.wsol').innerText()).replace(/\s/g, '').includes(text(box[1]).replace(/\s/g, '')), 'الناتج غير ظاهر في الحل');
    await pg.click(`.self button[data-s="${[2, 1, 0][i]}"]`);
  }
  await pg.waitForSelector('.card.res'); const tops = items.map(sitsN).sort((a, b) => b - a)[2]; assert.ok(got.every((x) => sitsN(x) >= tops), 'المسائل الأولى ليست الأكثر وروداً');
  const p = await prog(pg); assert.deepStrictEqual(got.map((x) => p.wz[x.id]), [2, 1, 0]); assert.deepStrictEqual(Object.keys(p.wrong || {}), [], 'المسألة دخلت دفتر أخطاء أسئلة الشرح');
  assert.ok(Object.values(p.days || {}).reduce((a, b) => a + b, 0) >= 3, 'لم تُحسب المسائل في نشاط اليوم');
  // في صفحة الاختيار: ما أنجزه من اختياره
  await pg.go('#/wz'); await pg.waitForSelector('#wgo'); await pg.click('#wmode a[data-v="pr"]'); assert.strictEqual(num(await pg.locator('#wdone').innerText()), 3);
  assert.deepStrictEqual(pg.errors, []);
});

uitest('شامل: ستة أسئلة شرح ثم مسألتان من وزاريات الفصل', async (env) => {
  const pg = await env.page(); await pg.go('#/wz/go/1/mix/all'); const r = await round(pg);
  assert.deepStrictEqual(r.map((x) => (x.pr ? 'pr' : 'th')), ['th', 'th', 'th', 'th', 'th', 'th', 'pr', 'pr']);
  assert.ok(r.every((x) => (x.pr ? WZ(1).items : BANK(1)).some((y) => y.id === x.id)));
  assert.deepStrictEqual(pg.errors, []);
});

uitest('أكثر من فصل: الجولة تأخذ من كل فصل مختار بالتساوي', async (env) => {
  const pg = await env.page(); await pg.go('#/wz/go/1,4,9/th/all'); const r = await round(pg); assert.strictEqual(r.length, 10);
  const n = {}; r.forEach((x) => { const ch = +x.id.split('-')[0]; assert.ok(BANK(ch).some((q) => q.id === x.id), x.id); n[ch] = (n[ch] || 0) + 1; });
  assert.deepStrictEqual(Object.keys(n).map(Number).sort(), [1, 4, 9]); assert.ok(Math.max(...Object.values(n)) - Math.min(...Object.values(n)) <= 1, 'توزيع غير متساوٍ: ' + JSON.stringify(n));
  assert.match(await pg.locator('.card.res').innerText(), /الأول، الرابع، التاسع/);
  assert.deepStrictEqual(pg.errors, []);
});

uitest('السنة اختيارية: عند اختيارها لا يأتي إلا ما ورد فيها، في أي موضع من سنواته لا أولها فقط', async (env) => {
  const pg = await env.page(); await pg.go('#/wz'); await pg.waitForSelector('#wgo');
  const ALLCH = [1, 2, 3, 4, 5, 6, 7, 8, 9], th = ALLCH.flatMap(BANK).filter((q) => inYear(q, '2026')), pr = ALLCH.flatMap((ch) => WZ(ch).items).filter((x) => inYear(x, '2026'));
  assert.ok(th.some((q) => !q.src.startsWith('2026')) && pr.some((x) => !x.src.startsWith('2026')), 'لا مثال على سنة ليست الأولى');
  assert.strictEqual(await pg.locator('#wyear').inputValue(), '', '«كل السنوات» هو الافتراضي'); assert.ok((await pg.locator('#wyear option').allInnerTexts()).includes(arN(2026)));
  await pg.locator('#wall').check(); await pg.selectOption('#wyear', '2026');
  assert.strictEqual(num(await pg.locator('#wnth').innerText()), th.length); assert.strictEqual(num(await pg.locator('#wnpr').innerText()), pr.length);
  await pg.click('#wgo'); const r = await round(pg); assert.strictEqual(r.length, 8);
  r.forEach((x) => assert.ok((x.pr ? pr : th).some((y) => y.id === x.id), 'لم يرد في 2026: ' + x.id));
  assert.match(await pg.locator('.card.res').innerText(), new RegExp(arN(2026)));
  assert.deepStrictEqual(pg.errors, []);
});

uitest('الجديد أولاً ثم الأضعف: ما أجابه الطالب لا يعود حتى ينتهي من الجديد، وما لم يعرفه يعود قبل ما أتقنه', async (env) => {
  const pg = await env.page(); await pg.go('#/wz/go/4/pr/all'); const all = WZ(4).items.map((x) => x.id); assert.strictEqual(all.length, 7);
  const r1 = (await round(pg, 2)).map((x) => x.id); await pg.click('#again');
  const r2 = (await round(pg, 0)).map((x) => x.id); await pg.click('#again');
  assert.strictEqual(new Set(r1.concat(r2)).size, 6, 'الجولة الثانية أعادت مسألة من الأولى');
  const r3 = (await round(pg, 2)).map((x) => x.id), last = all.find((id) => !r1.includes(id) && !r2.includes(id));
  assert.strictEqual(r3[0], last, 'المسألة الجديدة الباقية لم تأتِ أولاً'); assert.ok(r3.slice(1).every((id) => r2.includes(id)), 'عاد ما أتقنه قبل ما لم يعرفه');
  assert.deepStrictEqual(pg.errors, []);
});

uitest('الاختيار يُحفظ: عند العودة إلى صفحة التدريب الوزاري يجد الطالب فصوله ونوعه وسنته كما تركها', async (env) => {
  const pg = await env.page(); await pg.go('#/wz'); await pg.waitForSelector('#wgo');
  await pg.locator('#wchs input[value="2"]').check(); await pg.click('#wmode a[data-v="pr"]'); await pg.selectOption('#wyear', '2024'); await pg.click('#wgo'); await pg.waitForSelector('.card.wzp');
  assert.strictEqual(await pg.evaluate(() => location.hash), '#/wz/go/1,2/pr/2024');
  await pg.click('#view a[href="#/wz"]'); await pg.waitForSelector('#wgo');
  assert.deepStrictEqual(await pg.locator('#wchs input[name=wc]:checked').evaluateAll((l) => l.map((x) => +x.value)), [1, 2]);
  assert.strictEqual(await pg.locator('#wmode a.on').getAttribute('data-v'), 'pr'); assert.strictEqual(await pg.locator('#wyear').inputValue(), '2024');
  assert.deepStrictEqual(pg.errors, []);
});

uitest('الرابط القديم لوزاريات سنة (‎#/practice/wz/2024) يفتح تدريب تلك السنة من كل الفصول، واختيار بلا أسئلة يقول ذلك', async (env) => {
  const pg = await env.page(); await pg.go('#/practice/wz/2024'); await pg.waitForSelector('.card.qc #show');
  assert.strictEqual(await pg.evaluate(() => location.hash), '#/wz/go/all/th/2024');
  const id = await pg.locator('.card.qc').getAttribute('data-id'); assert.ok(inYear(BANK(+id.split('-')[0]).find((q) => q.id === id), '2024'));
  await pg.go('#/wz/go/9/pr/2002'); await pg.waitForSelector('#view a[href="#/wz"]'); assert.match(await pg.locator('#view .card').innerText(), /لا أسئلة وزارية/); assert.strictEqual(await pg.locator('#show').count(), 0);
  assert.deepStrictEqual(pg.errors, []);
});

uitest('حل المسألة بهوية الملزمة على ورقة بيضاء في الوضعين: المعادلات من اليسار، الناتج في إطار بنفسجي، الملاحظة في مربع كريمي بحافة ذهبية', async (env) => {
  for (const dark of [false, true]) {
    const pg = await env.page({ dark }); const it = WZ(1).items.find((x) => x.id === 'w1-18-1'); // فيها كل عناصر الحل: معطيات وخطوات ومعادلات وناتج وملاحظة
    await only(pg, 'content/wz/ch1.json', (d) => ({ ...d, items: d.items.filter((x) => x.id === it.id) }));
    await pg.go('#/wz/go/1/pr/all'); await pg.waitForSelector('.card.wzp #show'); await fontsReady(pg);
    assert.strictEqual(await css(pg, '.card.wzp', 'borderRightColor'), hex('#5B21B6')); assert.strictEqual(await css(pg, '.card.wzp .pq .tag', 'backgroundColor'), hex('#5B21B6'));
    assert.match(await css(pg, '.card.wzp .pq', 'fontFamily'), /^"?Cairo/); assert.strictEqual(await css(pg, '.card.wzp .pq .wm', 'direction'), 'ltr');
    assert.ok((await contrast(pg, '.card.wzp .pq')) >= 4.5 && (await contrast(pg, '.card.wzp .pq .wm')) >= 4.5, 'نص المسألة ضعيف التباين');
    assert.strictEqual(norm(await pg.locator('.card.wzp .wzb').innerText()), 'مسألة 5 من الكتاب');
    await pg.click('#show'); await pg.waitForSelector('.wsol'); await rest(pg);
    assert.strictEqual(await css(pg, '.wsol', 'backgroundColor'), hex('#FFFFFF')); assert.strictEqual(await css(pg, '.wsol', 'color'), hex('#1E1533'));
    assert.strictEqual(await css(pg, '.wsol .wx', 'direction'), 'ltr'); assert.strictEqual(await css(pg, '.wsol .wx', 'textAlign'), 'left'); assert.strictEqual(await css(pg, '.wsol .wx', 'display'), 'block');
    assert.strictEqual(await css(pg, '.wsol .wf', 'borderTopColor'), hex('#5B21B6')); assert.strictEqual(await css(pg, '.wsol .wf', 'color'), hex('#2E1065'));
    assert.strictEqual(await css(pg, '.wsol .wn', 'backgroundColor'), hex('#FFFBEE')); assert.strictEqual(await css(pg, '.wsol .wn', 'borderRightColor'), hex('#F5A623'));
    assert.match(await css(pg, '.wsol .wb', 'fontFamily'), /^"?El Messiri/); assert.match(await css(pg, '.wsol .wr', 'fontFamily'), /^"?El Messiri/);
    for (const s of ['.wsol .wb', '.wsol .wr', '.wsol .wx', '.wsol .wf', '.wsol .wn', '.wsol .wt', '.wsol .wl']) assert.ok((await contrast(pg, s)) >= 4.5, 'تباين ضعيف في ' + s + (dark ? ' (ليلي)' : ''));
    assert.ok(norm(await pg.locator('.wsol').innerText()).includes('تكملة الحل: بعد إدخال العازل في C2'));
    const hw = pg.locator('#after a.hwx'); assert.strictEqual(await hw.getAttribute('href'), 'https://hasanaldahar-ux.github.io/sharh/w1/18/'); assert.strictEqual(await hw.getAttribute('target'), '_blank');
    assert.deepStrictEqual(pg.errors, []); await pg.context().close();
  }
});

uitest('مسائل الوزاريات كلها (نصاً وحلاً) لا تخرج عن عرض هاتف ٣٦٠ ولا عن بطاقتها', async (env) => {
  const pg = await env.page({ width: 360, height: 780 }); await pg.go('#/wz/go/1/pr/all'); await pg.waitForSelector('.card.wzp #show'); await pg.click('#show'); await pg.waitForSelector('.wsol'); await fontsReady(pg); await rest(pg);
  assert.strictEqual(await overflow(pg), null);
  // كل مسألة توضع في البطاقة المعروضة نفسها (بتنسيق الصفحة الحقيقي) ويُقاس خروجها
  const bad = [];
  for (let ch = 1; ch <= 9; ch++) {
    const r = await pg.evaluate((items) => { const out = [], card = document.querySelector('.card.wzp'), pq = card.querySelector('.pq'), sol = card.querySelector('.wsol'), tag = pq.querySelector('.tag').outerHTML, d = document.documentElement;
      for (const it of items) { pq.innerHTML = tag + it.q; sol.innerHTML = it.a; const c = card.getBoundingClientRect();
        let w = null; for (const el of card.querySelectorAll('.pq *, .wsol *')) { const b = el.getBoundingClientRect(), o = Math.max(c.left - b.left, b.right - c.right); if (b.width && o > 1 && (!w || o > w.o)) w = { o: Math.round(o), el: el.className, t: el.textContent.slice(0, 50) }; }
        if (d.scrollWidth > d.clientWidth + 1 || w) out.push(it.id + ' ' + JSON.stringify(w || { page: d.scrollWidth })); }
      return out; }, WZ(ch).items);
    bad.push(...r);
  }
  assert.deepStrictEqual(bad, []); assert.deepStrictEqual(pg.errors, []);
});

uitest('نص المسألة الوزارية بحجم نص مسائل المنصة الأخرى على الهاتف وعلى شاشة الحاسوب', async (env) => {
  for (const [width, height] of [[390, 844], [1366, 768]]) {
    const pg = await env.page({ width, height });
    await pg.go('#/prob/1/all'); await pg.waitForSelector('.prob .pq'); await fontsReady(pg); const ref = await css(pg, '.prob .pq', 'fontSize');
    await pg.go('#/wz/go/1/pr/all'); await pg.waitForSelector('.card.wzp .pq');
    assert.strictEqual(await css(pg, '.card.wzp .pq', 'fontSize'), ref, 'عند عرض ' + width);
    assert.deepStrictEqual(pg.errors, []); await pg.context().close();
  }
});

uitest('دورات الورود المشابه («ورد مشابهاً») تبدأ في سطر تحت دورات «وزاري» على الهاتف وعلى شاشة الحاسوب', async (env) => {
  const it = WZ(1).items.find((x) => x.sim);
  for (const [width, height] of [[390, 844], [1366, 768]]) {
    const pg = await env.page({ width, height });
    await only(pg, 'content/wz/ch1.json', (d) => ({ ...d, items: d.items.filter((x) => x.id === it.id) }));
    await pg.go('#/wz/go/1/pr/all'); await pg.waitForSelector('.card.wzp .pq .wz.sim'); await fontsReady(pg);
    const r = await pg.evaluate(() => { const box = (s) => { const l = [...document.querySelector(s).getClientRects()]; return { top: Math.min(...l.map((b) => b.top)), bottom: Math.max(...l.map((b) => b.bottom)) }; };
      return { wz: box('.card.wzp .pq .wz:not(.sim)'), sim: box('.card.wzp .pq .wz.sim') }; });
    assert.ok(r.sim.top >= r.wz.bottom - 2, `عند عرض ${width}: «ورد مشابهاً» في سطر دورات «وزاري» نفسه ${JSON.stringify(r)}`);
    assert.deepStrictEqual(pg.errors, []); await pg.context().close();
  }
});

uitest('المسألة التي يحيل نصها إلى شكل: رسم دائرتها يظهر تحت نصها قبل خانة الحل، ولا يخرج عن هاتف ٣٦٠', async (env) => {
  const pg = await env.page({ width: 360, height: 780 });
  await only(pg, 'content/wz/ch1.json', (d) => ({ ...d, items: d.items.filter((x) => x.id === 'w1-24-1') }));
  await pg.go('#/wz/go/1/pr/all'); await pg.waitForSelector('.card.wzp figure.qfig[data-fig="1-xw24-1"] svg'); await fontsReady(pg); await rest(pg);
  const r = await pg.evaluate(() => { const y = (s) => document.querySelector(s).getBoundingClientRect(); return { pq: y('.card.wzp .pq').bottom, top: y('.card.wzp figure.qfig').top, bottom: y('.card.wzp figure.qfig').bottom, mine: y('.card.wzp #mine').top, w: y('.card.wzp figure.qfig svg').width }; });
  assert.ok(r.top >= r.pq - 1 && r.bottom <= r.mine + 1, 'الرسم ليس بين نص المسألة وخانة الحل: ' + JSON.stringify(r)); assert.ok(r.w > 200, 'الرسم صغير: ' + r.w);
  assert.match(await pg.locator('.card.wzp figure.qfig svg').innerHTML(), /18μF/); assert.strictEqual(await overflow(pg), null); assert.deepStrictEqual(pg.errors, []);
});

uitest('المسألة التي تطلب المخطط: المخطط الطوري لا يظهر مع السؤال، ويظهر في آخر الحل بعد «أظهر الحل»', async (env) => {
  const pg = await env.page({ width: 360, height: 780 });
  await only(pg, 'content/wz/ch3.json', (d) => ({ ...d, items: d.items.filter((x) => x.id === 'w3-15-1') }));
  await pg.go('#/wz/go/3/pr/all'); await pg.waitForSelector('.card.wzp #show'); assert.strictEqual(await pg.locator('.card.wzp figure.qfig').count(), 0, 'المخطط ظاهر قبل الحل');
  await pg.click('#show'); await pg.waitForSelector('.wsol figure.qfig[data-fig="3-xw15-1"] svg'); await fontsReady(pg); await rest(pg);
  assert.strictEqual(norm(await pg.locator('.wsol figure.qfig figcaption').innerText()), 'المخطط الطوري للممانعة');
  assert.strictEqual(await pg.evaluate(() => document.querySelector('.wsol').lastElementChild.tagName), 'FIGURE', 'المخطط ليس في آخر الحل');
  assert.strictEqual(await overflow(pg), null); assert.deepStrictEqual(pg.errors, []);
});
