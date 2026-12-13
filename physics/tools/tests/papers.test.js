// فحوص «امتحان يصحّحه الأستاذ»: الطالب يحل على ورقة ثم يرسل صورها، والأستاذ يصحّحها من لوحته ويضع الدرجة.
// القسم الأول: الخلفية (server/api.php) على خادم PHP حقيقي بقاعدة بيانات جديدة لكل فحص. القسم الثاني: الواجهة.
const assert = require('assert'), fs = require('fs'), path = require('path');
const { phpServer } = require('./helpers.js');

// صورة JPEG صغيرة حقيقية (24×32) وصورة PNG، للرفع
const JPG = '/9j/4AAQSkZJRgABAQEAYABgAAD//gA7Q1JFQVRPUjogZ2QtanBlZyB2MS4wICh1c2luZyBJSkcgSlBFRyB2ODApLCBxdWFsaXR5ID0gNjAK/9sAQwANCQoLCggNCwoLDg4NDxMgFRMSEhMnHB4XIC4pMTAuKS0sMzpKPjM2RjcsLUBXQUZMTlJTUjI+WmFaUGBKUVJP/9sAQwEODg4TERMmFRUmTzUtNU9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09P/8AAEQgAIAAYAwEiAAIRAQMRAf/EAB8AAAEFAQEBAQEBAAAAAAAAAAABAgMEBQYHCAkKC//EALUQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+v/EAB8BAAMBAQEBAQEBAQEAAAAAAAABAgMEBQYHCAkKC//EALURAAIBAgQEAwQHBQQEAAECdwABAgMRBAUhMQYSQVEHYXETIjKBCBRCkaGxwQkjM1LwFWJy0QoWJDThJfEXGBkaJicoKSo1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoKDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uLj5OXm5+jp6vLz9PX29/j5+v/aAAwDAQACEQMRAD8A9AutQgtJRHLHdMxG7MVrLKPzVSM8dKg/tq0/546h/wCC+4/+Iqe6k1FJQLO1tZY8ctLctGc+mAjcdOc1B52t/wDQP0//AMDn/wDjVFgJ7XUILuUxxR3SsBuzLayxD82UDPPSirEZcxIZVVZCBuVW3AHuAcDI98CikA6iiikAUUUUAf/Z';
const PNG = 'iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAIAAACHPC9vAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAAP0lEQVRIiWP89esrAzUAE1VMGTWIKMACZ0lJuZOh/9mznRAG42j0088gcmINHlPIYDTWRg0aNWjUoFGDaG4QAGcPDv08T9sHAAAAAElFTkSuQmCC';
const PDF = Buffer.from('%PDF-1.4\n1 0 obj<</Type/Catalog>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF\n').toString('base64');
// ورقة امتحان كما يرسلها التطبيق: مراجع إلى أسئلة المنصة (لا نص HTML)، ودرجة كل سؤال
const EXAM = { type: 'daily', mode: 'mix', title: 'الامتحان اليومي · الفصل الثاني', min: 20, items: [
  { k: 'th', ch: 2, id: '2-1', pts: 10, txt: 'إذا تحرك جسيم مشحون بشحنة موجبة باتجاه عمودي على خطوط مجال كهربائي منتظم؟' },
  { k: 'wz', ch: 2, id: 'w2-10-1', pts: 20, txt: 'ملف عدد لفاته 50 لفة' },
  { k: 'pr', ch: 3, id: 'p3-1', pts: 20, txt: 'حلقة موصلة مساحتها', r: null, v: { A: 1, B: 0, th: 1 } }] };
const S = (name, fn) => test('تصحيح الأستاذ (الخادم): ' + name, async () => { const srv = await phpServer(); try { await fn(srv); } finally { await srv.stop(); } });
const refuse = async (p, status, re) => { let e = null; try { await p; } catch (x) { e = x; } assert.ok(e, 'كان يجب أن يُرفض الطلب'); assert.strictEqual(e.status, status, 'رمز الرفض: ' + e.message); if (re) assert.match(e.message, re); };
// طالب من مدارس الأمراء أرسل ورقة من صفحتين: يعيد رقمها
async function sentPaper(srv, tok, pages = 2) {
  const { id } = await srv.api('paper_new', { exam: EXAM }, tok);
  for (let i = 0; i < pages; i++) await srv.api('paper_page', { id, type: 'jpg', data: JPG }, tok);
  await srv.api('paper_done', { id, secs: 900 }, tok); return id;
}

S('الطالب يفتح ورقة ويرفع صورها ويرسلها، فتظهر للأستاذ في قائمة الانتظار باسم الطالب وصورها كما رُفعت', async (srv) => {
  const T = await srv.teacher(), U = await srv.umaraa(1001, 'عباس علي حسن', 'أ');
  assert.deepStrictEqual(await srv.api('paper_can', {}, U), { can: true, pages: 12 });
  const { id } = await srv.api('paper_new', { exam: EXAM }, U); assert.ok(Number.isInteger(id) && id > 0);
  const p1 = await srv.api('paper_page', { id, type: 'jpg', data: JPG }, U), p2 = await srv.api('paper_page', { id, type: 'jpg', data: JPG }, U);
  assert.deepStrictEqual([p1.n, p2.n], [1, 2]); assert.deepStrictEqual(p2.pages, [{ n: 1, t: 'jpg' }, { n: 2, t: 'jpg' }]);
  assert.strictEqual((await srv.api('paper_list', { status: 'sent' }, T)).items.length, 0, 'المسودة لا تظهر للأستاذ قبل الإرسال');
  assert.deepStrictEqual(await srv.api('paper_done', { id, secs: 900 }, U), { ok: true });
  const L = await srv.api('paper_list', { status: 'sent' }, T);
  assert.strictEqual(L.waiting, 1); assert.strictEqual(L.items.length, 1);
  const it = L.items[0]; assert.strictEqual(it.id, id); assert.strictEqual(it.name, 'عباس علي حسن'); assert.strictEqual(it.section, 'أ'); assert.strictEqual(it.school, 'ثانوية الأمراء للبنين');
  assert.strictEqual(it.title, EXAM.title); assert.strictEqual(it.max, 50); assert.strictEqual(it.pages, 2); assert.strictEqual(it.status, 'sent');
  const G = await srv.api('paper_get', { id }, T);
  assert.deepStrictEqual(G.exam.items, EXAM.items); assert.strictEqual(G.exam.type, 'daily'); assert.strictEqual(G.exam.mode, 'mix'); assert.strictEqual(G.secs, 900);
  assert.deepStrictEqual(G.pages, [{ n: 1, t: 'jpg' }, { n: 2, t: 'jpg' }]); assert.strictEqual(G.student.name, 'عباس علي حسن');
  const f = await srv.raw('paper_file', { id, n: 2 }, T);
  assert.strictEqual(f.status, 200); assert.match(f.type, /^image\/jpeg/); assert.ok(f.buf.equals(Buffer.from(JPG, 'base64')), 'الصورة التي يراها الأستاذ هي التي رُفعت');
  // صور الأوراق في مجلد البيانات (خارج الموقع)، لا في مجلد المستودع
  assert.ok(fs.existsSync(path.join(srv.dir, 'papers', String(id), '2.jpg')));
});

S('لا يقرأ الورقة ولا يغيّرها إلا صاحبها والأستاذ', async (srv) => {
  const T = await srv.teacher(), U = await srv.umaraa(1001), V = await srv.umaraa(1002, 'حسين كريم جاسم', 'ب');
  const id = await sentPaper(srv, U);
  for (const [a, body] of [['paper_get', { id }], ['paper_file', { id, n: 1 }], ['paper_page', { id, type: 'jpg', data: JPG }], ['paper_page_del', { id, n: 1 }], ['paper_done', { id }]])
    await refuse(srv.api(a, body, V), 404);
  for (const a of ['paper_can', 'paper_new', 'paper_mine', 'paper_get', 'paper_file', 'paper_list', 'paper_mark']) await refuse(srv.api(a, { id, exam: EXAM }), 401);
  for (const [a, body] of [['paper_list', {}], ['paper_mark', { id, marks: [10, 20, 20] }], ['paper_back', { id, note: 'x' }], ['papers_put', { from: 'all' }]]) await refuse(srv.api(a, body, U), 403);
  assert.strictEqual((await srv.api('paper_mine', {}, V)).length, 0, 'لا يرى الطالب أوراق غيره');
  assert.strictEqual((await srv.api('paper_mine', {}, U)).length, 1);
  assert.strictEqual((await srv.raw('paper_file', { id, n: 1 }, U)).status, 200, 'صاحب الورقة يرى صورها');
  assert.strictEqual((await srv.api('paper_get', { id }, T)).id, id);
});

S('الملف صورة JPEG حقيقية أو PDF فقط، بحجم وعدد محدودين', async (srv) => {
  await srv.teacher(); const U = await srv.umaraa(); const { id } = await srv.api('paper_new', { exam: EXAM }, U);
  await refuse(srv.api('paper_page', { id, type: 'jpg', data: PNG }, U), 400, /صورة/);
  await refuse(srv.api('paper_page', { id, type: 'jpg', data: Buffer.from('<html><script>alert(1)</script>').toString('base64') }, U), 400);
  await refuse(srv.api('paper_page', { id, type: 'jpg', data: Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.from('<script>alert(1)</script>')]).toString('base64') }, U), 400);
  await refuse(srv.api('paper_page', { id, type: 'exe', data: JPG }, U), 400);
  await refuse(srv.api('paper_page', { id, type: 'pdf', data: JPG }, U), 400, /PDF/);
  await refuse(srv.api('paper_page', { id, type: 'jpg', data: 'ليس base64 !!' }, U), 400);
  // صورة JPEG أكبر من الحد (١٫٥ ميغا): رأس صحيح وبعده حشو
  const big = Buffer.concat([Buffer.from(JPG, 'base64'), Buffer.alloc(1_600_000, 0x20)]).toString('base64');
  await refuse(srv.api('paper_page', { id, type: 'jpg', data: big }, U), 400, /كبير/);
  const pdf = await srv.api('paper_page', { id, type: 'pdf', data: PDF }, U); assert.deepStrictEqual(pdf.pages, [{ n: 1, t: 'pdf' }]);
  const f = await srv.raw('paper_file', { id, n: 1 }, U); assert.match(f.type, /^application\/pdf/); assert.ok(f.buf.equals(Buffer.from(PDF, 'base64')));
  for (let i = 0; i < 11; i++) await srv.api('paper_page', { id, type: 'jpg', data: JPG }, U);
  await refuse(srv.api('paper_page', { id, type: 'jpg', data: JPG }, U), 400, /١٢/);
  assert.ok(fs.readdirSync(path.join(srv.dir, 'papers', String(id))).every((f) => /^\d+\.(jpg|pdf)$/.test(f)), 'أسماء الملفات أرقام فقط');
});

S('ملف PDF كبير يُرفع أجزاءً متتالية ويُجمع كما هو', async (srv) => {
  await srv.teacher(); const U = await srv.umaraa(); const { id } = await srv.api('paper_new', { exam: EXAM }, U);
  const whole = Buffer.concat([Buffer.from('%PDF-1.4\n'), Buffer.alloc(2_500_000, 0x41), Buffer.from('\n%%EOF\n')]), cut = 1_400_000;
  const a = await srv.api('paper_page', { id, type: 'pdf', data: whole.subarray(0, cut).toString('base64') }, U); assert.strictEqual(a.size, cut);
  await refuse(srv.api('paper_page', { id, type: 'pdf', n: a.n, at: 5, data: whole.subarray(cut).toString('base64') }, U), 400, /ترتيب/);
  const b = await srv.api('paper_page', { id, type: 'pdf', n: a.n, at: cut, data: whole.subarray(cut).toString('base64') }, U); assert.strictEqual(b.size, whole.length);
  assert.deepStrictEqual(b.pages, [{ n: 1, t: 'pdf' }]);
  assert.ok((await srv.raw('paper_file', { id, n: 1 }, U)).buf.equals(whole));
});

S('الورقة تُخزَّن مراجعَ إلى أسئلة المنصة فقط: ما زاد يُحذف وما خالف الشكل يُرفض', async (srv) => {
  const T = await srv.teacher(), U = await srv.umaraa();
  const dirty = { type: 'daily', mode: 'th', title: 'x'.repeat(300), min: 20, html: '<script>1</script>', items: [{ k: 'th', ch: 2, id: '2-1', pts: 10, txt: '<img src=x onerror=alert(1)>', a: '<b>جواب مدسوس</b>', q: { o: '<script>' } }] };
  const { id } = await srv.api('paper_new', { exam: dirty }, U); await srv.api('paper_page', { id, type: 'jpg', data: JPG }, U); await srv.api('paper_done', { id }, U);
  const G = await srv.api('paper_get', { id }, T);
  assert.deepStrictEqual(Object.keys(G.exam).sort(), ['items', 'min', 'mode', 'title', 'type']);
  assert.deepStrictEqual(G.exam.items, [{ k: 'th', ch: 2, id: '2-1', pts: 10, txt: '<img src=x onerror=alert(1)>' }], 'يبقى النص نصاً (يُعرض مهرَّباً) ولا يُخزَّن حقل آخر');
  assert.ok(G.title.length <= 120);
  const bad = (items, over = {}) => refuse(srv.api('paper_new', { exam: Object.assign({ type: 'daily', mode: 'mix', title: 'ورقة', min: 20, items }, over) }, U), 400);
  await bad([]); await bad([{ k: 'xx', ch: 2, id: '2-1', pts: 10, txt: '' }]); await bad([{ k: 'th', ch: 12, id: '2-1', pts: 10, txt: '' }]);
  await bad([{ k: 'th', ch: 2, id: '2-1"><script>', pts: 10, txt: '' }]); await bad([{ k: 'th', ch: 2, id: '2-1', pts: 500, txt: '' }]);
  await bad([{ k: 'pr', ch: 2, id: 'p2-1', pts: 20, txt: '', r: null, v: { A: '<b>' } }]); await bad([{ k: 'pr', ch: 2, id: 'p2-1', pts: 20, txt: '', r: 'x', v: {} }]);
  await bad(EXAM.items, { type: 'hack' }); await bad(EXAM.items, { mode: 'all' });
  await bad(Array.from({ length: 41 }, () => EXAM.items[0]));
});

S('الأستاذ يضع درجة كل سؤال: تُحسب الدرجة الكلية وتصل الطالب مع الملاحظة، وتُسجَّل محاولة لكل فصل', async (srv) => {
  const T = await srv.teacher(), U = await srv.umaraa(); const id = await sentPaper(srv, U);
  await refuse(srv.api('paper_mark', { id, marks: [10, 20] }, T), 400, /درجة/);          // عدد الدرجات لا يطابق الأسئلة
  await refuse(srv.api('paper_mark', { id, marks: [11, 20, 20] }, T), 400, /درجة/);      // أكبر من درجة السؤال
  await refuse(srv.api('paper_mark', { id, marks: [-1, 20, 20] }, T), 400);
  await refuse(srv.api('paper_mark', { id, marks: ['<b>', 20, 20] }, T), 400);
  assert.deepStrictEqual(await srv.api('paper_mark', { id, marks: [7.5, 20, 12], note: 'أحسنت، راجع قانون لنز' }, T), { ok: true, mark: 39.5, max: 50 });
  const mine = await srv.api('paper_mine', {}, U);
  assert.strictEqual(mine.length, 1); assert.strictEqual(mine[0].status, 'marked'); assert.strictEqual(mine[0].mark, 39.5); assert.strictEqual(mine[0].max, 50);
  assert.strictEqual(mine[0].note, 'أحسنت، راجع قانون لنز'); assert.strictEqual(mine[0].seen, false);
  const G = await srv.api('paper_get', { id }, U); assert.deepStrictEqual(G.marks, [7.5, 20, 12]); assert.ok(G.marked_at);
  assert.strictEqual((await srv.api('paper_mine', {}, U))[0].seen, true, 'فتح الطالب ورقته المصحَّحة فلا يتكرر التنبيه');
  const L = await srv.api('paper_list', { status: 'sent' }, T); assert.strictEqual(L.waiting, 0);
  assert.strictEqual((await srv.api('paper_list', { status: 'marked' }, T)).items[0].mark, 39.5);
  // محاولة لكل فصل (الفصل الثاني: 27.5 من 30 تُقرَّب، والثالث: 12 من 20) تدخل معدل الطالب في لوحة الأستاذ
  const at = () => srv.sql('SELECT chapter, kind, score, total FROM attempts ORDER BY chapter');
  assert.deepStrictEqual(at(), [{ chapter: 2, kind: 'exam', score: 28, total: 30 }, { chapter: 3, kind: 'exam', score: 12, total: 20 }]);
  // تعديل الدرجة يبدّل المحاولتين ولا يضاعفهما، ويعيد تنبيه الطالب
  await srv.api('paper_mark', { id, marks: [10, 20, 20], note: '' }, T);
  assert.deepStrictEqual(at(), [{ chapter: 2, kind: 'exam', score: 30, total: 30 }, { chapter: 3, kind: 'exam', score: 20, total: 20 }]);
  const again = (await srv.api('paper_mine', {}, U))[0]; assert.strictEqual(again.mark, 50); assert.strictEqual(again.seen, false);
});

S('الأستاذ يعيد الورقة لإعادة التصوير: يبدّل الطالب صورها ويرسلها ثانية، وبعد الإرسال لا تتغير الصور', async (srv) => {
  const T = await srv.teacher(), U = await srv.umaraa(); const id = await sentPaper(srv, U);
  await refuse(srv.api('paper_page', { id, type: 'jpg', data: JPG }, U), 400, /أُرسلت/);
  await refuse(srv.api('paper_page_del', { id, n: 1 }, U), 400);
  await refuse(srv.api('paper_back', { id, note: '' }, T), 400, /السبب/);
  assert.deepStrictEqual(await srv.api('paper_back', { id, note: 'الصورة الثانية غير واضحة' }, T), { ok: true });
  const m = (await srv.api('paper_mine', {}, U))[0]; assert.strictEqual(m.status, 'back'); assert.strictEqual(m.note, 'الصورة الثانية غير واضحة'); assert.strictEqual(m.seen, false);
  assert.strictEqual((await srv.api('paper_list', { status: 'sent' }, T)).waiting, 0);
  const d = await srv.api('paper_page_del', { id, n: 2 }, U); assert.deepStrictEqual(d.pages, [{ n: 1, t: 'jpg' }]);
  assert.ok(!fs.existsSync(path.join(srv.dir, 'papers', String(id), '2.jpg')), 'الصورة المحذوفة تُحذف من الخادم');
  const p = await srv.api('paper_page', { id, type: 'jpg', data: JPG }, U); assert.strictEqual(p.n, 3, 'رقم الملف لا يُعاد استعماله');
  await srv.api('paper_done', { id }, U);
  const L = await srv.api('paper_list', { status: 'sent' }, T); assert.strictEqual(L.waiting, 1); assert.strictEqual(L.items[0].pages, 2);
  // ورقة بلا صور لا تُرسل، والورقة المصحَّحة لا تُعاد
  const { id: id2 } = await srv.api('paper_new', { exam: EXAM }, U); await refuse(srv.api('paper_done', { id: id2 }, U), 400, /صورة/);
  await srv.api('paper_mark', { id, marks: [10, 20, 20] }, T); await refuse(srv.api('paper_back', { id, note: 'x' }, T), 400);
});

S('من يرسل ورقته؟ الأصل طلاب مدارس الأمراء فقط، والأستاذ يغيّره من لوحته', async (srv) => {
  const T = await srv.teacher(), U = await srv.umaraa(), P = await srv.student();
  assert.strictEqual((await srv.api('settings', {})).papers, 'school');
  assert.strictEqual((await srv.api('paper_can', {}, U)).can, true);
  assert.strictEqual((await srv.api('paper_can', {}, P)).can, false); await refuse(srv.api('paper_new', { exam: EXAM }, P), 403);
  assert.strictEqual((await srv.api('paper_can', {}, T)).can, false, 'الأستاذ لا يرسل أوراقاً');
  await refuse(srv.api('papers_put', { from: 'everyone' }, T), 400);
  assert.deepStrictEqual(await srv.api('papers_put', { from: 'all' }, T), { papers: 'all' });
  assert.strictEqual((await srv.api('paper_can', {}, P)).can, true); assert.ok((await srv.api('paper_new', { exam: EXAM }, P)).id);
  await srv.api('papers_put', { from: 'off' }, T);
  assert.strictEqual((await srv.api('paper_can', {}, U)).can, false); await refuse(srv.api('paper_new', { exam: EXAM }, U), 403);
  assert.strictEqual((await srv.api('settings', {})).free_all, true, 'تغيير إعداد الأوراق لا يمسّ الفترة المجانية');
});

S('حدود تحمي الأستاذ والخادم: ست أوراق في اليوم للطالب، وخمس أوراق مفتوحة على الأكثر', async (srv) => {
  const T = await srv.teacher(), U = await srv.umaraa();
  const ids = []; for (let i = 0; i < 5; i++) ids.push(await sentPaper(srv, U, 1));
  await refuse(srv.api('paper_new', { exam: EXAM }, U), 429, /خمس/);                      // خمس أوراق تنتظر التصحيح
  await srv.api('paper_mark', { id: ids[0], marks: [10, 20, 20] }, T);
  ids.push(await sentPaper(srv, U, 1));                                                   // السادسة اليوم
  await srv.api('paper_mark', { id: ids[1], marks: [10, 20, 20] }, T);
  await refuse(srv.api('paper_new', { exam: EXAM }, U), 429, /اليوم/);
  const V = await srv.umaraa(1002, 'حسين كريم جاسم', 'ب'); assert.ok(await sentPaper(srv, V, 1), 'الحد لكل طالب وحده');
});

S('صور الورقة المصحَّحة تُحذف بعد ستين يوماً وتبقى الدرجة، والمسودة المتروكة تُحذف بعد ثلاثة أيام', async (srv) => {
  const T = await srv.teacher(), U = await srv.umaraa(); const id = await sentPaper(srv, U);
  await srv.api('paper_mark', { id, marks: [10, 20, 10], note: 'جيد' }, T);
  const { id: draft } = await srv.api('paper_new', { exam: EXAM }, U); await srv.api('paper_page', { id: draft, type: 'jpg', data: JPG }, U);
  const dir = (n) => path.join(srv.dir, 'papers', String(n));
  await srv.api('paper_list', {}, T); assert.ok(fs.existsSync(path.join(dir(id), '1.jpg')) && fs.existsSync(path.join(dir(draft), '1.jpg')), 'لا يُحذف شيء قبل المدة');
  srv.sql(`UPDATE papers SET marked_at = datetime('now','-61 days') WHERE id = ${id}`); srv.sql(`UPDATE papers SET created_at = datetime('now','-4 days') WHERE id = ${draft}`);
  await srv.api('paper_list', {}, T);
  assert.ok(!fs.existsSync(dir(id)), 'حُذفت صور الورقة المصحَّحة القديمة'); assert.ok(!fs.existsSync(dir(draft)), 'حُذفت المسودة المتروكة');
  const mine = await srv.api('paper_mine', {}, U); assert.strictEqual(mine.length, 1);
  assert.strictEqual(mine[0].mark, 40); assert.strictEqual(mine[0].note, 'جيد'); assert.strictEqual(mine[0].pages, 0);
  await refuse(srv.api('paper_file', { id, n: 1 }, U), 404);
});

S('الأستاذ يحذف ورقة فتُحذف صورها، والطالب يحذف مسودته فقط', async (srv) => {
  const T = await srv.teacher(), U = await srv.umaraa(); const id = await sentPaper(srv, U);
  await refuse(srv.api('paper_del', { id }, U), 400);                                     // أُرسلت: صارت عند الأستاذ
  const { id: d } = await srv.api('paper_new', { exam: EXAM }, U); await srv.api('paper_page', { id: d, type: 'jpg', data: JPG }, U);
  assert.deepStrictEqual(await srv.api('paper_del', { id: d }, U), { ok: true }); assert.ok(!fs.existsSync(path.join(srv.dir, 'papers', String(d))));
  assert.deepStrictEqual(await srv.api('paper_del', { id }, T), { ok: true }); assert.ok(!fs.existsSync(path.join(srv.dir, 'papers', String(id))));
  assert.strictEqual((await srv.api('paper_mine', {}, U)).length, 0);
});

/* ============================== الواجهة (الوضع التجريبي: الأوراق في ذاكرة المتصفح) ============================== */
const { overflow, rest, arN, norm, J } = require('./helpers.js');
const U = (name, fn) => uitest('تصحيح الأستاذ: ' + name, fn);
const store = (pg) => pg.evaluate(() => JSON.parse(localStorage.getItem('plat-demo-papers') || 'null'));
const local = (pg) => pg.evaluate(() => JSON.parse(localStorage.getItem('plat-paper:s1001') || 'null'));
// صورة ورقة كبيرة كما تلتقطها كاميرا الهاتف (3000×4000)، وفيها مقطع EXIF يحمل موقعاً (لا يجوز أن يصل إلى الخادم)
let PHOTO = null;
async function photo(pg) {
  if (!PHOTO) { const b64 = await pg.evaluate(() => { const c = document.createElement('canvas'); c.width = 3000; c.height = 4000; const x = c.getContext('2d'); x.fillStyle = '#fbfaf5'; x.fillRect(0, 0, 3000, 4000);
      x.fillStyle = '#1b1b3a'; x.font = '90px sans-serif'; for (let i = 0; i < 36; i++) x.fillText('س' + (i + 1) + ' : F = q v B = ' + (i * 37 % 91) + ' N', 200, 220 + i * 104);
      for (let i = 0; i < 40000; i++) { x.fillStyle = 'rgba(0,0,0,' + (Math.random() * 0.08).toFixed(3) + ')'; x.fillRect(Math.random() * 3000, Math.random() * 4000, 6, 6); } return c.toDataURL('image/jpeg', 0.92).split(',')[1]; });
    const jpg = Buffer.from(b64, 'base64'), tag = Buffer.from('Exif\0\0GPS-SECRET 30.5081N 47.7835E'), seg = Buffer.alloc(4); seg.writeUInt16BE(0xffe1, 0); seg.writeUInt16BE(tag.length + 2, 2);
    PHOTO = Buffer.concat([jpg.subarray(0, 2), seg, tag, jpg.subarray(2)]); }
  return PHOTO;
}
const files = async (pg, n = 1) => { const b = await photo(pg); return Array.from({ length: n }, (_, i) => ({ name: 'IMG_' + (i + 1) + '.jpg', mimeType: 'image/jpeg', buffer: b })); };
// يبدأ امتحاناً يومياً يصحّحه الأستاذ من الفصل الأول (كل مواضيعه) ويصل إلى ورقة الأسئلة
async function startPaper(pg, mode = 'mix') {
  await pg.go('#/exam/daily'); await pg.selectOption('#ech', '1'); await pg.waitForSelector('#etp input');
  await pg.evaluate(() => document.querySelectorAll('#etp input').forEach((x) => { x.checked = true; }));
  await pg.click(`#emode a[data-v="${mode}"]`); await pg.click('#ewho a[data-v="tch"]'); await pg.click('#ego'); await pg.waitForSelector('#pdone');
}
// ورقة أُرسلت من صفحتين: يعيد رقمها
async function sendPaper(pg, n = 2) {
  await startPaper(pg); await pg.click('#pdone'); await pg.waitForSelector('#pfile', { state: 'attached' });
  await pg.setInputFiles('#pfile', await files(pg, n)); await pg.waitForFunction((k) => document.querySelectorAll('#pth .pt img[src]').length === k, n);
  await pg.click('#psend'); await pg.waitForSelector('.psent'); return (await store(pg)).list.slice(-1)[0].id;
}

U('صفحة إعداد الامتحان تسأل «من يصحّح؟» والأصل أن المنصة تصحّح؛ ومع «الأستاذ» يتغير الشرح', async (env) => {
  const pg = await env.page(); await pg.go('#/exam/daily'); await pg.waitForSelector('#ewho');
  assert.deepStrictEqual(await pg.$$eval('#ewho a', (l) => l.map((a) => [a.dataset.v, a.textContent.trim(), a.classList.contains('on')])), [['sys', 'المنصة فوراً', true], ['tch', 'الأستاذ يصحّح ورقتي', false]]);
  const before = norm(await pg.textContent('#ehint')); assert.ok(!/ورقة/.test(before), before);
  await pg.click('#ewho a[data-v="tch"]');
  assert.match(norm(await pg.textContent('#ehint')), /تحلّ على ورقة ثم تصوّرها وترسلها/);
  assert.strictEqual(await overflow(pg), null);
  // الامتحان الشهري ونصف السنة يسألان السؤال نفسه
  for (const t of ['monthly', 'mid']) { await pg.go('#/exam/' + t); await pg.waitForSelector('#ewho a[data-v="tch"]'); }
});

U('من لا يُسمح له بإرسال الأوراق لا يرى السؤال، ونسخة الصف لا تعرضه', async (env) => {
  const pg = await env.page({ store: { 'plat-demo-papers': JSON.stringify({ seq: 0, from: 'off', list: [] }) } });
  await pg.go('#/exam/daily'); await pg.waitForSelector('#ego'); assert.strictEqual(await pg.$('#ewho'), null);
  await pg.click('#emode a[data-v="th"]'); assert.ok(!/ورقة/.test(await pg.textContent('#ehint')));
});

U('ورقة الأستاذ تعرض الأسئلة مرقّمة بدرجاتها بلا حقول جواب، مع تعليمات الحل على الورق والوقت', async (env) => {
  const pg = await env.page(); await startPaper(pg);
  assert.strictEqual(await pg.evaluate(() => location.hash), '#/paper');
  const st = await local(pg); assert.strictEqual(st.items.length, 5, 'اليومي الشامل: ثلاثة شرح ومسألتان');
  assert.deepStrictEqual(st.items.map((x) => x.k === 'th' ? 'th' : 'pr'), ['th', 'th', 'th', 'pr', 'pr']); assert.deepStrictEqual(st.items.map((x) => x.pts), [10, 10, 10, 20, 20]);
  assert.strictEqual(await pg.$$eval('.exq', (l) => l.length), 5);
  assert.strictEqual(await pg.$$eval('.exq textarea, .exq input', (l) => l.length), 0, 'لا حقول جواب: الحل على الورق');
  assert.deepStrictEqual(await pg.$$eval('.exq .qn', (l) => l.map((x) => x.textContent)), ['س١', 'س٢', 'س٣', 'س٤', 'س٥']);
  assert.match(norm(await pg.textContent('.pnote')), /اكتب اسمك .* ورقم كل سؤال/);
  assert.match(await pg.textContent('#clk'), /^(١٩:\d\d|٢٠:٠٠)$/.test('x') ? /./ : /^[٠-٩]{2}:[٠-٩]{2}$/);
  assert.match(norm(await pg.textContent('#view')), /الدرجة من ٧٠/);
  // لا يظهر جواب نموذجي ولا حل قبل الإرسال
  assert.strictEqual(await pg.$$eval('#view .ans, #view .wsol, #view .ps', (l) => l.length), 0);
  assert.strictEqual(await overflow(pg), null); assert.deepStrictEqual(pg.errors, []);
});

U('إعادة تحميل الصفحة في أثناء الحل لا تضيّع الأسئلة ولا تعيد الوقت من أوله، وانتهاء الوقت ينقل إلى التصوير', async (env) => {
  const pg = await env.page(); await startPaper(pg); const a = await local(pg), txt = await pg.$$eval('.exq', (l) => l.map((x) => x.textContent));
  await pg.evaluate(() => { const k = 'plat-paper:s1001', s = JSON.parse(localStorage.getItem(k)); s.t0 -= 5 * 60e3; localStorage.setItem(k, JSON.stringify(s)); });
  await pg.reload(); await pg.waitForSelector('#pdone');
  assert.deepStrictEqual((await local(pg)).items, a.items); assert.deepStrictEqual(await pg.$$eval('.exq', (l) => l.map((x) => x.textContent)), txt);
  assert.match(await pg.textContent('#clk'), /^١[٤٥]:[٠-٩]{2}$/, 'بقي نحو ربع ساعة من العشرين دقيقة');
  // مضى الوقت كله والصفحة مغلقة: تفتح على خطوة التصوير، ومدة الحل هي الوقت كاملاً
  await pg.evaluate(() => { const k = 'plat-paper:s1001', s = JSON.parse(localStorage.getItem(k)); s.t0 -= 60 * 60e3; localStorage.setItem(k, JSON.stringify(s)); });
  await pg.reload(); await pg.waitForSelector('#pfile', { state: 'attached' });
  const s = await local(pg); assert.strictEqual(Math.round((s.end - s.t0) / 1000), 20 * 60);
  assert.strictEqual(await pg.$('#pdone'), null);
});

U('الطالب يصوّر ورقته: كل صورة تُصغَّر وتُرفع فوراً بلا بيانات الموقع وتظهر مرقّمة، ويحذف صورة، ثم يرسل', async (env) => {
  const pg = await env.page(); await startPaper(pg); await pg.click('#pdone'); await pg.waitForSelector('#pfile', { state: 'attached' });
  assert.strictEqual(await pg.isDisabled('#psend'), true, 'لا إرسال بلا صور');
  assert.match(norm(await pg.textContent('#view')), /تصل ورقتك إلى الأستاذ وحده/);
  assert.strictEqual(await pg.getAttribute('#pcam', 'capture'), 'environment'); assert.match(await pg.getAttribute('#pfile', 'accept'), /image\/\*.*application\/pdf/);
  await pg.setInputFiles('#pfile', await files(pg, 3)); await pg.waitForFunction(() => document.querySelectorAll('#pth .pt img[src]').length === 3);
  assert.deepStrictEqual(await pg.$$eval('#pth .pt figcaption', (l) => l.map((x) => x.textContent)), ['١', '٢', '٣']);
  let P = (await store(pg)).list[0]; assert.strictEqual(P.status, 'draft'); assert.strictEqual(P.pages.length, 3);
  const up = Buffer.from(P.pages[0].data, 'base64'), src = await photo(pg);
  assert.ok(up[0] === 0xff && up[1] === 0xd8, 'JPEG'); assert.ok(up.length < 1_200_000 && up.length < src.length / 2, 'صُغّرت: ' + up.length + ' من ' + src.length);
  assert.ok(!up.includes('GPS-SECRET') && !up.includes('Exif'), 'لا بيانات موقع في الصورة المرفوعة');
  const dim = await pg.$eval('#pth .pt img', (im) => new Promise((ok) => { const i = new Image(); i.onload = () => ok([i.naturalWidth, i.naturalHeight]); i.src = im.src; }));
  assert.deepStrictEqual(dim, [1500, 2000], 'الضلع الأطول ٢٠٠٠ بكسل ونسبة الصورة كما هي');
  await pg.click('#pth .pt:nth-child(2) .pdel'); await pg.waitForFunction(() => document.querySelectorAll('#pth .pt').length === 2);
  P = (await store(pg)).list[0]; assert.deepStrictEqual(P.pages.map((x) => x.n), [1, 3]);
  assert.deepStrictEqual(await pg.$$eval('#pth .pt figcaption', (l) => l.map((x) => x.textContent)), ['١', '٢'], 'الترقيم يتبع ترتيب الصفحات');
  assert.strictEqual(await overflow(pg), null);
  await pg.click('#psend'); await pg.waitForSelector('.psent');
  P = (await store(pg)).list[0]; assert.strictEqual(P.status, 'sent'); assert.ok(P.secs >= 0 && P.secs < 60); assert.strictEqual(P.exam.items.length, 5);
  assert.ok(P.exam.items.every((x) => Object.keys(x).every((k) => ['k', 'ch', 'id', 'pts', 'txt', 'r', 'v'].includes(k))), 'الورقة مراجع فقط');
  assert.strictEqual(await local(pg), null, 'انتهى الامتحان في هذا الجهاز');
  assert.match(norm(await pg.textContent('.psent')), /وصلت ورقتك إلى الأستاذ/); assert.deepStrictEqual(pg.errors, []);
});

U('إعادة تحميل الصفحة في خطوة التصوير تُبقي الصور التي رُفعت', async (env) => {
  const pg = await env.page(); await startPaper(pg); await pg.click('#pdone'); await pg.waitForSelector('#pfile', { state: 'attached' });
  await pg.setInputFiles('#pfile', await files(pg, 2)); await pg.waitForFunction(() => document.querySelectorAll('#pth .pt img[src]').length === 2);
  await pg.reload(); await pg.waitForFunction(() => document.querySelectorAll('#pth .pt img[src]').length === 2);
  assert.strictEqual((await store(pg)).list.length, 1, 'لا تُفتح ورقة ثانية على الخادم'); assert.strictEqual(await pg.isDisabled('#psend'), false);
});

/* ---------- الأستاذ يصحّح ---------- */
// يرسل الطالب ورقة من صفحتين في صفحة، ثم تُفتح صفحة الأستاذ بالمخزن نفسه
async function teacherWith(env, mut) {
  const s = await env.page(); await sendPaper(s, 2); const st = await store(s); if (mut) mut(st);
  const t = await env.page({ user: 'teacher', store: { 'plat-demo-papers': JSON.stringify(st) } }); t.pid = st.list[0].id; return t;
}

U('لوحة الأستاذ تعرض عدد الأوراق المنتظرة، ومنها قائمة الأوراق باسم الطالب وشعبته', async (env) => {
  const t = await teacherWith(env); await t.go('#/teacher'); await t.waitForSelector('#tpapers');
  assert.match(norm(await t.textContent('#tpapers')), /١ ورقة تنتظر التصحيح/);
  await t.click('#tpapers a[href="#/marking"]'); await t.waitForSelector('.pli');
  const row = norm(await t.textContent('.pli')); assert.match(row, /عباس علي حسن/); assert.match(row, /الامتحان اليومي/); assert.match(row, /٢ صفحة|صفحتان/);
  assert.deepStrictEqual(await t.$$eval('#mtabs a', (l) => l.map((a) => [a.dataset.v, a.classList.contains('on')])), [['sent', true], ['marked', false], ['back', false]]);
  await t.click('#mtabs a[data-v="marked"]'); await t.waitForFunction(() => /لا توجد أوراق/.test(document.querySelector('#mlist').textContent));
  assert.strictEqual(await overflow(t), null); assert.deepStrictEqual(t.errors, []);
});

U('الأستاذ يرى صور الورقة بجانب كل سؤال وجوابه النموذجي، ويضع درجة كل سؤال (بأنصاف الدرجات) وملاحظة، فتصل إلى الطالب', async (env) => {
  const t = await teacherWith(env); await t.go('#/marking/' + t.pid); await t.waitForSelector('#pmark');
  assert.match(norm(await t.textContent('#view')), /عباس علي حسن/);
  await t.waitForFunction(() => document.querySelectorAll('#mph .pt img[src]').length === 2);
  assert.strictEqual(await t.$$eval('.exq', (l) => l.length), 5);
  assert.strictEqual(await t.$$eval('.exq', (l) => l.filter((x) => x.querySelector('.ans, .wsol, .why')).length), 5, 'جواب نموذجي لكل سؤال');
  assert.deepStrictEqual(await t.$$eval('.pmk input', (l) => l.map((x) => +x.max)), [10, 10, 10, 20, 20]);
  assert.match(norm(await t.textContent('#ptot')), /من ٧٠/);
  // الصورة تُكبَّر
  await t.click('#mph .pt'); await t.waitForSelector('.pvw img[src]'); await t.click('.pvw [data-a="x"]'); assert.strictEqual(await t.$('.pvw'), null);
  // لا تُحفظ درجة ناقصة
  await t.click('.pmk[data-i="0"] button[data-s="1"]'); await t.click('#pmark');
  assert.match(norm(await t.textContent('#pmst')), /ضع درجة/); assert.strictEqual((await store(t)).list[0].status, 'sent');
  await t.fill('.pmk[data-i="1"] input', '7.5'); await t.click('.pmk[data-i="2"] button[data-s="0"]');
  await t.click('.pmk[data-i="3"] button[data-s=".5"]'); await t.fill('.pmk[data-i="4"] input', '12');
  assert.match(norm(await t.textContent('#ptot')), /٣٩٫٥ من ٧٠/);
  await t.fill('.pmk[data-i="4"] input', '25'); await t.click('#pmark'); assert.match(norm(await t.textContent('#pmst')), /بين صفر و٢٠/);
  await t.fill('.pmk[data-i="4"] input', '12'); await t.fill('#pnote2', 'أحسنت، راجع قانون أوم');
  await t.click('#pmark'); await t.waitForSelector('.pmdone');
  const P = (await store(t)).list[0]; assert.strictEqual(P.status, 'marked'); assert.deepStrictEqual(P.marks, [10, 7.5, 0, 10, 12]); assert.strictEqual(P.mark, 39.5); assert.strictEqual(P.note, 'أحسنت، راجع قانون أوم');
  assert.match(norm(await t.textContent('.pmdone')), /٣٩٫٥ من ٧٠/);
  assert.strictEqual(await overflow(t), null); assert.deepStrictEqual(t.errors, []);
  // فتحها ثانية: الدرجات المحفوظة في الحقول، ويمكن تعديلها
  await t.reload(); await t.waitForSelector('#pmark');
  assert.deepStrictEqual(await t.$$eval('.pmk input', (l) => l.map((x) => x.value)), ['10', '7.5', '0', '10', '12']);
  assert.strictEqual(await t.inputValue('#pnote2'), 'أحسنت، راجع قانون أوم');
});

U('الأستاذ يعيد الورقة غير الواضحة للتصوير مع السبب، ولا تُعاد بلا سبب', async (env) => {
  const t = await teacherWith(env); await t.go('#/marking/' + t.pid); await t.waitForSelector('#pback');
  await t.click('#pback'); await t.waitForSelector('#pbr'); await t.click('#pbgo');
  assert.match(norm(await t.textContent('#pmst')), /السبب/); assert.strictEqual((await store(t)).list[0].status, 'sent');
  await t.fill('#pbr', 'الصفحة الثانية غير واضحة'); await t.click('#pbgo'); await t.waitForSelector('.pmdone');
  const P = (await store(t)).list[0]; assert.strictEqual(P.status, 'back'); assert.strictEqual(P.note, 'الصفحة الثانية غير واضحة');
});

U('الأستاذ يختار من يرسل ورقته: طلاب الأمراء (الأصل) أو الجميع أو لا أحد', async (env) => {
  const t = await env.page({ user: 'teacher' }); await t.go('#/teacher'); await t.waitForSelector('#pfrom');
  assert.strictEqual(await t.inputValue('#pfrom'), 'school');
  assert.deepStrictEqual(await t.$$eval('#pfrom option', (l) => l.map((o) => o.value)), ['school', 'all', 'off']);
  await t.selectOption('#pfrom', 'all'); await t.waitForFunction(() => JSON.parse(localStorage.getItem('plat-demo-papers') || '{}').from === 'all');
});

U('الطالب يجد درجته وملاحظة الأستاذ ودرجة كل سؤال مع الأجوبة النموذجية، وتنبيه في الرئيسية حتى يفتحها', async (env) => {
  const s = await env.page(); const id = await sendPaper(s, 2);
  // الأستاذ صحّحها (في المخزن التجريبي)
  await s.evaluate(() => { const P = JSON.parse(localStorage.getItem('plat-demo-papers')); Object.assign(P.list[0], { status: 'marked', marks: [10, 7.5, 0, 10, 12], mark: 39.5, note: 'أحسنت، راجع قانون أوم', marked_at: '2026-12-13 08:00:00', seen_at: null }); localStorage.setItem('plat-demo-papers', JSON.stringify(P)); });
  await s.go('#/home'); await s.waitForSelector('.task.pnew');
  assert.match(norm(await s.textContent('.task.pnew')), /صحّح الأستاذ ورقتك/); assert.match(norm(await s.textContent('.task.pnew')), /٣٩٫٥ من ٧٠/);
  await s.click('.task.pnew'); await s.waitForSelector('.pres');
  assert.strictEqual(await s.evaluate(() => location.hash), '#/papers/' + id);
  assert.match(norm(await s.textContent('.pres')), /٣٩٫٥ من ٧٠/); assert.match(norm(await s.textContent('.pres')), /أحسنت، راجع قانون أوم/);
  assert.deepStrictEqual(await s.$$eval('.exq .pgot', (l) => l.map((x) => x.textContent)), ['١٠ من ١٠', '٧٫٥ من ١٠', '٠ من ١٠', '١٠ من ٢٠', '١٢ من ٢٠']);
  assert.strictEqual(await s.$$eval('.exq', (l) => l.filter((x) => x.querySelector('.ans, .wsol, .why')).length), 5);
  await s.waitForFunction(() => document.querySelectorAll('#mph .pt img[src]').length === 2);
  assert.strictEqual(await overflow(s), null); assert.deepStrictEqual(s.errors, []);
  // فتحها: لا تنبيه بعد ذلك، وقائمة «أوراقي» تعرضها
  await s.go('#/home'); await s.waitForSelector('.hello'); assert.strictEqual(await s.$('.task.pnew'), null);
  await s.go('#/papers'); await s.waitForSelector('.pli'); const row = norm(await s.textContent('.pli'));
  assert.match(row, /الامتحان اليومي/); assert.match(row, /صُحّحت/); assert.match(row, /٣٩٫٥ من ٧٠/);
  // صفحة الامتحانات فيها رابط «أوراقي»
  await s.go('#/exams'); await s.waitForSelector('a[href="#/papers"]');
});

U('الورقة المعادة: يرى الطالب سبب الأستاذ، ويضيف صورة أوضح ويرسلها ثانية', async (env) => {
  const s = await env.page(); const id = await sendPaper(s, 2);
  await s.evaluate(() => { const P = JSON.parse(localStorage.getItem('plat-demo-papers')); Object.assign(P.list[0], { status: 'back', note: 'الصفحة الثانية غير واضحة', seen_at: null }); localStorage.setItem('plat-demo-papers', JSON.stringify(P)); });
  await s.go('#/home'); await s.waitForSelector('.task.pnew'); assert.match(norm(await s.textContent('.task.pnew')), /أعاد الأستاذ ورقتك/);
  await s.go('#/papers/' + id); await s.waitForSelector('#pfile', { state: 'attached' });
  assert.match(norm(await s.textContent('#view')), /الصفحة الثانية غير واضحة/);
  await s.waitForFunction(() => document.querySelectorAll('#pth .pt img[src]').length === 2);
  await s.click('#pth .pt:nth-child(2) .pdel'); await s.waitForFunction(() => document.querySelectorAll('#pth .pt').length === 1);
  await s.setInputFiles('#pfile', await files(s, 1)); await s.waitForFunction(() => document.querySelectorAll('#pth .pt img[src]').length === 2);
  await s.click('#psend'); await s.waitForSelector('.psent');
  const P = (await store(s)).list[0]; assert.strictEqual(P.status, 'sent'); assert.strictEqual(P.pages.length, 2);
  assert.strictEqual(await overflow(s), null); assert.deepStrictEqual(s.errors, []);
});
