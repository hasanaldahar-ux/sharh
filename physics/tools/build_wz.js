// بنك المسائل الوزارية في «كنز الفيزياء»
// يقرأ بطاقات المسائل من صفحات شرح الواجبات (wN/<الصفحة>/index.html في جذر المستودع) ويكتب ما ورد منها وزارياً في
// physics/content/wz/chN.json ، ليتدرب عليه الطالب في «تدريب الوزاريات» (app.js: pageWz).
//   node physics/tools/build_wz.js           يكتب الملفات        |   --check يتحقق فقط ويخرج بالرمز ١ إن كانت قديمة
// شغّله كلما تغيّرت صفحات شرح الواجبات (الفحص wz.test.js يذكّر به)، ثم node physics/tools/stamp.js
//
// كل مسألة:  id   w<الفصل>-<الصفحة>-<ترتيب البطاقة في صفحتها>  (به يُحفظ تقييم الطالب، فلا يتغير ما دامت الصفحة كما هي)
//            pg   صفحة الشرح ، t عنوان البطاقة فيها («مسألة محلولة 3» أو «واجب 5»)
//            src  دورات ورودها تفصلها «·» كما في بنك أسئلة الشرح ، sim دورات ورد فيها ما يشابهها ، book مرجعها في الكتاب
//            q    نصها ، a حلها خطوة بخطوة
//            fig  مفاتيح رسوم تظهر مع السؤال (شكل الدائرة) ، afig رسوم تظهر مع الحل (المخطط الطوري): من tools/wz_figs.js
// وسوم النص والحل تبقى div و span فقط، بأصناف تبدأ بحرف w (أصناف صفحات الشرح m و ln و tx و ans مستعملة في المنصة لأغراض أخرى):
//   wm رمز أو مقدار (ww: يلتف إن طال) · wx سطر معادلة · wl سطر فيه wb عنوانه («المعطيات:») · wr عنوان خطوة أو مطلوب
//   wt شرح · wn ملاحظة · wf الناتج في إطار
const fs = require('fs'), path = require('path'), { FIGS } = require('./wz_figs.js'); // FIGS: رسوم المسائل (شكل الدائرة مع السؤال fig، والمخطط مع الحل afig)
const ROOT = path.resolve(__dirname, '..', '..'), OUT = path.join(ROOT, 'physics', 'content', 'wz');
const CLS = { m: 'wm', 'm mw': 'wm ww', mx: 'wx', ln: 'wl', lb: 'wb', rq: 'wr', tx: 'wt', sn: 'wn', ans: 'wf' };

// «وزاري 2022 ت تط ، ورد مشابهاً 2024 د2» -> { src: '2022 ت تط', sim: '2024 د2' } ؛ «مثال 1 من الكتاب ، وزاري 2026 ت» -> { src, book }
// «ورد أيضاً» يعني السؤال نفسه فتُضم دوراته إلى src. غير الوزاري -> null
function parseLabel(label) {
  if (!/وزاري/.test(label) || /غير وزاري/.test(label)) return null;
  let s = label; const book = /(مثال|مسألة) \d+ من الكتاب/.exec(s);
  if (book) s = s.replace('(' + book[0] + ')', ' ').replace(book[0], ' ');
  s = s.replace(/\(\s*محاولات\s*\)/g, 'محاولات');
  const parts = s.split('ورد مشابهاً'); if (parts.length > 2 || /ورد أيضاً/.test(parts[1] || '')) throw new Error('وسم غير مفهوم: ' + label);
  const sits = (t) => t.replace('وزاري', ' ').split(/،|ورد أيضاً/).map((x) => x.replace(/\s+/g, ' ').trim()).filter(Boolean)
    .map((x) => { if (!/^\d{4}( [^·()]+)?$/.test(x)) throw new Error('دورة غير مفهومة «' + x + '» في: ' + label); return x; });
  const src = sits(parts[0]), sim = parts[1] ? sits(parts[1]) : [], out = { src: src.join('·') };
  if (!src.length) throw new Error('وسم وزاري بلا دورة: ' + label);
  if (sim.length) out.sim = sim.join('·'); if (book) out.book = book[0];
  return out;
}

// بطاقات المسائل في صفحة: كل <div class="sol…"> حتى نهايته (عدّ متوازن للـ div)
function cards(html) {
  const out = []; let i = 0;
  while ((i = html.indexOf('<div class="sol', i)) >= 0) {
    const re = /<div\b|<\/div>/g; re.lastIndex = i; let depth = 0, end = -1, m;
    while ((m = re.exec(html))) { if (m[0] === '</div>') { if (!--depth) { end = re.lastIndex; break; } } else depth++; }
    if (end < 0) throw new Error('بطاقة غير مغلقة'); out.push(html.slice(i, end)); i = end;
  }
  return out;
}
// وسوم العرض فقط بأصنافها الجديدة؛ أي وسم آخر (زر، سكربت، صورة، خاصية) يوقف البناء
function conv(html, where) {
  return ltr(html.replace(/<[^>]*>/g, (t) => {
    if (/^<\/(div|span)>$/.test(t)) return t;
    const m = /^<(div|span)(?: class="([^"]*)")?>$/.exec(t); if (!m) throw new Error(`وسم غير متوقع ${t} في ${where}`);
    if (m[2] === undefined) return t; if (!CLS[m[2]]) throw new Error(`صنف غير معروف «${m[2]}» في ${where}`);
    return `<${m[1]} class="${CLS[m[2]]}">`;
  }).trim(), where);
}

// قطعة الرموز wm تُعرض من اليسار إلى اليمين معزولة عما حولها، فكل ما فيها يجب أن يكون من الرمز، وكل الرمز يجب أن يكون فيها.
// مغلِّف الرموز في صفحات الشرح يخطئ في الاتجاهين، فيُصلح هنا والنص نفسه لا يتغير حرفاً (الفحص wz.test.js يقارنه بالصفحة):
//   ١) يترك خارجها ما هو من المعادلة (ℓ و φ و α و ′ و ∛ و ≥) فتظهر «ℓ = 1.6 m» هكذا «= 1.6 m ℓ»: يُضم إليها (join)
//   ٢) يُدخل فيها ما هو من الجملة العربية فيظهر في غير موضعه: قوس يقابله قوس خارجها، رقم فرع «1)»، رقم خطوة «2:»،
//      علامة ترقيم في طرفها، علامة «=» أو سهم «⇐» بعد كلام عربي: يخرج منها (cut). والعدد الذي يبقى وحده بعد القص يصير نصاً عادياً كبقية الأعداد
const SYM = '\\u0370-\\u03FF\\u2100-\\u214F\\u2032\\u2033', RAD = '\\u221A-\\u221C', CMP = '=≈≠≤≥'; // حروف رمزية (يونانية، ℓ، ′) · جذور · علامات مقارنة
const SYM_START = new RegExp(`^[${SYM}]+`), SYM_END = new RegExp(`([${SYM}${RAD}]+)(\\s*)$`), CMP_ONLY = new RegExp(`^\\s*[${CMP}]*\\s*$`), CMP_START = new RegExp(`^[${CMP}]\\s*`), LEAD = new RegExp(`^[${CMP}⇐⇒←→]\\s*`);

function ltr(html, where) {
  const tok = html.split(/(<[^>]*>)/), out = []; let run = []; // run: نص وقطع رموز متتالية بلا وسم آخر بينها: { t النص، c صنف القطعة إن كانت قطعة رموز }
  const flush = () => { out.push(cutAll(join(run))); run = []; };
  for (let i = 0; i < tok.length; i++) {
    if (i % 2 === 0) { if (tok[i]) run.push({ t: tok[i] }); continue; }
    if (!/^<span class="wm/.test(tok[i])) { flush(); out.push(tok[i]); continue; }
    if (tok[i + 2] !== '</span>') throw new Error('وسم داخل قطعة رموز في ' + where);
    run.push({ t: tok[i + 1], c: /"([^"]*)"/.exec(tok[i])[1] }); i += 2;
  }
  flush(); return out.join('');
}
// ١) ما بقي من المعادلة خارج قطعتها يُضم إليها
function join(run) {
  for (let i = 0; i < run.length; i++) {
    const p = run[i], prev = run[i - 1], next = run[i + 1]; let m; if (p.c) continue;
    if (prev && prev.c && (m = SYM_START.exec(p.t))) { prev.t += m[0]; p.t = p.t.slice(m[0].length); } // «M» ثم «α» ، «λ» ثم «′»
    if (next && next.c && (m = SYM_END.exec(p.t)) && (!m[2] || CMP_START.test(next.t))) { next.t = m[1] + m[2] + next.t; p.t = p.t.slice(0, m.index); } // «ℓ» ثم «= 1.6 m» ، «∛» ثم «216 = 6»
    if (prev && prev.c && next && next.c && CMP_ONLY.test(p.t) && (p.t.trim() || CMP_START.test(next.t))) { // «Δv / v» ثم «≥» ثم «1 / (4π)»: قطعة واحدة
      prev.t += p.t + next.t; if (next.c.length > prev.c.length) prev.c = next.c; run.splice(i, 2); i--;
    } else if (!p.t) { run.splice(i, 1); i--; }
  }
  return run;
}
// ٢) ما ليس من الرمز يخرج من قطعته. next: أول حرف بعد القطعة
function cutAll(run) {
  return run.map((p, i) => {
    if (!p.c) return p.t;
    const parts = cut(p.t, run[i + 1] && !run[i + 1].c ? run[i + 1].t[0] : '');
    return parts.map(([t, sym]) => (sym && !(parts.length > 1 && /^\d+(?:\.\d+)?$/.test(t)) ? `<span class="${p.c}">${t}</span>` : t)).join('');
  }).join('');
}
function cut(t, next) { // -> [[نص، أهو رمز يبقى في قطعة؟] …] بترتيبها
  let m; const open = []; if (!t) return [];
  if ((m = /^[\s.:،؛]+/.exec(t))) return [[m[0], false], ...cut(t.slice(m[0].length), next)]; // فراغ أو علامة ترقيم في أولها
  if ((m = /[\s.:،؛؟]+$/.exec(t))) return [...cut(t.slice(0, m.index), m[0][0]), [m[0], false]]; // أو في آخرها
  if ((m = LEAD.exec(t))) return [[m[0], false], ...cut(t.slice(m[0].length), next)]; // «= 60 μF» أو «⇐ ΔVT» بعد كلام عربي: العلامة للجملة
  for (let i = 0; i < t.length; i++) {
    if (t[i] === '(') open.push(i);
    else if (t[i] === ')') { if (!open.length) return [...cut(t.slice(0, i), ')'), [')', false], ...cut(t.slice(i + 1), next)]; open.pop(); } // قوس يغلق ما فُتح خارجها: «3μF)» ، «1)»
  }
  if (open.length) { const k = open.pop(); return [...cut(t.slice(0, k), '('), ['(', false], ...cut(t.slice(k + 1), next)]; } // قوس يفتح ما يُغلق خارجها: «(6μF»
  if ((m = /^(\d+[:.]\s+)(.+)$/.exec(t))) return [[m[1], false], ...cut(m[2], next)]; // رقم الخطوة: «2: C1»
  if ((m = /^(.*\S)([.:،؟]\s+)(\((?:\d|[a-d])\)|\d|[a-d])$/.exec(t)) && (m[3].length > 1 || /[.\-–)]/.test(next))) // رقم الفرع بعد نهاية الجملة: «(30V). 1» ثم «-»
    return [...cut(m[1], '.'), [m[2], false], ...cut(m[3], next)];
  return [[t, true]];
}
const CARD = /^<div class="sol(?: hidden)?"><div class="st">([^<]*)<span>([^<]*)<\/span><\/div>(?:<div class="sq">([\s\S]*?)<\/div>)?(?:<button class="show">[^<]*<\/button>)?<div class="sb">([\s\S]*)<\/div><\/div>$/;

function build() {
  const out = {}, seen = new Set();
  for (let ch = 1; ch <= 9; ch++) {
    const dir = path.join(ROOT, 'w' + ch), items = [], all = [];
    const pages = fs.readdirSync(dir).filter((d) => /^\d+$/.test(d)).map(Number).sort((a, b) => a - b);
    for (const pg of pages) cards(fs.readFileSync(path.join(dir, String(pg), 'index.html'), 'utf8')).forEach((c, k) => {
      const where = `w${ch}/${pg} البطاقة ${k + 1}`, m = CARD.exec(c); if (!m) throw new Error('بطاقة بترتيب غير متوقع: ' + where);
      const t = m[1].trim(), label = m[2].trim();
      if (m[3] === undefined) { // تكملة حل مسألة بدأت في الصفحة السابقة: تُضم إلى حلها تحت عنوانها
        const n = (/^تكملة المسألة المحلولة (\d+)$/.exec(t) || [])[1], par = n && all.filter((x) => x.pg === pg - 1 && x.t === 'مسألة محلولة ' + n).pop();
        if (!par) throw new Error('بطاقة بلا نص سؤال ولا مسألة تكملها: ' + where);
        par.a += `<div class="wr">تكملة الحل: ${label}</div>` + conv(m[4], where); return;
      }
      const it = { id: `w${ch}-${pg}-${k}`, pg, t, ...(parseLabel(label) || {}), q: conv(m[3], where), a: conv(m[4], where) };
      all.push(it); if (it.src) items.push(it);
    });
    for (const it of items) if (FIGS[it.id]) { Object.assign(it, FIGS[it.id]); seen.add(it.id); }
    out[ch] = { ch, items };
  }
  for (const id in FIGS) if (!seen.has(id)) throw new Error('رسم لمسألة غير موجودة في البنك: ' + id);
  return out;
}
module.exports = { build, parseLabel };

if (require.main === module) {
  const built = build(), file = (ch) => path.join(OUT, `ch${ch}.json`); let stale = 0, n = 0;
  for (let ch = 1; ch <= 9; ch++) { const s = JSON.stringify(built[ch]); n += built[ch].items.length; let old = ''; try { old = fs.readFileSync(file(ch), 'utf8'); } catch (e) {} if (old !== s) { stale++; if (!process.argv.includes('--check')) { fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(file(ch), s); } } }
  if (process.argv.includes('--check')) { console.log(stale ? `بنك المسائل الوزارية قديم في ${stale} فصلاً. شغّل: node physics/tools/build_wz.js` : `بنك المسائل الوزارية حديث: ${n} مسألة`); process.exit(stale ? 1 : 0); }
  console.log(`بنك المسائل الوزارية: ${n} مسألة في ${path.relative(ROOT, OUT)} (${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((ch) => built[ch].items.length).join(' ')})` + (stale ? `، كُتب ${stale} ملفاً` : '، لا تغيير'));
}
