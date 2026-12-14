// «إثرائي» في «أين وصلت» (app.js: pageReachEn): أسئلة ومسائل لكل درس أصعب من النمط المعتاد، ضمن مستوى السادس العلمي
// وبأفكار غير التي في الأسئلة الوزارية (تدقيق في تفاصيل المادة: حالات حدّية، مقارنات، ربط درسين، تفسير نتيجة).
// المصادر نصوص تُكتب باليد في physics/tools/enrich/chN.txt بهذه الصيغة:
//   # 4-1            رقم الدرس في بنك الملزمة (يبدأ دروسه)
//   ? th             سؤال إثرائي (شرح)        |   ? pr   مسألة إثرائية
//   نص السؤال (سطر أو أكثر)
//   =                بداية الجواب أو الحل (سطر أو أكثر؛ كل سطر يظهر في سطر، وسطر المعادلة الخالص من اليسار إلى اليمين)
// داخل النص: $...$ رموز ومعادلات تُكتب من اليسار إلى اليمين (x_1 دليل سفلي، x^2 أُس)، و**...** خط عريض.
// يكتب physics/content/enrich/chN.json: { ch, items: [{ id, t, k: "th"|"pr", q, a }] } (q و a بصيغة HTML جاهزة).
//   node physics/tools/build_enrich.js        يكتب الملفات   |   --check يتحقق فقط ويخرج بالرمز ١ إن كان شيء قديماً
const fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, 'enrich'), OUT = path.join(__dirname, '..', 'content', 'enrich');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const mth = (t) => t.replace(/_\{([^}]*)\}|_([A-Za-z0-9]+)/g, (q, a, b) => '<sub>' + (a || b) + '</sub>').replace(/\^\{([^}]*)\}|\^([−\-]?[0-9]+)/g, (q, a, b) => '<sup>' + (a || b) + '</sup>');
const fmt = (s) => esc(s).replace(/\$([^$]+)\$/g, (m, t) => `<span class="mth" dir="ltr">${mth(t)}</span>`).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
function parse(txt, ch) {
  const items = []; let t = null, cur = null, part = 'q'; const n = {};
  // كل سطر في كتلة: سطر المعادلة الخالص (لا حروف عربية خارج $...$) يُكتب من اليسار إلى اليمين، وغيره من اليمين مع رموزه
  const lineH = (l) => (/[\u0621-\u064A]/.test(l.replace(/\$[^$]+\$/g, '')) ? `<div>${fmt(l)}</div>` : `<div class="eq" dir="ltr">${fmt(l)}</div>`);
  const close = () => { if (!cur) return; const j = (l) => `<div class="enx">${l.map(lineH).join('')}</div>`;
    if (!cur.q.length || !cur.a.length) throw new Error(`ch${ch} ${cur.t}: سؤال بلا نص أو بلا جواب`);
    items.push({ id: cur.id, t: cur.t, k: cur.k, q: j(cur.q), a: j(cur.a) }); cur = null; };
  for (const raw of txt.split(/\r?\n/)) {
    const line = raw.trim(); if (!line) continue;
    let m;
    if ((m = line.match(/^#\s*(\d+-\d+)\s*$/))) { close(); t = m[1]; continue; }
    if ((m = line.match(/^\?\s*(th|pr)\s*$/))) { close(); if (!t) throw new Error(`ch${ch}: سؤال قبل رقم الدرس`); n[t] = (n[t] || 0) + 1; cur = { id: `e${ch}-${t}-${n[t]}`, t, k: m[1], q: [], a: [] }; part = 'q'; continue; }
    if (line === '=') { part = 'a'; continue; }
    if (!cur) throw new Error(`ch${ch}: نص خارج سؤال: ${line}`);
    if ((line.match(/\$/g) || []).length % 2) throw new Error(`ch${ch} ${cur.id}: رمز $ غير مغلق: ${line}`);
    cur[part].push(line);
  }
  close(); return items;
}
function build() {
  const out = {};
  for (const f of fs.readdirSync(SRC).filter((x) => /^ch\d+\.txt$/.test(x)).sort()) {
    const ch = +f.match(/\d+/)[0]; out[ch] = JSON.stringify({ ch, items: parse(fs.readFileSync(path.join(SRC, f), 'utf8'), ch) }, null, 1) + '\n';
  }
  return out;
}
module.exports = { build, parse };
if (require.main === module) {
  const B = build(), check = process.argv.includes('--check'); let old = 0;
  if (!check) fs.mkdirSync(OUT, { recursive: true });
  for (const ch in B) { const p = path.join(OUT, 'ch' + ch + '.json'), same = fs.existsSync(p) && fs.readFileSync(p, 'utf8') === B[ch];
    if (check) { if (!same) { old++; console.log('قديم: ' + p); } } else if (!same) fs.writeFileSync(p, B[ch]); }
  if (check && old) process.exit(1);
  console.log(Object.entries(B).map(([ch, s]) => 'الفصل ' + ch + ': ' + JSON.parse(s).items.length).join('، '));
}
