// رسوم مسائل الوزاريات في «كنز الفيزياء» (تدريب الوزاريات):
//   fig  = شكل الدائرة الذي يحيل إليه نص المسألة («كما في الشكل»)، يظهر مع السؤال
//   afig = المخطط الطوري أو الرسم الذي يطلبه النص، يظهر مع الحل
// الرسوم بأسلوب أشكال الملزمة (app/part1): أسلاك #2E1065، صفائح المتسعات #D61F4B، خط Georgia،
// والمخططات الطورية كالشكلين (31) و(32) في الفصل الثالث: محور عمودي، مثلث أصفر، الوتر بالوردي.
// الشكل الذي يذكر النص رقمه في الملزمة ((19-a) و(41) و(43)) يؤخذ من الملزمة نفسها ولا يُرسم هنا.
// يكتب tools/figs-extra/<الفصل>-xw<الصفحة>-<الرقم>.svg، ثم ينسخها tools/build_figs.js إلى content/figs.
// التشغيل: node physics/tools/wz_figs.js   |   --check يتحقق أن الملفات مطابقة ولا يكتب
// بعد أي تعديل هنا: node physics/tools/build_wz.js ثم node physics/tools/build_figs.js ثم node physics/tools/stamp.js
const fs = require('fs'), path = require('path');
const EXTRA = path.join(__dirname, 'figs-extra');
const INK = '#2E1065', RED = '#D61F4B', BG = '#FAF7FF', BLUE = '#1D4ED8', GREEN = '#0B7A4B', ROSE = '#C02672', AXIS = '#8B7FB8';
const r1 = (n) => +(+n).toFixed(1);

// «{X_L} − {X_C} = 30 Ω»: ما بين القوسين رمز (مائل إن طُلب) ودليله صغير تحت السطر، والباقي نص عادي
function fmt(s, sub, dy, italic) {
  let pend = false;
  return String(s).split(/(\{[^}]+\})/).filter(Boolean).map((p) => {
    const m = /^\{([^_}]+)(?:_([^}]+))?\}$/.exec(p); let o;
    if (m) { o = `<tspan${italic ? ' font-style="italic"' : ''}${pend ? ` dy="-${dy}"` : ''}>${m[1]}</tspan>` + (m[2] ? `<tspan font-size="${sub}" dy="${dy}">${m[2]}</tspan>` : ''); pend = !!m[2]; }
    else { o = pend ? `<tspan dy="-${dy}">${p}</tspan>` : p; pend = false; }
    return o;
  }).join('');
}
const open = (W, H, cap, paper) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="direction:ltr;${paper ? 'background:rgb(250, 247, 255);border-radius:12px' : 'overflow:visible'}" data-w="${W}" data-cap="${cap}" role="img" aria-label="${cap}"`;

/* ------------------------------ دوائر المتسعات (الفصل الأول) ------------------------------ */
// أجزاء الدائرة كما ترسمها الملزمة. المتسعة والبطارية على سلك أفقي، و v=true تديرهما لسلك عمودي (قطب البطارية الموجب إلى الأعلى)
const wire = (d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="1.4"/>`;
const cap = (x, y, v) => `<g transform="translate(${x} ${y})${v ? ' rotate(90)' : ''}"><rect x="-4" y="-8" width="8" height="16" fill="${BG}" stroke="none"/><path d="M-3 -8 V8 M3 -8 V8"/></g>`;
const caps = (l) => `<g stroke="${RED}" stroke-width="2.2">${l.map((c) => cap(...c)).join('')}</g>`;
const bat = (x, y, v) => `<g transform="translate(${x} ${y})${v ? ' rotate(90)' : ''}"><rect x="-4" y="-10" width="8" height="20" fill="${BG}"/><path d="M-3 -10 V10" stroke="${INK}" stroke-width="2"/><path d="M3 -5 V5" stroke="${INK}" stroke-width="3.2"/></g>`;
const dots = (l) => `<g fill="${RED}">${l.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g>`;
// نص: [x, y, النص, المحاذاة (m وسط، e نهاية), مائل]
const txt = (l, size = 9) => `<g font-family="Georgia, serif" font-size="${size}" font-weight="700" fill="${INK}">${l.map(([x, y, t, a, it]) => `<text x="${x}" y="${y}"${a === 'm' ? ' text-anchor="middle"' : a === 'e' ? ' text-anchor="end"' : ''}${it ? ' font-style="italic"' : ''}>${fmt(t, 7, 2)}</text>`).join('')}</g>`;
const svg = (W, H, capt, body) => open(W, H, capt, true) + '>\n' + body.join('\n') + '\n</svg>';

// بطارية إلى اليسار، فرع أوسط فيه متسعتان على التوالي، وفرع أيمن فيه متسعة موازية لهما (كالشكل 19-a في الملزمة)
function branchPair({ V, c1, c2, c3 }) {
  return svg(240, 128, 'شكل المسألة', [
    wire('M20 14 H225 V116 H20 Z M120 14 V116'), bat(20, 65, true), caps([[120, 42, true], [120, 90, true], [225, 65, true]]),
    txt([[8, 59, '+'], [8, 80, '−'], [34, 69, `ΔV=${V}V`], [132, 45, `{C_1}=${c1}μF`], [132, 93, `{C_2}=${c2}μF`], [213, 69, `{C_3}=${c3}μF`, 'e']]),
  ]);
}
// صندوق من فرعين متوازيين (العلوي فيه متسعة أو متسعتان على التوالي، والسفلي فيه متسعة)، وقد تليه متسعة على التوالي، والبطارية في الأسفل (كالشكل 41)
function box({ V, top, bottom, ser }) {
  const R = ser ? 235 : 185, W = R + 15, bx = ser ? 125 : 100, cs = [], ts = [];
  (top.length === 2 ? [72, 122] : [97]).forEach((x, i) => { cs.push([x, 24]); ts.push([x, 11, top[i], 'm']); });
  cs.push([97, 66]); ts.push([97, 86, bottom, 'm']);
  if (ser) { cs.push([195, 45]); ts.push([195, 32, ser, 'm']); }
  ts.push([bx - 13, 98, '+'], [bx + 8, 98, '−'], [bx, 129, `ΔV=${V}V`, 'm']);
  return svg(W, 132, 'شكل المسألة', [wire(`M45 24 H150 M45 66 H150 M45 24 V66 M150 24 V66 M15 45 H45 M150 45 H${R} V112 H15 V45`), bat(bx, 112), caps(cs), txt(ts)]);
}
// ثلاثة فروع متوازية بين النقطتين a و b: العلوي والسفلي في كل منهما متسعتان على التوالي، والأوسط متسعة واحدة
function threeBranches({ top, mid, bottom }) {
  const lab = (x, y, v) => [x, y - 12, v + 'μF', 'm'];
  return svg(250, 132, 'شكل المسألة', [
    wire('M40 28 H210 M40 66 H210 M40 104 H210 M40 28 V104 M210 28 V104 M16 66 H40 M210 66 H234'),
    caps([[95, 28], [155, 28], [125, 66], [95, 104], [155, 104]]), dots([[16, 66], [40, 66], [210, 66], [234, 66]]),
    txt([lab(95, 28, top[0]), lab(155, 28, top[1]), lab(125, 66, mid), lab(95, 104, bottom[0]), lab(155, 104, bottom[1]), [16, 58, 'a', 'm', true], [234, 58, 'b', 'm', true]]),
  ]);
}
// دائرة توالٍ: بطارية ومقاومة ومتسعة (كالشكل 40 بلا مفتاح)
function rcSeries({ V, R, C }) {
  return svg(230, 150, 'شكل المسألة', [
    wire('M40 20 H180 V85 L186 88 L174 94 L186 100 L174 106 L186 112 L180 115 V130 H40 Z'), bat(40, 65, true), caps([[180, 50, true]]),
    txt([[56, 60, '+'], [56, 77, '−'], [50, 96, `ΔV = ${V}V`], [166, 53, `C = ${C}μF`, 'e'], [168, 103, `R = ${R}Ω`, 'e']]),
  ]);
}
// ثلاث حالات: (a) المتسعتان على التوالي مع البطارية، (b) أعيد ربطهما والصفائح المتماثلة الشحنة معاً، (c) الصفائح المختلفة الشحنة معاً
// (a) في صف و(b) و(c) تحتها: الرسم بعرض الهاتف فتبقى كتابته مقروءة
function reconnect({ V, c1, c2 }) {
  const loop = (same) => [
    wire('M24 22 H98 V84 H24 Z'), caps([[24, 53, true], [98, 53, true]]),
    txt([[38, 56, '{C_1}'], [84, 56, '{C_2}', 'e'], [8, 49, '+'], [8, 64, '−'], [110, 49, same ? '+' : '−'], [110, 64, same ? '−' : '+']]),
  ].join('');
  const lbl = (x, y, t) => txt([[x, y, t, 'm']], 10.5);
  return svg(244, 232, '(a) قبل الفصل، (b) ربط الصفائح المتماثلة الشحنة، (c) ربط الصفائح المختلفة الشحنة', [
    `<g stroke="#C4B1EE" stroke-width="1"><path d="M8 122 H236"/><path d="M122 130 V224"/></g>`,
    '<g>' + wire('M52 30 H192 V96 H52 Z') + bat(52, 63, true) + caps([[98, 30], [150, 30]])
      + txt([[98, 17, `{C_1}=${c1}μF`, 'm'], [150, 17, `{C_2}=${c2}μF`, 'm'], [89, 47, '+'], [101, 47, '−'], [141, 47, '+'], [153, 47, '−'], [38, 57, '+'], [38, 75, '−'], [68, 66, `ΔV=${V}V`]]) + lbl(122, 113, '(a)') + '</g>',
    '<g transform="translate(0 122)">' + loop(true) + lbl(61, 103, '(b)') + '</g>',
    '<g transform="translate(122 122)">' + loop(false) + lbl(61, 103, '(c)') + '</g>',
  ]);
}
// رسم الربط المطلوب: (1) المتسعات الثلاث على التوازي مع المصدر، وتحته (2) على التوالي معه
function parallelAndSeries({ V, c, n = ['1', '2'] }) {
  const lbl = (x, y, t) => txt([[x, y, t, 'm']], 10.5);
  return svg(224, 240, `(${n[0]}) ربط التوازي: أكبر سعة مكافئة، (${n[1]}) ربط التوالي: أصغر سعة مكافئة`, [
    `<g stroke="#C4B1EE" stroke-width="1"><path d="M8 122 H216"/></g>`,
    '<g>' + wire('M20 16 H175 V92 H20 Z M75 16 V92 M125 16 V92') + bat(20, 54, true) + caps([[75, 54, true], [125, 54, true], [175, 54, true]])
      + txt([[6, 48, '+'], [6, 66, '−'], [34, 58, `${V}V`], [87, 58, c[0] + 'μF'], [137, 58, c[1] + 'μF'], [187, 58, c[2] + 'μF']]) + lbl(112, 112, `(${n[0]})`) + '</g>',
    '<g transform="translate(27 122)">' + wire('M20 28 H150 V92 H20 Z') + bat(20, 60, true) + caps([[55, 28], [85, 28], [115, 28]])
      + txt([[6, 54, '+'], [6, 72, '−'], [34, 64, `${V}V`], [55, 16, c[0] + 'μF', 'm'], [85, 16, c[1] + 'μF', 'm'], [115, 16, c[2] + 'μF', 'm']]) + lbl(85, 112, `(${n[1]})`) + '</g>',
  ]);
}

/* ------------------------------ المخططات الطورية (الفصل الثالث) ------------------------------ */
// kind: Z ممانعة (توالٍ)، V فولطيات (توالٍ)، I تيارات (توازٍ). h: الضلع الأفقي، v: الضلع العمودي (dir: 1 إلى الأعلى، -1 إلى الأسفل)، hyp: الوتر
// المثلث مرسوم بمقياس واحد وقيمه على أضلاعه. المحور العمودي يحمل الكميتين المتعاكستين (XL فوق و XC تحت) بقيمتيهما كما في أشكال الملزمة
// (المحور ليس بمقياس: المتجه الأزرق عليه هو المحصلة). only: دائرة ليس فيها إلا إحداهما (ملف بلا متسعة مثلاً)، فلا يُرسم المحور المعاكس
const KIND = { Z: { cap: 'المخطط الطوري للممانعة', up: '{X_L}', down: '{X_C}' }, V: { cap: 'المخطط الطوري للفولطيات', up: '{V_L}', down: '{V_C}' }, I: { cap: 'المخطط الطوري للتيارات', up: '{I_C}', down: '{I_L}' } };
const marks = () => '<defs>' + [['i', INK], ['b', BLUE], ['g', GREEN], ['r', ROSE]].map(([k, c]) => `<marker id="wzm-${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1 L9 5 L0 9 Z" fill="${c}"/></marker>`).join('') + '</defs>';
const arrow = (d, c, w, k) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" marker-end="url(#wzm-${k})"/>`;
const ptxt = (x, y, t, a, extra = '') => `<text x="${r1(x)}" y="${r1(y)}"${a === 'm' ? ' text-anchor="middle"' : a === 'e' ? ' text-anchor="end"' : ''}${extra}>${fmt(t, 8.4, 2.1, true)}</text>`;
const pgroup = (l) => `<g font-family="Georgia, serif" font-size="11" font-weight="700" fill="${INK}">${l.join('')}</g>`;
function phasor({ kind, h, v, hyp, dir, ends, only }) {
  const K = KIND[kind], a = h[1], b = v[1], c = hyp[1];
  if (Math.abs(a * a + b * b - c * c) > 1e-6 * c * c) throw new Error(`مخطط غير قائم: ${a}, ${b}, ${c}`);
  const s = 80 / Math.max(a, b), hl = r1(a * s), vl = r1(b * s), ox = 30, top = 12, reach = Math.max(vl + 16, 62), stub = only ? 0 : 34;
  const oy = dir > 0 ? top + reach : top + stub, yT = dir > 0 ? top : oy - stub, yB = dir > 0 ? oy + stub : oy + reach, H = r1(Math.max(yB, oy + 18) + 12);
  const cy = oy - dir * vl, ang = Math.atan2(vl, hl), deg = r1((ang * 180) / Math.PI), ux = Math.cos(ang), uy = -dir * Math.sin(ang);
  const mx = ox + hl / 2, my = oy - (dir * vl) / 2, off = dir > 0 ? -7 : 15, sh = ang < Math.PI / 4 ? -6 : 6, lx = mx + sh * ux, ly = my + sh * uy; // تسمية الوتر تُزاح قليلاً نحو طرفه الأوسع
  const W = Math.max(232, Math.ceil(ox + hl + 10 + v[0].replace(/[{}_]/g, '').length * 6.2 + 6)), [eu, ed] = ends || [K.up, K.down];
  const upAxis = dir > 0 || !only, downAxis = dir < 0 || !only;
  return open(W, H, K.cap, false) + ` data-tri="${a} ${b} ${c}">\n` + [
    marks(),
    `<polygon points="${ox},${oy} ${r1(ox + hl)},${oy} ${r1(ox + hl)},${r1(cy)}" fill="#FBEFA0"/>`,
    (upAxis ? arrow(`M${ox} ${oy} V${yT}`, INK, 1.3, 'i') : '') + (downAxis ? arrow(`M${ox} ${oy} V${yB}`, INK, 1.3, 'i') : ''),
    `<path d="M${ox} ${r1(cy)} H${r1(ox + hl)}" stroke="${AXIS}" stroke-width="0.9" stroke-dasharray="2 2"/>`,
    arrow(`M${ox} ${oy} V${r1(cy + dir * 3)}`, BLUE, 2, 'b') + arrow(`M${ox} ${oy} H${r1(ox + hl - 3)}`, BLUE, 2, 'b'),
    arrow(`M${r1(ox + hl)} ${oy} V${r1(cy + dir * 3)}`, GREEN, 1.6, 'g'),
    arrow(`M${ox} ${oy} L${r1(ox + hl - 3 * ux)} ${r1(cy - 3 * uy)}`, ROSE, 2.2, 'r'),
    `<path d="M${ox + 17} ${oy} A17 17 0 0 ${dir > 0 ? 0 : 1} ${r1(ox + 17 * ux)} ${r1(oy + 17 * uy)}" fill="none" stroke="${INK}" stroke-width="0.9"/>`,
    pgroup([
      upAxis ? ptxt(ox + 7, yT + 8, eu) : '', downAxis ? ptxt(ox + 7, yB - 1, ed) : '',
      ptxt(mx + 6, dir > 0 ? oy + 14 : oy - 6, h[0], 'm'), ptxt(ox + hl + 7, my + 4, v[0]),
      ptxt(lx, ly + off, hyp[0], 'm', ` transform="rotate(${r1(-dir * deg)} ${r1(lx)} ${r1(ly)})"`),
      ptxt(ox + 21 * Math.cos(ang / 2) + 2, oy - dir * 21 * Math.sin(ang / 2) + 4, 'φ', '', ' font-size="10"'),
    ]),
  ].join('\n') + '\n</svg>';
}
// الرنين: XL إلى الأعلى و XC إلى الأسفل متساويتان فتلغي إحداهما الأخرى، والممانعة تساوي المقاومة على المحور الأفقي (كالشكل 33-b)
function resonance({ R, X }) {
  const s = 64 / Math.max(R, X), hl = r1(R * s), vl = r1(X * s), ox = 30, top = 12, oy = r1(top + vl + 14), H = r1(oy + vl + 14 + 12);
  return open(232, H, 'المخطط الطوري للممانعة عند الرنين', false) + ` data-tri="${R} 0 ${R}">\n` + [
    marks(),
    arrow(`M${ox} ${oy} V${top}`, INK, 1.3, 'i') + arrow(`M${ox} ${oy} V${r1(oy + vl + 14)}`, INK, 1.3, 'i'),
    arrow(`M${ox} ${oy} V${r1(oy - vl + 3)}`, BLUE, 2, 'b') + arrow(`M${ox} ${oy} V${r1(oy + vl - 3)}`, BLUE, 2, 'b'),
    arrow(`M${ox} ${r1(oy + 2)} H${r1(ox + hl - 3)}`, BLUE, 2, 'b') + arrow(`M${ox} ${r1(oy - 2)} H${r1(ox + hl - 3)}`, ROSE, 2.2, 'r'),
    pgroup([ptxt(ox + 8, oy - vl + 10, `{X_L} = ${X} Ω`), ptxt(ox + 8, oy + vl - 4, `{X_C} = ${X} Ω`), ptxt(ox + 8, oy - 9, `{Z} = {R} = ${R} Ω`)]),
  ].join('\n') + '\n</svg>';
}
const dif = (x, y) => +Math.abs(x - y).toFixed(3);
// Zd(R, XL, XC, Z): مخطط ممانعة دائرة توالٍ (XC = null: ملف بلا متسعة). Id(IR, IC, IL, IT): مخطط تيارات دائرة توازٍ (IL = null: بلا محث)
const Zd = (R, XL, XC, Z, rName = 'R') => { const only = XC == null, X = only ? XL : dif(XL, XC), dir = only || XL > XC ? 1 : -1;
  return phasor({ kind: 'Z', dir, only, h: [`{${rName}} = ${R} Ω`, R], v: [only ? `{X_L} = ${XL} Ω` : dir > 0 ? `{X_L} − {X_C} = ${X} Ω` : `{X_C} − {X_L} = ${X} Ω`, X], hyp: [`{Z} = ${Z} Ω`, Z], ends: only ? null : [`{X_L} = ${XL} Ω`, `{X_C} = ${XC} Ω`] }); };
const Id = (IR, IC, IL, IT) => { const only = IL == null, D = only ? IC : dif(IC, IL), dir = only || IC > IL ? 1 : -1;
  return phasor({ kind: 'I', dir, only, h: [`{I_R} = ${IR} A`, IR], v: [only ? `{I_C} = ${IC} A` : dir > 0 ? `{I_C} − {I_L} = ${D} A` : `{I_L} − {I_C} = ${D} A`, D], hyp: [`{I_T} = ${IT} A`, IT], ends: only ? null : [`{I_C} = ${IC} A`, `{I_L} = ${IL} A`] }); };

/* ------------------------------ ربط الرسوم بالمسائل ------------------------------ */
// معرّف المسألة (كما في content/wz) -> ما يُرسم لها. book: مفتاح شكل من الملزمة نفسها
const Q = { // مع نص المسألة
  'w1-24-1': () => box({ V: 24, top: ['{C_1}=9μF', '{C_2}=18μF'], bottom: '{C_3}=4μF' }),
  'w1-39-1': () => reconnect({ V: 90, c1: 6, c2: 3 }),
  'w1-42-0': () => reconnect({ V: 75, c1: 8, c2: 2 }),
  'w1-44-0': { book: '1-19-a' }, 'w1-44-1': { book: '1-41' }, 'w1-45-0': { book: '1-43' },
  'w1-46-0': () => branchPair({ V: 40, c1: 6, c2: 3, c3: 2 }),
  'w1-46-1': () => box({ V: 90, top: ['{C_1}=80μF'], bottom: '{C_2}=40μF', ser: '{C_3}=60μF' }),
  'w1-47-0': () => box({ V: 24, top: ['{C_1}=3μF', '{C_2}=6μF'], bottom: '{C_3}=16μF', ser: '{C_4}=9μF' }),
  'w1-47-1': () => threeBranches({ top: [6, 12], mid: 2, bottom: [9, 18] }),
  'w1-48-0': () => threeBranches({ top: [24, 12], mid: 5, bottom: [3, 6] }),
  'w1-53-0': () => rcSeries({ V: 20, R: 25, C: 80 }),
};
const A = { // مع الحل
  'w1-39-0': () => parallelAndSeries({ V: 6, c: [6, 9, 18], n: ['a', 'b'] }),
  'w1-41-0': () => parallelAndSeries({ V: 6, c: [8, 12, 24] }),
  'w3-12-0': () => Zd(4, 3, null, 5), 'w3-14-0': () => Zd(40, 50, 80, 50, 'R_T'), 'w3-15-1': () => Zd(40, 120, 90, 50), 'w3-16-1': () => Zd(60, 80, null, 100),
  'w3-18-1': () => Zd(60, 100, 20, 100, 'R_T'), 'w3-19-0': () => Zd(30, 10, 50, 50), 'w3-19-1': () => Zd(6, 18, 10, 10), 'w3-20-0': () => Zd(15, 40, 20, 25), 'w3-21-0': () => Zd(30, 20, 60, 50),
  'w3-22-1': () => phasor({ kind: 'V', dir: 1, h: ['{V_R} = 80 V', 80], v: ['{V_L} − {V_C} = 60 V', 60], hyp: ['{V_T} = 100 V', 100], ends: ['{V_L} = 80 V', '{V_C} = 20 V'] }),
  'w3-30-1': () => resonance({ R: 150, X: 200 }), 'w3-33-1': () => resonance({ R: 150, X: 100 }),
  'w3-40-0': () => Id(3, 8, 12, 5), 'w3-41-0': () => Id(0.8, 0.4, 1, 1), 'w3-42-1': () => Id(4, 3, null, 5), 'w3-43-1': () => Id(3, 8, 12, 5), 'w3-44-1': () => Id(3, 8, 12, 5),
  'w3-45-0': () => Id(4, 5, 2, 5), 'w3-45-1': () => Id(3, 12, 8, 5), 'w3-46-0': () => Id(8, 16, 10, 10), 'w3-47-0': () => Id(3, 6, 2, 5), 'w3-47-1': () => Id(3, 6, 10, 5), 'w3-48-0': () => Id(6, 4, 12, 10),
  'w3-48-1': () => Id(4, 3, null, 5), 'w3-49-0': () => Id(4, 3, null, 5), 'w3-49-1': () => Id(4, 3, null, 5),
};
const keyOf = (id) => id.replace(/^w(\d)-/, '$1-xw'); // w1-24-1 -> 1-xw24-1
// FIGS: معرّف المسألة -> { fig: [مفاتيح] } أو { afig: [مفاتيح] } (يقرؤه tools/build_wz.js)
const FIGS = {};
for (const [map, f] of [[Q, 'fig'], [A, 'afig']]) for (const id in map) (FIGS[id] = FIGS[id] || {})[f] = [map[id].book || keyOf(id)];
// draw: مفتاح الرسم -> نص SVG لكل ما يُرسم هنا
function draw() { const out = {}; for (const map of [Q, A]) for (const id in map) if (typeof map[id] === 'function') out[keyOf(id)] = map[id]() + '\n'; return out; }

module.exports = { FIGS, draw };
if (require.main === module) {
  const d = draw(), check = process.argv.includes('--check'); let stale = 0;
  fs.mkdirSync(EXTRA, { recursive: true });
  for (const k in d) { const f = path.join(EXTRA, k + '.svg'); if (fs.existsSync(f) && fs.readFileSync(f, 'utf8') === d[k]) continue; stale++; if (!check) fs.writeFileSync(f, d[k]); }
  for (const f of fs.readdirSync(EXTRA)) if (/-xw/.test(f) && !d[f.replace(/\.svg$/, '')]) { stale++; if (!check) fs.unlinkSync(path.join(EXTRA, f)); }
  console.log(`رسوم مسائل الوزاريات: ${Object.keys(d).length} رسماً${check ? '' : ' · كُتب ' + stale} في ${path.relative(process.cwd(), EXTRA)}`);
  if (check && stale) { console.error(stale + ' ملف غير مطابق: شغّل node physics/tools/wz_figs.js'); process.exit(1); }
}
