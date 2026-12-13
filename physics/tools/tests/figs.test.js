// فحص رسومات الأسئلة (التشغيل: node physics/tools/tests/run.js)
const fs = require('fs'), path = require('path'), assert = require('assert'), vm = require('vm');
const PHYS = path.resolve(__dirname, '..', '..'), FIGS = path.join(PHYS, 'content', 'figs');
const J = (p) => JSON.parse(fs.readFileSync(path.join(PHYS, p), 'utf8'));
const KEY = /^[1-9]-[\w~-]{1,16}$/, CITE = /الشكل(?:ين)?\s*\(/;
const bank = (ch) => J(`content/bank/ch${ch}.json`).qs, mcq = (ch) => J(`content/ch${ch}.json`).mcq;
const CHS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const allKeys = () => { const s = new Set(); for (const ch of CHS) { bank(ch).forEach((q) => [].concat(q.fig || [], q.afig || []).forEach((k) => s.add(k))); mcq(ch).forEach((q) => (q.fig || []).forEach((k) => s.add(k))); } return [...s]; };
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
