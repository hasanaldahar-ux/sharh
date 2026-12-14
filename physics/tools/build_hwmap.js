// خريطة «المسائل» لكل درس في «أين وصلت» (app.js: pageReach)
// ملزمة الواجبات مقسومة إلى «مواضيع مسائل» (الموضوع الأول، الثاني…) وصفحات شرحها wN/<الصفحة>/ في جذر المستودع.
// هذا الملف يقرأ عنوان كل صفحة (h1) فيعرف موضوعها ونوعها، ويربط كل درس من دروس الملزمة (رقمه في بنك الأسئلة، مثل 5-2)
// بمواضيع المسائل التي تخصه (TOPICS أدناه، مكتوبة باليد لأن عناوين الملزمتين مختلفة). المسائل الوزارية (content/wz) تُنسب
// إلى الدرس بصفحتها pg. يكتب physics/content/hwmap.json:
//   { "<الفصل>": { pages: [[الصفحة، رقم موضوع المسائل، النوع law|ex|hw، العنوان]...], topics: { "<الدرس>": [أرقام مواضيع المسائل] },
//                  tt: [[عنوان موضوع المسائل، صفحته في ملف PDF]...] } }   (tt من فهرس الملزمة نفسها في app/hw/index.html، لـ«مسار الواجبات»)
//   النوع: law قوانين وطريقة الحل والتنبيهات، ex المسائل المحلولة (أمثلة الكتاب)، hw حل الواجبات (مسائل الكتاب)
//   node physics/tools/build_hwmap.js        يكتب الملف   |   --check يتحقق فقط ويخرج بالرمز ١ إن كان قديماً
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..'), OUT = path.join(ROOT, 'physics', 'content', 'hwmap.json');
// الدرس في الملزمة ← مواضيع المسائل في ملزمة الواجبات
const TOPICS = {
  1: { '2-1': [1], '3-1': [1], '4-1': [2], '5-1': [1, 2], '6-1': [3, 4, 5, 6, 7, 8], '7-1': [1, 2], '9-1': [9] },
  2: { '5-2': [1], '6-2': [1, 2], '8-2': [2], '9-2': [2], '12-2': [3], '14-2': [4], '15-2': [4], '16-2': [4], '17-2': [5] },
  3: { '3-3': [1], '4-3': [1], '5-3': [1], '6-3': [1], '7-3': [1], '8-3': [2], '9-3': [2], '10-3': [3], '11-3': [4], '12-3': [4], '13-3': [5] },
  4: { '3-4': [3], '5-4': [2, 3], '9-4': [1] },
  5: { '2-5': [1], '3-5': [2], '4-5': [2], '5-5': [3], '6-5': [3], '7-5': [4], '8-5': [4] },
  6: { '2-6': [1, 2], '3-6': [3], '4-6': [2], '5-6': [4], '7-6': [5], '10-6': [6], '11-6': [6], '12-6': [6] },
  7: { '10-7': [1, 2] },
  8: { '2-8': [1], '3-8': [1], '6-8': [2], '7-8': [3], '11-8': [4] },
  9: { '2-9': [1], '3-9': [2], '4-9': [3], '5-9': [3], '6-9': [3] },
};
const ORDN = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر'];
// فهرس ملزمتي الواجبات كما يعرضه تطبيق القلم (app/hw/index.html): مواضيع كل فصل بعناوينها وصفحاتها في ملف PDF
function toc() {
  const s = fs.readFileSync(path.join(ROOT, 'app', 'hw', 'index.html'), 'utf8'), out = {};
  const re = /"id":"(h[12])".*?"toc":(\{"chapters":\[.*?\],"topics":\[.*?\]\})/g; let m;
  while ((m = re.exec(s))) for (const t of JSON.parse(m[2]).topics) (out[t.ch] = out[t.ch] || []).push([t.title, t.page]);
  return out;
}
const kindOf = (t) => (/واجب/.test(t) ? 'hw' : /محلول/.test(t) ? 'ex' : 'law');
function build() {
  const out = {}, T = toc();
  for (let ch = 1; ch <= 9; ch++) {
    const dir = path.join(ROOT, 'w' + ch); if (!fs.existsSync(dir)) continue;
    const pages = []; let cur = 0;
    for (const p of fs.readdirSync(dir).filter((x) => /^\d+$/.test(x)).map(Number).sort((a, b) => a - b)) {
      const f = path.join(dir, String(p), 'index.html'); if (!fs.existsSync(f)) continue;
      const h = /<h1>([^<]*)/.exec(fs.readFileSync(f, 'utf8')); const t = h ? h[1].replace(/\s+/g, ' ').trim() : '';
      const m = /الموضوع (الأول|الثاني|الثالث|الرابع|الخامس|السادس|السابع|الثامن|التاسع|العاشر)/.exec(t); if (m) cur = ORDN.indexOf(m[1]) + 1;
      if (!cur) throw new Error('صفحة بلا موضوع: w' + ch + '/' + p + ' «' + t + '»');
      pages.push([p, cur, kindOf(t), t]);
    }
    const max = Math.max(...pages.map((x) => x[1]));
    for (const [k, l] of Object.entries(TOPICS[ch] || {})) for (const n of l) if (n > max) throw new Error('الفصل ' + ch + ': الدرس ' + k + ' يشير إلى موضوع مسائل غير موجود ' + n);
    const tt = T[ch] || []; if (tt.length !== max) throw new Error('الفصل ' + ch + ': مواضيع الفهرس ' + tt.length + ' ومواضيع الصفحات ' + max);
    out[ch] = { pages, topics: TOPICS[ch] || {}, tt };
  }
  return JSON.stringify(out) + '\n';
}
if (require.main === module) {
  const s = build(), old = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (process.argv.includes('--check')) { if (s !== old) { console.log('hwmap.json قديم: شغّل node physics/tools/build_hwmap.js'); process.exit(1); } console.log('hwmap.json محدّث'); }
  else { fs.writeFileSync(OUT, s); console.log('كُتب ' + OUT); }
}
module.exports = { build, TOPICS };
