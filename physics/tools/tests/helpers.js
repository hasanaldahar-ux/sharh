// أدوات مشتركة لفحوص الواجهة: قراءة المحتوى، حصر ما تحمّله الصفحة، الألوان والتباين، انتظار انتهاء الحركات، الخروج عن عرض الشاشة
const fs = require('fs'), path = require('path');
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
module.exports = { PHYS, J, only, hex, css, fontsReady, contrast, rest, overflow, PURPLE, GOLD, CREAM, TAGCOL, arN, norm };
