// رسومات الأسئلة في «كنز الفيزياء»
// يستخرج أشكال الملزمة التفاعلية (app/part1 و app/part2) ويربطها بأسئلة البنك وأسئلة الاختيار:
//   fig  = الشكل الذي يذكره نص السؤال، يظهر مع السؤال
//   afig = الشكل الذي يذكره الجواب النموذجي أو يجاور السؤال في الملزمة، يظهر مع الجواب
// ورسوم مسائل الوزاريات (content/wz: fig و afig) تُضم إليها: شكل من الملزمة برقمه، أو رسم مضاف يكتبه tools/wz_figs.js
// ويكتب كل شكل مستعمل في physics/content/figs/<الفصل>-<رقم الشكل>.svg
// التشغيل: node physics/tools/build_figs.js   (يحتاج playwright)   |   --report يطبع الربط بلا كتابة
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), { applyBank } = require('./bank_opts.js');
const ROOT = path.resolve(__dirname, '..', '..'), PHYS = path.join(ROOT, 'physics'), OUT = path.join(PHYS, 'content', 'figs');
const REPORT = process.argv.includes('--report');
const TAGS = ['فكّر', 'النوع a', 'النوع b', 'النوع c', 'النوع d', 'سؤال', 'تعريف', 'علل', 'ماذا يحصل', 'علام يعتمد', 'قارن', 'صح/خطأ', 'ما الفائدة', 'ارسم', 'اختر', 'اشتق', 'نشاط'];

// أسئلة الاختيار (content/chN.json) التي تحتاج شكلاً: بداية نص السؤال -> مفتاح الشكل
const MCQ_FIGS = [
  [1, 'للحصول على أكبر مقدار سعة مكافئة لمجموعة المتسعات', '1-37'],
  [2, 'أي من الأشكال الآتية', '2-57'],
  [2, 'حلقة من النحاس في مستوي الورقة موصولة مع المقاومة R', '2-58'],
  [2, 'عند سقوط الساق المغناطيسية خلال حلقة واسعة من الألمنيوم', '2-59'],
  [2, 'عند سقوط الساق المغناطيسية خلال حلقة من الألمنيوم غير مقفلة', '2-60'],
  [2, 'ملف محلزن مجوف مربوط على التوالي مع مصباح', '2-61'],
];
// شكل يذكره سؤال وليس في الملزمة برقمه: نستعمل شكلاً مطابقاً له من الملزمة ونكتب عليه الرقم المذكور
const ALIAS = { '2-27': '2-59' };
// رسوم مضافة باليد (ليست في الملزمة): tools/figs-extra/<المفتاح>.svg ، ومفاتيحها تبدأ بـ x بعد رقم الفصل
const EXTRA = path.join(__dirname, 'figs-extra');
// سؤال يتكلم عن شكل دون ذكر رقمه: شكل يظهر مع السؤال. مخطط KEmax يظهر بلا تسميات حتى لا يكشف الجواب
const Q_FIGS = { '6-44': ['6-x44'], '6-45': ['6-x44'] };
// شكل يُضاف إلى الجواب: رسم مطلوب ليس في الملزمة (المتسعات التسع)، أو شكل من الملزمة لا يجاور السؤال فيها
const A_FIGS = { '1-53': ['1-x53'], '6-44': ['6-8'], '6-45': ['6-8'], '3-92': ['3-39'] };
// أسئلة الاختيار كُتبت أرقامها بالحروف (كانت معدّة للقراءة الصوتية): نعيدها أرقاماً. [الفصل، النص القديم، الجديد]
const FIXES = [
  [1, 'السعات المكافئة: (a) اثنان مايكروفاراد، (b) ثلاثة، (c) أربعة، (d) خمسة. فالدائرة (d) هي الأكبر.', 'السعات المكافئة: (a) 2 μF، (b) 3 μF، (c) 4 μF، (d) 5 μF. فالدائرة (d) هي الأكبر.'],
  [2, 'في الشكل سبعة وخمسين', 'في الشكل (57)'],
  [2, 'فالنسبة تساوي ثلاثة في ربع في اثنين، أي ثلاثة أنصاف.', 'فالنسبة = 3 × ¼ × 2 = 3/2.'],
  [2, 'النسبة تساوي ثلاثة في تسع في اثنين، أي ستة أتساع، وتساوي ثلثين.', 'النسبة = 3 × (1/9) × 2 = 6/9 = 2/3.'],
  [4, 'السرعة تساوي واحداً على جذر السماحية في النفاذية.', 'v = 1/√(εμ).'],
  [4, 'وفي وزاري ألفين وخمسة وعشرين جاءت', 'وفي وزاري 2025 جاءت'],
  [4, 'جاء في وزاري ألفين وستة وعشرين كعبارة', 'جاء في وزاري 2026 كعبارة'],
  [4, 'الموجات من اثنين إلى ثلاثين ميكاهرتز', 'الموجات من 2 إلى 30 ميكاهرتز'],
  [4, 'أما ما فوق ثلاثين ميكاهرتز', 'أما ما فوق 30 ميكاهرتز'],
  [5, 'آخرها ألفين وستة وعشرين.', 'آخرها 2026.'],
  [7, 'وزاري ألفين وثمانية عشر.', 'وزاري 2018.'],
  [7, 'وزاري ألفين وخمسة عشر وألفين وسبعة عشر.', 'وزاري 2015 و2017.'],
  [7, 'وزاري ألفين وسبعة عشر وألفين وعشرين.', 'وزاري 2017 و2020.'],
  [7, 'لأن تيار الباعث يساوي تيار القاعدة زائداً تيار الجامع، فهو أكبر من كل منهما.', 'لأن IE = IB + IC، فتيار الباعث أكبر من كل منهما.'],
  [7, 'فربح التيار تيار الجامع على تيار القاعدة.', 'فربح التيار = IC/IB.'],
  [7, 'أما باي راديان فهو للباعث المشترك.', 'أما π rad فهو للباعث المشترك.'],
  [7, 'فربح التيار تيار الجامع على تيار الباعث، وهو أقل من الواحد الصحيح.', 'فربح التيار = IC/IE، وهو أقل من الواحد الصحيح.'],
  [9, 'مثل الحديد ستة وخمسين،', 'مثل الحديد 56،'],
  [9, 'لنواة النيون، عددها الكتلي عشرون، تساوي', 'لنواة النيون (عددها الكتلي 20) تساوي'],
  [9, 'لنواة النيتروجين، عددها الكتلي أربعة عشر، تساوي', 'لنواة النيتروجين (عددها الكتلي 14) تساوي'],
  [9, 'لنواة الكاربون، عددها الكتلي اثنا عشر، تساوي', 'لنواة الكاربون (عددها الكتلي 12) تساوي'],
  [9, 'هو القسمة على عشرة', 'هو القسمة على 10'],
  [9, 'وزاري ألفين وثلاثة عشر.', 'وزاري 2013.'],
  [9, 'وزاري ألفين واثنين وعشرين.', 'وزاري 2022.'],
  [9, 'هو الضرب في اثنين. وزاري ألفين وستة عشر.', 'هو الضرب في 2. وزاري 2016.'],
  [9, 'تنحل نواة نظير البولونيوم مئتين وثمانية عشر، عدده الذري أربعة وثمانون، تلقائياً إلى نواة نظير الرصاص مئتين وأربعة عشر، عدده الذري اثنان وثمانون، بوساطة انحلال:', 'تنحل نواة نظير البولونيوم 218 (عدده الذري 84) تلقائياً إلى نواة نظير الرصاص 214 (عدده الذري 82) بوساطة انحلال:'],
  [9, 'العدد الكتلي نقص من مئتين وثمانية عشر إلى مئتين وأربعة عشر، أي بأربعة، والعدد الذري نقص من أربعة وثمانين إلى اثنين وثمانين، أي باثنين، فهو انحلال ألفا. والصيغة الأخرى الراديوم مئتان وستة وعشرون إلى الرادون مئتين واثنين وعشرين، والجواب ألفا أيضاً.', 'العدد الكتلي نقص من 218 إلى 214، أي بمقدار 4، والعدد الذري نقص من 84 إلى 82، أي بمقدار 2، فهو انحلال ألفا. والصيغة الأخرى: الراديوم 226 إلى الرادون 222، والجواب ألفا أيضاً.'],
  [9, 'أربعة زائد تسعة يساوي A زائد واحد، فـ A يساوي اثني عشر.', '4 + 9 = A + 1، فـ A = 12.'],
  [9, 'آخرها ألفين وخمسة وعشرين.', 'آخرها 2025.'],
  [9, 'لنواة اليورانيوم مئتين وخمسة وثلاثين باستعمال', 'لنواة اليورانيوم 235 باستعمال'],
];

// «الشكل (8-c) و(9)» -> ['8-c','9'] ، «(10-a, b, c)» -> ['10-a','10-b','10-c','10'] ، «(11-a, 11-b)» -> ['11-a','11-b','11']
// أرقام التعداد داخل نص السؤال تخرج من الملزمة ملتصقة بما بعدها (كانت شارات مرقمة): نفصلها ونضعها بين قوسين
const unglue = (t) => t.replace(/(^|[\s:؟.،])([1-9])(?=[\u0621-\u064A])/g, '$1($2) ');
function labels(cap) {
  const out = [];
  for (const m of cap.matchAll(/\(([^)]*)\)/g)) {
    const parts = m[1].split(/[,،]/).map((p) => p.trim()); let base = null;
    for (const p of parts) {
      const k = /^(\d+)(?:-([a-z]))?$/.exec(p);
      if (k) { base = k[1]; out.push(p); } else if (/^[a-z]$/.test(p) && base) out.push(base + '-' + p); else out.push(p);
    }
    if (base && parts.length > 1 && !out.includes(base)) out.push(base);
  }
  return out;
}
const strip = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
const CITE = /الشكل(?:ين)?\s*\(([^)]*)\)/g;
const cites = (t) => [...t.matchAll(CITE)].flatMap((m) => labels('(' + m[1] + ')'));

(async () => {
  const br = await chromium.launch(); const ctx = await br.newContext({ javaScriptEnabled: false, viewport: { width: 1300, height: 900 } }); const pg = await ctx.newPage();
  const figs = [], qs = [];
  for (const part of ['part1', 'part2']) {
    await pg.goto('file://' + path.join(ROOT, 'app', part, 'index.html')); await pg.waitForTimeout(500);
    const r = await pg.evaluate((TAGS) => {
      const norm = (s) => s.replace(/\s+/g, ' ').trim(), figs = [], qs = [], boxes = [];
      const isTag = (z) => z.tagName === 'SPAN' && /border-radius: 4px/.test(z.getAttribute('style') || '') && TAGS.includes(z.textContent.trim());
      const tags = [...document.querySelectorAll('span')].filter(isTag), tagSet = new Set(tags);
      let uid = 0;
      for (const pgEl of document.querySelectorAll('.pg')) {
        const m = (pgEl.dataset.src || '').match(/^N(\d)P(\d+)/); if (!m) continue;
        for (const s of pgEl.querySelectorAll('span')) {
          const t = norm(s.textContent);
          if (!/^الشكل\s*\(/.test(t) || t.length > 40 || [...s.children].some((c) => /^الشكل/.test(norm(c.textContent)))) continue;
          const box = s.parentElement, svg = box.querySelector('svg'); if (!svg) continue;
          // نسخة نظيفة: بلا مقاس ثابت، ومعرّفات فريدة حتى لا تتصادم إذا ظهر شكلان في صفحة واحدة
          const c = svg.cloneNode(true), vb = (svg.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number);
          const w = parseFloat(svg.getAttribute('width')) || svg.getBoundingClientRect().width || vb[2] || 300;
          ['width', 'height', 'style', 'class', 'aria-hidden'].forEach((a) => c.removeAttribute(a));
          // من نمط الملزمة نُبقي ما يغيّر الرسم نفسه: اتجاه النص (وإلا انقلبت مواضع الكتابة داخل صفحة عربية)، والخروج عن الإطار، والخلفية
          const cs = getComputedStyle(svg), keep = ['direction:' + cs.direction];
          if (cs.overflow === 'visible') keep.push('overflow:visible');
          if (!/^rgba\(0, 0, 0, 0\)$|^transparent$/.test(cs.backgroundColor)) keep.push('background:' + cs.backgroundColor, 'border-radius:12px');
          c.setAttribute('style', keep.join(';'));
          const pre = 'g' + (uid++).toString(36) + '_', ids = [...c.querySelectorAll('[id]')].map((e) => e.id);
          if (ids.length) {
            c.querySelectorAll('[id]').forEach((e) => (e.id = pre + e.id));
            const re = new RegExp('#(' + ids.map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\w-])', 'g');
            c.querySelectorAll('*').forEach((e) => { for (const a of [...e.attributes]) if (a.value.includes('#') && a.name !== 'id') { const v = a.value.replace(re, '#' + pre + '$1'); if (v !== a.value) e.setAttribute(a.name, v); } });
          }
          c.setAttribute('data-w', Math.round(w)); c.setAttribute('data-cap', t); c.setAttribute('role', 'img'); c.setAttribute('aria-label', t);
          box.__i = figs.length; boxes.push(box);
          figs.push({ ch: +m[1], page: +m[2], cap: t, svg: new XMLSerializer().serializeToString(c), txt: norm(box.textContent).length });
        }
      }
      for (const s of tags) {
        const pgEl = s.closest('.pg'), m = ((pgEl && pgEl.dataset.src) || '').match(/^N(\d)P(\d+)/); if (!m) continue;
        const qd = s.parentElement; let e = qd, blk = qd;
        // كتلة السؤال: أعلى عنصر يحيط به ولا يحوي سؤالاً آخر
        while (e.parentElement && e.parentElement.tagName !== 'MAIN' && !e.parentElement.classList.contains('pg')) {
          const par = e.parentElement; if ([...par.querySelectorAll('span')].some((z) => tagSet.has(z) && z !== s && !z.textContent.trim().startsWith('النوع'))) break; e = par; blk = par;
        }
        qs.push({ ch: +m[1], page: +m[2], head: norm(qd.textContent).slice(s.textContent.trim().length).trim().slice(0, 30), blk: norm(blk.textContent).length, row: boxes.filter((b) => blk.contains(b)).map((b) => b.__i) });
      }
      return { figs, qs };
    }, TAGS);
    const off = figs.length; figs.push(...r.figs); r.qs.forEach((q) => { q.row = q.row.map((i) => i + off); qs.push(q); });
  }
  await br.close();

  // مفاتيح الأشكال: <الفصل>-<أول رقم في التعليق>، والمكرر يأخذ لاحقة
  const byLabel = {}, used = new Set();
  figs.forEach((f, i) => {
    const ls = labels(f.cap); let key = f.ch + '-' + (ls[0] || 'x').replace(/[^\w-]+/g, ''); let k = key, n = 2; while (used.has(k)) k = key + '~' + n++; used.add(k); f.key = k;
    ls.forEach((l) => (byLabel[f.ch + ':' + l] = byLabel[f.ch + ':' + l] || []).push(i));
  });
  const resolve = (ch, label, page) => { const c = byLabel[ch + ':' + label]; if (!c) return null; return figs[c.slice().sort((a, b) => Math.abs(figs[a].page - page) - Math.abs(figs[b].page - page))[0]].key; };
  const byKey = Object.fromEntries(figs.map((f) => [f.key, f]));

  // أسئلة البنك: الترقيم بنفس ترتيب استخراجها من الملزمة (tools/bank_dom.js)
  const need = new Set(), log = []; let nf = 0, na = 0, idx = {};
  const banks = {};
  for (let ch = 1; ch <= 9; ch++) banks[ch] = JSON.parse(fs.readFileSync(path.join(PHYS, 'content', 'bank', `ch${ch}.json`), 'utf8'));
  const bankById = {}; for (const ch in banks) banks[ch].qs.forEach((q) => (bankById[q.id] = q));
  for (const d of qs) {
    const i = idx[d.ch] || 0; idx[d.ch] = i + 1; const q = bankById[d.ch + '-' + i]; if (!q) continue;
    q.q = unglue(q.q); // «1في دائرة…» تصير «(1) في دائرة…»
    if (!unglue(d.head).startsWith(q.q.replace(/\s+/g, ' ').slice(0, 12))) throw new Error('ترتيب الأسئلة تغيّر عند ' + q.id + ': ' + q.q.slice(0, 30) + ' | ' + d.head);
    q.a = q.a.replace(/<div class="figbadge[^"]*">[^<]*<\/div>/g, ''); // زر محاكاة الملزمة لا يعمل هنا
    const atext = strip(q.a), inA = new Set();
    for (const m of q.a.matchAll(/<\/svg>\s*<\/div>\s*<span[^>]*>\s*الشكل\s*(?:<span[^>]*>)?\s*(\([^<]*)/g)) labels(m[1]).forEach((l) => { const k = resolve(d.ch, l, d.page); if (k) inA.add(k); });
    const fig = [], afig = [], miss = [];
    for (const l of cites(q.q)) { let k = resolve(d.ch, l, d.page); if (!k && ALIAS[d.ch + '-' + l]) k = d.ch + '-' + l; if (k) { if (!fig.includes(k)) fig.push(k); } else miss.push(l); }
    const add = (k) => { if (k && !fig.includes(k) && !afig.includes(k) && !inA.has(k)) afig.push(k); };
    for (const l of cites(atext)) add(resolve(d.ch, l, d.page));
    // شكل يجاور السؤال في الملزمة ولا يذكره نص: نقبله فقط إذا كانت كتلة السؤال لا تحوي غيره
    const rest = d.blk - q.q.length - (q.src ? q.src.length + 6 : 0) - atext.length - d.row.reduce((s, j) => s + figs[j].txt, 0);
    const tight = rest < 700; // الكتلة الأكبر من ذلك تضم محتوى آخر من الصفحة (مثل أسئلة الفصل)
    for (const j of d.row) { const k = figs[j].key; if (tight || cites(q.q + ' ' + atext).some((l) => resolve(d.ch, l, d.page) === k)) add(k); }
    for (const k of Q_FIGS[q.id] || []) { if (!fig.includes(k)) fig.push(k); const j = afig.indexOf(k); if (j >= 0) afig.splice(j, 1); }
    for (const k of A_FIGS[q.id] || []) if (!fig.includes(k) && !afig.includes(k)) afig.push(k);
    delete q.fig; delete q.afig; if (fig.length) { q.fig = fig; nf++; } if (afig.length) { q.afig = afig; na++; }
    fig.concat(afig).forEach((k) => need.add(k));
    if (fig.length || afig.length || miss.length || d.row.length) log.push(`${q.id} p${d.page} [${q.tag}] fig=${fig} afig=${afig} inA=${[...inA]} row=${d.row.map((j) => figs[j].key)} rest=${rest}/${d.blk}${tight ? '' : ' LOOSE'}${miss.length ? ' MISSING=' + miss : ''} :: ${q.q.slice(0, 70)}`);
  }
  // أسئلة الاختيار
  const mcqs = {}; let nm = 0;
  for (let ch = 1; ch <= 9; ch++) { const d = (mcqs[ch] = JSON.parse(fs.readFileSync(path.join(PHYS, 'content', `ch${ch}.json`), 'utf8'))); (d.mcq || []).forEach((q) => delete q.fig); }
  for (const [ch, a, b] of FIXES) for (const q of mcqs[ch].mcq) { q.q = q.q.split(a).join(b); if (q.why) q.why = q.why.split(a).join(b); q.o = q.o.map((t) => t.split(a).join(b)); }
  for (const [ch, head, key] of MCQ_FIGS) {
    const q = mcqs[ch].mcq.find((x) => x.q.startsWith(head)); if (!q) throw new Error('سؤال اختيار غير موجود: ' + head);
    if (!byKey[key]) throw new Error('شكل غير موجود: ' + key); q.fig = [key]; need.add(key); nm++;
  }
  // مسائل الوزاريات (content/wz): مفاتيح رسومها يضعها tools/build_wz.js (من tools/wz_figs.js): شكل من الملزمة برقمه، أو رسم مضاف في tools/figs-extra
  let nw = 0;
  for (let ch = 1; ch <= 9; ch++) {
    const f = path.join(PHYS, 'content', 'wz', `ch${ch}.json`); if (!fs.existsSync(f)) continue;
    for (const it of JSON.parse(fs.readFileSync(f, 'utf8')).items) { const ks = [].concat(it.fig || [], it.afig || []); if (ks.length) nw++; ks.forEach((k) => need.add(k)); }
  }
  console.log(`أشكال الملزمة ${figs.length} · أسئلة بنك معها شكل ${nf} · أجوبة معها شكل ${na} · اختيار ${nm} · مسائل وزارية معها رسم ${nw} · أشكال مستعملة ${need.size}`);
  if (REPORT) { console.log(log.join('\n')); return; }
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true }); let bytes = 0;
  for (const k of [...need].sort()) {
    const xf = path.join(EXTRA, k + '.svg'), src = byKey[ALIAS[k] || k]; if (!src && !fs.existsSync(xf)) throw new Error('شكل غير موجود: ' + k);
    let svg = src ? src.svg : fs.readFileSync(xf, 'utf8').trim(); if (ALIAS[k]) { const cap = 'الشكل (' + k.split('-').slice(1).join('-') + ')'; svg = svg.replace(/data-cap="[^"]*"/, `data-cap="${cap}"`).replace(/aria-label="[^"]*"/, `aria-label="${cap}"`); }
    fs.writeFileSync(path.join(OUT, k + '.svg'), svg); bytes += svg.length;
  }
  for (const ch in banks) { applyBank(banks[ch]); fs.writeFileSync(path.join(PHYS, 'content', 'bank', `ch${ch}.json`), JSON.stringify(banks[ch])); } // خيارات «اختر» بلا ما يكشف الجواب (bank_opts.js)
  for (const ch in mcqs) fs.writeFileSync(path.join(PHYS, 'content', `ch${ch}.json`), JSON.stringify(mcqs[ch]));
  console.log(`كُتب ${need.size} شكلاً (${Math.round(bytes / 1024)} KB) في ${path.relative(ROOT, OUT)}`);
})();
