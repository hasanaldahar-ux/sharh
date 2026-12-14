// «منصة الفيزياء» على الإنترنت: أدوات الانتشار عبر الطلاب
//  - رابط الدعوة: ?ref=<رمز الطالب>  يُحفظ عند أول فتح، ويُرسل مع التسجيل فيعرف الأستاذ مَن دعا مَن
//  - بطاقة النتيجة: صورة فيها الدرجة وشعار الأستاذ ورمز QR للمنصة، يشاركها الطالب إن شاء
//  - «تحدَّ صديقك»: رابط فيه سؤال واحد، يفتحه الصديق ويجيب بلا تسجيل
// لا يُنشر شيء تلقائياً: كل مشاركة بضغطة من الطالب، واسمه لا يظهر على البطاقة إلا إذا اختار ذلك.
(function () {
  const A = window.API, C = window.PLATFORM_CONFIG || {};
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ar = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
  const GOVS = ["بغداد", "البصرة", "نينوى", "أربيل", "النجف", "كربلاء", "بابل", "ذي قار", "ميسان", "واسط", "الديوانية", "المثنى", "الأنبار", "صلاح الدين", "ديالى", "كركوك", "السليمانية", "دهوك", "حلبجة", "خارج العراق"];
  // الأقضية وأبرز النواحي والمناطق لكل محافظة (اختيارية في التسجيل، ومعها «منطقة أخرى»)
  const AREAS = {
    "بغداد": "الرصافة، الأعظمية، الكرخ، الكاظمية، المنصور، الكرادة، مدينة الصدر، بغداد الجديدة، الشعب، الدورة، الشعلة، الحرية، المحمودية، اليوسفية، اللطيفية، أبو غريب، الطارمية، التاجي، المدائن، الحسينية، النهروان، الراشدية",
    "البصرة": "مركز البصرة، الزبير، أبو الخصيب، شط العرب، الفاو، القرنة، المدينة، الدير، الهارثة، سفوان، أم قصر، النشوة، الثغر، عز الدين سليم",
    "نينوى": "الموصل، تلعفر، سنجار، الحمدانية، تلكيف، الشيخان، الحضر، البعاج، القيارة، حمام العليل، ربيعة، زمار، بعشيقة، برطلة",
    "أربيل": "أربيل، شقلاوة، سوران، كويسنجق، مخمور، ميركسور، جومان، خبات، رواندوز، عينكاوة",
    "النجف": "النجف، الكوفة، المناذرة، المشخاب، الحيرة، الحرية، العباسية، القادسية، الشبكة",
    "كربلاء": "كربلاء، الهندية، عين التمر، الحسينية، الحر، الجدول الغربي، الخيرات",
    "بابل": "الحلة، المسيب، المحاويل، الهاشمية، الإسكندرية، القاسم، المدحتية، الكفل، النيل، جبلة، الشوملي، أبو غرق، جرف النصر، الإمام",
    "ذي قار": "الناصرية، الشطرة، الرفاعي، سوق الشيوخ، الجبايش، قلعة سكر، الغراف، الدواية، النصر، الإصلاح، البطحاء، الفجر، سيد دخيل، الفهود، العكيكة",
    "ميسان": "العمارة، المجر الكبير، علي الغربي، قلعة صالح، الميمونة، الكحلاء، المشرح، علي الشرقي، العزير، الخير",
    "واسط": "الكوت، الصويرة، الحي، النعمانية، العزيزية، بدرة، الموفقية، الزبيدية، الأحرار، شيخ سعد، جصان، الدبوني، واسط",
    "الديوانية": "الديوانية، الشامية، عفك، الحمزة، الدغارة، الشافعية، الصلاحية، غماس، السنية، نفر، المهناوية، الشنافية، سومر",
    "المثنى": "السماوة، الرميثة، الخضر، الوركاء، السلمان، النجمي، الهلال، المجد، الدراجي، بصية",
    "الأنبار": "الرمادي، الفلوجة، هيت، حديثة، القائم، عنه، راوة، الرطبة، الكرمة، العامرية، الخالدية، البغدادي، الحبانية، الصقلاوية",
    "صلاح الدين": "تكريت، سامراء، بيجي، بلد، الدجيل، الدور، الشرقاط، طوزخورماتو، العلم، الضلوعية، يثرب، الإسحاقي، آمرلي، سليمان بيك، العوجة",
    "ديالى": "بعقوبة، المقدادية، الخالص، بلدروز، خانقين، كفري، جلولاء، السعدية، مندلي، قزانية، هبهب، العظيم، بني سعد، كنعان، أبي صيدا، المنصورية",
    "كركوك": "كركوك، الحويجة، داقوق، الدبس، الرياض، الزاب، العباسي، ليلان، تازة، الملتقى، الرشاد، يايجي",
    "السليمانية": "السليمانية، رانية، بنجوين، دوكان، جمجمال، دربندخان، كلار، شهرزور، شاربازير، بشدر، ماوت، سيد صادق، قرداغ، بازيان",
    "دهوك": "دهوك، زاخو، العمادية، سميل، الشيخان، عقرة، بردرش، فايدة",
    "حلبجة": "حلبجة، سيروان، خورمال، بيارة",
    "خارج العراق": "",
  };
  const areasOf = (g) => (AREAS[g] ? AREAS[g].split("، ") : []);
  const SRCS = ["card", "challenge", "room", "invite", "qr", "umaraa"];
  const base = () => C.siteUrl || location.origin + location.pathname;
  const ls = { get: (k) => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };

  /* ---------- من أين جاء الزائر: يُحفظ أول مصدر فقط ---------- */
  (function capture() {
    const q = new URLSearchParams(location.search + "&" + (location.hash.split("?")[1] || ""));
    const ref = (q.get("ref") || "").toLowerCase().replace(/[^0-9a-z]/g, "").slice(0, 12);
    let src = q.get("src") || ""; if (/[?&]sso=/.test(location.search)) src = "umaraa"; else if (!SRCS.includes(src)) src = ref ? "invite" : /^#\/c\//.test(location.hash) ? "challenge" : "";
    if (ref && !ls.get("phys-ref")) ls.set("phys-ref", ref);
    if (src && !ls.get("phys-src")) ls.set("phys-src", src);
    // عدّاد زيارات يومي بلا أسماء (مرة لكل فتح للمتصفح)
    try { if (A.visit && !sessionStorage.getItem("phys-v")) { sessionStorage.setItem("phys-v", "1"); A.visit(src || "direct"); } } catch (e) {}
  })();
  const signupExtra = () => ({ ref: ls.get("phys-ref"), src: ls.get("phys-src") });

  const myRef = () => { const u = A.user && A.user(); return (u && u.kind !== "teacher" && u.ref) || ""; };
  const link = (src, hash) => { const r = myRef(), q = []; if (r) q.push("ref=" + r); if (src) q.push("src=" + src); return base() + (q.length ? "?" + q.join("&") : "") + (hash || ""); };
  const firstName = () => { const u = A.user && A.user(); return u && u.kind !== "teacher" && u.name ? String(u.name).trim().split(/\s+/)[0] : ""; };

  /* ---------- ورقة المشاركة (تظهر من الأسفل) ---------- */
  function sheet(html) {
    const ov = document.createElement("div"); ov.className = "gsheet"; ov.innerHTML = `<div class="gbox" role="dialog" aria-modal="true">${html}<button class="btn ghost block gx" type="button">إغلاق</button></div>`;
    document.body.appendChild(ov); const close = () => ov.remove();
    ov.addEventListener("click", (e) => { if (e.target === ov || e.target.closest(".gx")) close(); });
    return ov;
  }
  async function copy(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { const x = document.createElement("textarea"); x.value = t; document.body.appendChild(x); x.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (_) {} x.remove(); return ok; } }
  const toast = (m) => { const t = document.getElementById("toast"); if (!t) return; t.textContent = m; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => (t.hidden = true), 3000); };
  async function shareText(text, url) {
    if (navigator.share) { try { await navigator.share({ text, url }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
    if (await copy(text + "\n" + url)) toast("نُسخ الرابط، الصقه في أي تطبيق");
  }
  const waLink = (text, url) => "https://wa.me/?text=" + encodeURIComponent(text + "\n" + url);

  /* ---------- رمز QR ---------- */
  const loadQR = () => window.qrcode ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = window.VQ ? window.VQ("lib/qrcode.js") : "lib/qrcode.js"; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  function drawQR(ctx, text, x, y, size) { // مربع أبيض بهامش هادئ حول الرمز ليُقرأ بسهولة، ووحدات بأبعاد صحيحة لتبقى الحواف حادة
    const q = window.qrcode(0, "M"); q.addData(text); q.make(); const n = q.getModuleCount(), m = Math.max(1, Math.floor((size - 16) / n)), o = Math.floor((size - m * n) / 2);
    ctx.fillStyle = "#fff"; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, size, size, 12); else ctx.rect(x, y, size, size); ctx.fill(); ctx.fillStyle = "#2E1065";
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) ctx.fillRect(x + o + c * m, y + o + r * m, m, m);
  }
  const img = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

  /* ---------- أساس بطاقات الستوري (١٠٨٠×١٩٢٠): الخلفية البنفسجية وأدوات الرسم ---------- */
  // في الستوري يغطي شريط التطبيق أعلى الصورة وأسفلها (نحو ٢٥٠ بكسل)، فلا نضع فيهما شيئاً مهماً
  async function cardBase() {
    await loadQR();
    try { await Promise.all(['700 80px "El Messiri"', '800 60px "Cairo"', '700 40px "Cairo"', '600 40px "Cairo"'].map((f) => document.fonts.load(f, "كنز الفيزياء ٠١٢ abc"))); } catch (e) {}
    const W = 1080, H = 1920, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const g = cv.getContext("2d");
    g.direction = "rtl"; g.textAlign = "center";
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, "#2E1065"); bg.addColorStop(0.65, "#5B21B6"); bg.addColorStop(1, "#7C3AED");
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    // زخرفة خفيفة
    g.globalAlpha = 0.08; g.strokeStyle = "#fff"; g.lineWidth = 3;
    for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(W * 0.88, 200, 120 + i * 75, 0, Math.PI * 2); g.stroke(); }
    for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(W * 0.1, H - 160, 90 + i * 70, 0, Math.PI * 2); g.stroke(); }
    g.globalAlpha = 1;
    // يصغّر الخط حتى يدخل النص في العرض المتاح
    const fit = (t, font, size, max) => { let s = size; g.font = font.replace("%", s); while (g.measureText(t).width > max && s > 20) { s -= 2; g.font = font.replace("%", s); } };
    const rr = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
    // شعار في دائرة بيضاء بإطار ذهبي
    const [d, u] = await Promise.all([img("dahr-256.png"), img("umaraa-256.png")]);
    const logo = (im, cx, cy, r) => { g.save(); g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = "#fff"; g.fill(); g.lineWidth = Math.max(4, r / 14); g.strokeStyle = "#F5A623"; g.stroke(); g.clip(); const k = r * 0.89; if (im) g.drawImage(im, cx - k, cy - k, 2 * k, 2 * k); g.restore(); };
    return { W, H, cv, g, fit, rr, logo, dahr: d, umaraa: u };
  }

  /* ---------- بطاقة النتيجة وبطاقة الدعوة ---------- */
  async function drawCard(o, withName) {
    const { W, cv, g, fit, rr, logo, dahr, umaraa } = await cardBase();
    logo(dahr, W / 2 + 102, 345, 84); logo(umaraa, W / 2 - 102, 345, 84);
    g.fillStyle = "#fff"; g.font = '700 86px "El Messiri", "Cairo", sans-serif'; g.fillText("كنز الفيزياء", W / 2, 532);
    g.fillStyle = "#FCD34D"; g.font = '600 37px "Cairo", sans-serif'; g.fillText("أ. عبد الحسن الدهر · السادس العلمي", W / 2, 590);
    // اللوحة البيضاء
    rr(80, 630, W - 160, 610, 40); g.fillStyle = "#fff"; g.fill();
    if (o.invite) {
      g.fillStyle = "#2E1065"; g.font = '700 84px "El Messiri", "Cairo", sans-serif'; g.fillText("ادرس الفيزياء معي", W / 2, 768);
      g.fillStyle = "#5B4E7A"; g.font = '600 38px "Cairo", sans-serif'; g.fillText("على منصة الأستاذ عبد الحسن الدهر", W / 2, 838);
      ["شرح تفاعلي لكل فصول السادس العلمي", "مختبرات ومحاكاة للتجارب", "اختبارات وامتحانات بتصحيح فوري"].forEach((t, i) => {
        const y = 940 + i * 80, cx = W - 160, cy = y - 14;
        g.fillStyle = "#15803D"; g.beginPath(); g.arc(cx, cy, 23, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#fff"; g.lineWidth = 6; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(cx - 11, cy); g.lineTo(cx - 3, cy + 8); g.lineTo(cx + 11, cy - 8); g.stroke();
        g.textAlign = "right"; g.fillStyle = "#1E1533"; fit(t, '700 %px "Cairo", sans-serif', 41, 660); g.fillText(t, W - 205, y);
      });
      g.textAlign = "center"; rr(W / 2 - 220, 1142, 440, 70, 35); g.fillStyle = "#F5A623"; g.fill();
      g.fillStyle = "#2E1065"; g.font = '800 40px "Cairo", sans-serif'; g.fillText("مجاناً بالكامل", W / 2, 1191);
    } else {
      g.fillStyle = "#5B4E7A"; fit(o.title, '600 %px "Cairo", sans-serif', 39, 840); g.fillText(o.title, W / 2, 715);
      const pct = Math.max(0, Math.min(100, Math.round(o.pct)));
      // حلقة النسبة
      const cx = W / 2, cy = 935, R = 160; g.lineWidth = 34; g.lineCap = "round";
      g.strokeStyle = "#EDE7FB"; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = pct >= 90 ? "#15803D" : pct >= 60 ? "#F5A623" : "#7C3AED"; g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * pct) / 100); g.stroke();
      g.fillStyle = "#2E1065"; g.font = '800 112px "Cairo", sans-serif'; g.fillText(ar(pct) + "٪", cx, cy + 39);
      g.fillStyle = "#1E1533"; fit(o.line || "", '700 %px "Cairo", sans-serif', 43, 840); g.fillText(o.line || "", W / 2, 1188);
    }
    // اسم الطالب والأيام المتتالية: في بطاقة النتيجة فقط (صورة الدعوة بلا اسم)
    const nameT = !o.invite && withName && firstName() ? "بطل اليوم: " + firstName() : "", stk = o.streak > 1;
    let y = 1325; g.textAlign = "center"; g.fillStyle = "#fff";
    if (nameT) { fit(nameT, '700 %px "El Messiri", "Cairo", sans-serif', 54, 900); g.fillText(nameT, W / 2, y); y += 64; }
    if (stk) { g.fillStyle = "#FCD34D"; g.font = '700 38px "Cairo", sans-serif'; g.fillText("🔥 " + ar(o.streak) + " أيام متتالية من الدراسة", W / 2, y); }
    // رمز QR والدعوة: إن لم يُكتب سطر فوقه اقترب المربع من اللوحة حتى لا يبقى فراغ
    const by = nameT || stk ? 1430 : 1340;
    rr(80, by, W - 160, 200, 30); g.fillStyle = "rgba(255,255,255,.14)"; g.fill();
    drawQR(g, link(o.invite ? "invite" : "card"), 100, by + 15, 170);
    const cta = o.invite ? "ادخل من رابطي وابدأ الآن" : "تكَدر تجيب أعلى؟ جرّب نفسك";
    g.textAlign = "right"; g.fillStyle = "#fff"; fit(cta, '700 %px "Cairo", sans-serif', 45, 640); g.fillText(cta, W - 108, by + 73);
    g.fillStyle = "#FCD34D"; g.font = '600 31px "Cairo", sans-serif'; g.fillText("امسح الرمز وادخل المنصة مجاناً", W - 108, by + 130);
    g.direction = "ltr"; g.textAlign = "right"; g.fillStyle = "rgba(255,255,255,.8)"; g.font = '600 28px "Cairo", sans-serif'; g.fillText(SITE(), W - 108, by + 174);
    return cv;
  }
  const SITE = () => base().replace(/^https?:\/\//, "").replace(/\/$/, "");

  /* ---------- «تحدَّ صديقك»: الرابط ---------- */
  // السؤال من محتوى المنصة يُرسل برابط قصير: رقم الفصل وبصمة نص السؤال (فيُقرأ رمز QR بسهولة)، والصديق يقرؤه من محتوى الفصل.
  // وسؤال ليس من المحتوى (وصل برابط قديم) يُحمل كاملاً في الرابط كما كان.
  const b64e = (s) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const b64d = (s) => decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))));
  const qhash = (t) => { let h = 0x811c9dc5; t = String(t).replace(/\s+/g, " ").trim(); for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); };
  function decode(s) {
    // الرابط القصير: ~ ثم رقم الفصل، ثم ١ إن أجاب المتحدّي صح، ثم بصمة السؤال، ثم (.اسم المتحدّي) إن شاء
    const m = /^~([1-9])([01])([0-9a-z]{1,7})(?:\.([\w-]{1,60}))?$/.exec(s || "");
    if (m) { let n = ""; try { n = m[4] ? b64d(m[4]) : ""; } catch (e) {} return { short: 1, ch: +m[1], r: +m[2], h: m[3], n: String(n).slice(0, 30) }; }
    try { const o = JSON.parse(b64d(s)); if (!o || typeof o.q !== "string" || !Array.isArray(o.o) || o.o.length < 2 || o.o.length > 6 || !(o.a >= 0 && o.a < o.o.length)) return null;
      // f: مفاتيح رسوم السؤال (ملفات content/figs)، لا يُقبل منها إلا ما كان بصيغة المفتاح تماماً
      const fig = (Array.isArray(o.f) ? o.f : []).filter((k) => typeof k === "string" && /^[1-9]-[\w~-]{1,16}$/.test(k)).slice(0, 3);
      return { q: o.q.slice(0, 600), o: o.o.map((x) => String(x).slice(0, 200)), a: +o.a, why: String(o.w || "").slice(0, 600), n: String(o.n || "").slice(0, 30), r: o.r ? 1 : 0, ch: +o.c || 0, fig }; }
    catch (e) { return null; }
  }
  function challengeLink(q, ch, right, n) { // q._c: فصل السؤال إن كان من محتوى المنصة
    const p = q._c >= 1 && q._c <= 9 ? "~" + q._c + (right ? 1 : 0) + qhash(q.q) + (n ? "." + b64e(n) : "")
      : b64e(JSON.stringify({ q: q.q, o: q.o, a: q.a, w: q.why || "", n, r: right ? 1 : 0, c: ch, ...(q.fig && q.fig.length ? { f: q.fig } : {}) }));
    return link("challenge", "#/c/" + p);
  }

  // خيارات هي تسميات أشكال فقط ((a)…(d) أو «الشكل a»…): تُعرض صفاً واحداً بترتيبها، على البطاقة وفي صفحات الأسئلة (app.js)
  const rowOpts = (opts) => Array.isArray(opts) && opts.length > 1 && opts.every((o) => /^(?:الشكل\s*)?\(?[a-f]\)?$/i.test(String(o).trim()));

  /* ---------- بطاقة التحدي: السؤال وخياراته على ورقة بهوية الملزمة ---------- */
  const ORD = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع"];
  // يقسم النص أسطراً لا تتجاوز العرض
  const wrapText = (g, text, maxW) => { const out = []; let line = ""; for (const w of String(text).replace(/\s+/g, " ").trim().split(" ")) { const t = line ? line + " " + w : w; if (line && g.measureText(t).width > maxW) { out.push(line); line = w; } else line = t; } if (line) out.push(line); return out; };
  // رسم السؤال (SVG من أشكال الملزمة، يجلبه app.js ويتحقق منه) صورةً تُرسم على البطاقة
  async function figImage(k) {
    try { let s = await (window.GROW.figSvg ? window.GROW.figSvg(k) : ""); if (!s) return null;
      const open = s.slice(0, s.indexOf(">")), p = ((/viewBox="([^"]+)"/.exec(open) || [])[1] || "").split(/[\s,]+/).map(Number); if (!(p[2] > 0 && p[3] > 0)) return null;
      // الصورة تحتاج مقاساً صريحاً لتُرسم حادّة بدقة البطاقة
      s = "<svg" + open.slice(4).replace(/\s(?:width|height)="[^"]*"/g, "") + ` width="${Math.round(p[2] * 3)}" height="${Math.round(p[3] * 3)}"` + s.slice(open.length);
      const im = await img("data:image/svg+xml;charset=utf-8," + encodeURIComponent(s)); return im ? { im, ar: p[2] / p[3] } : null;
    } catch (e) { return null; }
  }
  async function challengeCard(q, ch, right, named) {
    const { W, cv, g, fit, rr, logo, dahr, umaraa } = await cardBase(), F = '"Cairo", sans-serif', FH = '"El Messiri", "Cairo", sans-serif';
    const name = named ? firstName() : "", url = challengeLink(q, ch, right, name);
    const figs = (await Promise.all((Array.isArray(q.fig) ? q.fig : []).slice(0, 2).map(figImage))).filter(Boolean);
    // الورقة: ترويسة (الشعاران واسم المنصة) ثم شريط العنوان ثم السؤال. تحتها مربع التحدي ورمز QR. الكل داخل المنطقة الآمنة للستوري
    const PX = 60, PW = W - 2 * PX, PAD = 40, IW = PW - 2 * PAD, R = W - PX - PAD, HEAD = 150, BAND = 84, TOP = 262, BOT = 1670, BLOCK = 196, GAP = 24, MAXP = BOT - TOP - BLOCK - GAP;
    const opts = q.o.slice(0, 6).map((o) => String(o));
    const row = rowOpts(opts); // الخيارات تسميات أشكال: تُرسم صفاً واحداً بلا حرف بجانبها
    const plan = (s, figMax) => { // مقاسات تتبع المعامل s: يصغر الخط حتى تسع الورقةُ السؤالَ وخياراته
      const qf = Math.round(46 * s), of = Math.max(24, Math.round(38 * s)), qlh = Math.round(qf * 1.55), olh = Math.round(of * 1.5), pad = Math.round(34 * s), gap = Math.round(20 * s), opv = Math.round(13 * s), og = Math.round(12 * s), tag = Math.round(30 * s), th = tag + 22;
      g.font = `800 ${qf}px ${F}`; const ql = wrapText(g, q.q, IW - 30);
      g.font = `700 ${of}px ${F}`; const ol = opts.map((o) => wrapText(g, o, IW - olh - 54));
      const fh = figs.map((f) => Math.round(Math.min(figMax * s, (IW - 60) / f.ar))), oh = ol.map((l) => l.length * olh + 2 * opv);
      const optsH = row ? olh + 2 * opv : oh.reduce((a, x) => a + x, 0) + (oh.length - 1) * og;
      const h = HEAD + BAND + pad + th + Math.round(10 * s) + ql.length * qlh + fh.reduce((a, x) => a + gap + x + 20, 0) + gap + optsH + pad;
      return { s, qf, of, qlh, olh, pad, gap, opv, og, tag, th, ql, ol, fh, oh, h };
    };
    let P; for (const s of [1, 0.92, 0.85, 0.78, 0.72, 0.66, 0.63]) { P = plan(s, 310); if (P.h <= MAXP) break; }
    for (let fm = 260; P.h > MAXP && figs.length && fm >= 140; fm -= 40) P = plan(0.63, fm); // سؤال طويل برسم: يصغر الرسم قليلاً
    const y0 = TOP + Math.max(0, Math.round((MAXP - P.h) / 2));
    rr(PX, y0, PW, P.h, 36); g.fillStyle = "#fff"; g.fill();
    // ترويسة الورقة
    logo(dahr, R - 52, y0 + 76, 52); logo(umaraa, R - 52 - 118, y0 + 76, 52);
    g.textAlign = "right"; g.fillStyle = "#2E1065"; g.font = `700 60px ${FH}`; g.fillText("كنز الفيزياء", R - 244, y0 + 78);
    g.fillStyle = "#A16207"; g.font = `600 28px ${F}`; g.fillText("أ. عبد الحسن الدهر · السادس العلمي", R - 244, y0 + 122);
    // شريط العنوان البنفسجي وتحته الخط الذهبي (كعنوان القسم في الملزمة)
    const by = y0 + HEAD, bd = g.createLinearGradient(PX + PW, 0, PX, 0); bd.addColorStop(0, "#2E1065"); bd.addColorStop(0.7, "#5B21B6"); bd.addColorStop(1, "#7C3AED");
    g.fillStyle = bd; g.fillRect(PX, by, PW, BAND - 6); g.fillStyle = "#F5A623"; g.fillRect(PX, by + BAND - 6, PW, 6);
    g.fillStyle = "#fff"; g.font = `700 42px ${FH}`; g.fillText("سؤال التحدي", R, by + 53);
    if (ORD[ch - 1]) { g.textAlign = "left"; g.fillStyle = "#FCD34D"; g.font = `700 30px ${F}`; g.fillText("الفصل " + ORD[ch - 1], PX + PAD, by + 50); }
    // السؤال: شارة «اختر» والشريط الجانبي بلونها، كما تُكتب أسئلة الاختيار في الملزمة
    let y = by + BAND + P.pad; const qTop = y;
    g.font = `700 ${P.tag}px ${FH}`; const tw = Math.round(g.measureText("اختر").width) + 40;
    rr(R - 30 - tw, y, tw, P.th, 12); g.fillStyle = "#7C3AED"; g.fill();
    g.textAlign = "center"; g.fillStyle = "#fff"; g.fillText("اختر", R - 30 - tw / 2, y + P.th / 2 + Math.round(P.tag * 0.34));
    y += P.th + Math.round(10 * P.s);
    g.textAlign = "right"; g.fillStyle = "#2E1065"; g.font = `800 ${P.qf}px ${F}`;
    P.ql.forEach((l, i) => g.fillText(l, R - 30, y + i * P.qlh + Math.round(P.qlh * 0.72)));
    y += P.ql.length * P.qlh;
    rr(R - 8, qTop, 8, y - qTop, 4); g.fillStyle = "#7C3AED"; g.fill();
    figs.forEach((f, i) => { const h = P.fh[i], w = Math.round(h * f.ar), x = Math.round(PX + (PW - w) / 2); y += P.gap;
      rr(x - 10, y, w + 20, h + 20, 14); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = "#E4DAF7"; g.lineWidth = 2; g.stroke(); g.drawImage(f.im, x, y + 10, w, h); y += h + 20; });
    y += P.gap;
    // الخيارات بحروفها، كلها بشكل واحد: البطاقة لا تكشف الجواب
    if (row) { const n = opts.length, bw = (IW - (n - 1) * 14) / n, h = P.olh + 2 * P.opv;
      opts.forEach((o, i) => { const x = R - (i + 1) * bw - i * 14; rr(x, y, bw, h, 16); g.fillStyle = "#FAF7FF"; g.fill(); g.strokeStyle = "#E4DAF7"; g.lineWidth = 2; g.stroke();
        g.textAlign = "center"; g.fillStyle = "#1E1533"; g.font = `700 ${P.of}px ${F}`; g.fillText(o.trim(), x + bw / 2, y + P.opv + Math.round(P.olh * 0.72)); });
    } else opts.forEach((o, i) => { const h = P.oh[i], cx = R - 16 - P.olh / 2, c = P.olh - 6;
      rr(PX + PAD, y, IW, h, 16); g.fillStyle = "#FAF7FF"; g.fill(); g.strokeStyle = "#E4DAF7"; g.lineWidth = 2; g.stroke();
      rr(cx - c / 2, y + P.opv + 3, c, c, 10); g.fillStyle = "#EDE7FB"; g.fill();
      const base1 = y + P.opv + Math.round(P.olh * 0.72);
      g.textAlign = "center"; g.fillStyle = "#5B21B6"; g.font = `800 ${Math.round(P.of * 0.92)}px ${F}`; g.fillText("abcdef"[i], cx, base1 - Math.round(P.of * 0.04));
      g.textAlign = "right"; g.fillStyle = "#1E1533"; g.font = `700 ${P.of}px ${F}`;
      P.ol[i].forEach((l, k) => g.fillText(l, R - 16 - P.olh - 16, base1 + k * P.olh));
      y += h + P.og; });
    // مربع التحدي: من يتحدّى، ورمز QR الذي يفتح السؤال
    const ky = y0 + P.h + GAP; rr(PX, ky, PW, BLOCK, 30); g.fillStyle = "rgba(255,255,255,.14)"; g.fill();
    drawQR(g, url.length <= 300 ? url : link("challenge"), PX + 14, ky + 13, 170);
    const l1 = name ? name + " يتحداك!" : "أتحداك!", l2 = "جاوب بلا تسجيل وشوف منو يفوز";
    g.textAlign = "right"; g.fillStyle = "#fff"; fit(l1, `700 %px ${FH}`, 58, 700); g.fillText(l1, W - 108, ky + 74);
    g.fillStyle = "#FCD34D"; fit(l2, `700 %px ${F}`, 36, 700); g.fillText(l2, W - 108, ky + 128);
    g.direction = "ltr"; g.textAlign = "right"; g.fillStyle = "rgba(255,255,255,.8)"; g.font = `600 27px ${F}`; g.fillText(SITE(), W - 108, ky + 170);
    return cv;
  }

  /* ---------- نافذة النشر: صورة بمقاس الستوري، وكل تطبيقات التواصل ---------- */
  // لا تستطيع صفحة ويب أن تفتح «ستوري» تطبيق بعينه؛ الممكن: قائمة مشاركة الهاتف بالصورة نفسها (يختار منها الطالب التطبيق)،
  // أو حفظ الصورة ثم نشرها من داخل التطبيق. لذلك كل زر يفتح قائمة المشاركة ويعرض خطوات تطبيقه، ومعها رابط إرسال مباشر حيث يوجد.
  const tgLink = (text, url) => "https://t.me/share/url?url=" + encodeURIComponent(url) + "&text=" + encodeURIComponent(text);
  const fbLink = (text, url) => "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url);
  const xLink = (text, url) => "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text) + "&url=" + encodeURIComponent(url);
  const APPS = [
    { id: "ig", n: "إنستغرام", pick: "اختر Instagram ثم «القصة» أو أرسلها لصديق", manual: "افتح إنستغرام، اضغط + ثم «قصة» واختر الصورة من المعرض", sticker: 1,
      ic: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9"><rect x="4.5" y="4.5" width="15" height="15" rx="4.5"/><circle cx="12" cy="12" r="3.5"/><circle cx="16.6" cy="7.4" r="1.1" fill="#fff" stroke="none"/></svg>' },
    { id: "tt", n: "تيك توك", pick: "اختر TikTok ثم انشرها قصة أو صورة", manual: "افتح تيك توك، اضغط + ثم «رفع» واختر الصورة",
      ic: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M13.6 3.5h2.6c.2 1.9 1.4 3.3 3.3 3.6v2.6c-1.2 0-2.4-.4-3.3-1v5.9a5 5 0 1 1-5-5c.3 0 .5 0 .8.1v2.7a2.4 2.4 0 1 0 1.6 2.3z"/></svg>' },
    { id: "sc", n: "سناب شات", pick: "اختر Snapchat ثم أرسلها إلى «قصتي» أو إلى صديق", manual: "افتح سناب شات، ادخل «الذكريات» ثم «ألبوم الكاميرا» واختر الصورة وأرسلها إلى «قصتي»",
      ic: '<svg viewBox="0 0 24 24"><path fill="#fff" stroke="#111" stroke-width="1.1" stroke-linejoin="round" d="M12 3.8c2.4 0 4.1 1.8 4.1 4.2v1.7l1.5.6c.4.2.4.7 0 .9l-1.3.7c.5 1.3 1.5 2.2 2.8 2.6.3.1.4.5.1.7-.5.5-1.4.6-2 .7-.2.9-.3 1.1-.9 1.1-.6 0-1.2-.3-1.8 0-.7.3-1.3 1.2-2.5 1.2s-1.8-.9-2.5-1.2c-.6-.3-1.2 0-1.8 0-.6 0-.7-.2-.9-1.1-.6-.1-1.5-.2-2-.7-.3-.2-.2-.6.1-.7 1.3-.4 2.3-1.3 2.8-2.6l-1.3-.7c-.4-.2-.4-.7 0-.9l1.5-.6V8c0-2.4 1.7-4.2 4.1-4.2z"/></svg>' },
    { id: "fb", n: "فيسبوك", pick: "اختر Facebook ثم «قصتك» أو منشوراً", manual: "افتح فيسبوك، اضغط «إنشاء قصة» واختر الصورة", url: fbLink,
      ic: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M13.7 21v-7.3h2.5l.4-3h-2.9V8.8c0-.9.3-1.5 1.5-1.5h1.5V4.7c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.3H8.3v3h2.5V21z"/></svg>' },
    { id: "wa", n: "واتساب", pick: "اختر WhatsApp ثم صديقاً أو مجموعة الصف أو «حالتي»", manual: "افتح واتساب وأرسل الصورة إلى صديقك أو مجموعة الصف، أو أضفها إلى حالتك من «التحديثات»", url: waLink, cap: 1,
      ic: '<svg viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round" d="M12 3.8a8.2 8.2 0 0 0-7 12.4l-1.1 4 4.1-1.1A8.2 8.2 0 1 0 12 3.8z"/><path fill="#fff" d="M9.2 7.9c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c.6 1.1 1.5 2 2.7 2.5l.6-.8c.2-.2.4-.3.6-.2l1.7.8c.2.1.3.3.3.5-.1 1-.9 1.7-1.9 1.7-3.4 0-6.5-3.2-6.5-6.3 0-.5.3-.8.8-1.1z"/></svg>' },
    { id: "tg", n: "تلغرام", pick: "اختر Telegram ثم صديقاً أو مجموعة أو قناة أو «قصتي»", manual: "افتح تلغرام وأرسل الصورة إلى صديقك أو مجموعتك، أو انشرها في قصتك", url: tgLink, cap: 1,
      ic: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M20.3 4.6 3.5 11.1c-.9.3-.9 1.1 0 1.4l4.2 1.3 1.6 5c.2.6.8.7 1.2.3l2.3-2 4.3 3.2c.6.4 1.2.1 1.3-.6L21.5 5.7c.2-.9-.4-1.4-1.2-1.1zM9.3 13.4l8.5-5.7-6.9 6.8-.3 3.3z"/></svg>' },
    { id: "ms", n: "مسنجر", pick: "اختر Messenger ثم صديقاً أو مجموعة", manual: "افتح مسنجر وأرسل الصورة إلى صديقك أو مجموعتك",
      ic: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M12 3.4c-4.9 0-8.6 3.500-8.600 8.200 0 2.500 1 4.600 2.700 6.100v3l2.800-1.500c1 .3 2 .4 3.100.4 4.900 0 8.600-3.500 8.600-8.200S16.900 3.400 12 3.400z"/><path fill="#8B3DFF" d="M6.900 14.400l3.400-5.200 2.500 2.300 3.900-2.200-3.400 5.200-2.500-2.300z"/></svg>' },
    { id: "x", n: "إكس", pick: "اختر X ثم انشرها تغريدة", manual: "افتح إكس، اضغط + واختر الصورة من المعرض", url: xLink, cap: 1,
      ic: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>' },
  ];
  // S: { title, intro, alt, fname, heading, draw(named) → canvas, text(named), url(named), copyLabel, copyToast, linkWord, nameLabel?, nameOn? }
  async function storySheet(S) {
    const ov = sheet(`<h2>${S.title}</h2>
      <p class="small mute">${S.intro} لا يُنشر شيء إلا إذا نشرته أنت.</p>
      <div class="gprev"><span class="mute small">لحظة…</span></div>
      ${S.nameLabel && firstName() ? `<label class="switch"><span>${S.nameLabel}</span><input type="checkbox" class="tg" id="gname"${S.nameOn ? " checked" : ""}></label>` : ""}
      <p class="gst">${S.heading}</p>
      <div class="gapps">${APPS.map((a) => `<button type="button" data-app="${a.id}"><i class="gapp ${a.id}">${a.ic}</i><span>${a.n}</span></button>`).join("")}</div>
      <div class="gtip" id="gtip" hidden></div>
      <div class="row"><button class="btn" id="gsh" type="button">مشاركة الصورة</button><button class="btn ghost" id="gdl" type="button">حفظ الصورة</button></div>
      <button class="btn ghost block" id="gcp" type="button" style="margin-top:8px">${S.copyLabel}</button>`);
    const named = () => !!(ov.querySelector("#gname") || {}).checked, text = () => S.text(named()), href = () => S.url(named());
    // الصورة تُجهَّز مسبقاً، لأن المتصفح لا يفتح قائمة المشاركة إلا في لحظة الضغط نفسها
    let file = null, url = "", seq = 0;
    const redraw = async () => {
      const my = ++seq; file = null; const cv = await S.draw(named());
      const b = await new Promise((r) => cv.toBlob(r, "image/png")); if (!b || !ov.isConnected || my !== seq) return;
      try { file = new File([b], S.fname, { type: "image/png" }); } catch (e) { file = null; }
      if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(b);
      const p = ov.querySelector(".gprev"); p.innerHTML = ""; const im = new Image(); im.src = url; im.alt = S.alt; p.appendChild(im);
    };
    await redraw(); const nm = ov.querySelector("#gname"); if (nm) nm.onchange = redraw;
    const canFiles = () => { try { return !!(file && navigator.canShare && navigator.canShare({ files: [file] })); } catch (e) { return false; } };
    const save = () => { if (!url) return; const a = document.createElement("a"); a.href = url; a.download = S.fname; document.body.appendChild(a); a.click(); a.remove(); };
    const tip = (h) => { const t = ov.querySelector("#gtip"); t.innerHTML = h; t.hidden = false; };
    const HOLD = `<br><span class="small mute">إن لم تجد الصورة في جهازك: اضغط عليها هنا مطولاً واختر «حفظ الصورة».</span>`;
    ov.querySelectorAll(".gapps button").forEach((bt) => (bt.onclick = async () => {
      const a = APPS.find((x) => x.id === bt.dataset.app); if (!url) return;
      ov.querySelectorAll(".gapps button").forEach((x) => x.classList.toggle("on", x === bt));
      const more = a.sticker ? `<br>ليدخل متابعوك بضغطة: أضف ملصق «رابط» والصق ${S.linkWord} (زر «${S.copyLabel}»).` : !a.cap ? `<br>ثم الصق ${S.linkWord} مع الصورة (زر «${S.copyLabel}»).` : "";
      const saved = () => { save(); tip(`<b>${a.n}:</b> حُفظت الصورة في جهازك. ${a.manual}.${more}${HOLD}${a.url ? `<a class="btn ghost block" target="_blank" rel="noopener" href="${esc(a.url(text(), href()))}">أو أرسل ${S.linkWord} عبر ${a.n}</a>` : ""}`); };
      if (!canFiles()) return saved();
      tip(`<b>${a.n}:</b> من قائمة المشاركة ${a.pick}.${more}<br><span class="small mute">إن لم يظهر ${a.n} في القائمة: اضغط «حفظ الصورة»، ثم ${a.manual}.</span>`);
      try { await navigator.share(a.cap ? { files: [file], text: text() + "\n" + href() } : { files: [file] }); }
      catch (e) { if (!e || e.name !== "AbortError") saved(); }
    }));
    ov.querySelector("#gsh").onclick = async () => {
      if (canFiles()) { try { await navigator.share({ files: [file], text: text() + "\n" + href() }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
      await shareText(text(), href());
    };
    ov.querySelector("#gdl").onclick = () => { save(); toast("حُفظت الصورة. إن لم تجدها اضغط عليها مطولاً واختر «حفظ الصورة»"); };
    ov.querySelector("#gcp").onclick = async () => { if (await copy(href())) toast(S.copyToast); };
  }
  const STORY = { heading: "انشرها ستوري في:", copyLabel: "نسخ رابطي", linkWord: "رابطك", copyToast: "نُسخ رابطك. الصقه في ملصق «رابط» على الستوري أو في أي محادثة" };
  const shareCard = (o) => storySheet({ ...STORY, title: "شارك نتيجتك", intro: "صورة بمقاس الستوري وعليها رابطك.", alt: "بطاقة النتيجة", fname: "kanz-physics-result.png",
    nameLabel: `اكتب اسمي (${esc(firstName())}) على الصورة`, draw: (named) => drawCard(o, named), url: () => link("card"),
    text: () => `حصلت على ${ar(Math.round(o.pct))}٪ في ${o.title} على كنز الفيزياء 💪 تكَدر تجيب أعلى؟` });
  const shareInvite = () => storySheet({ ...STORY, title: "ادعُ أصدقاءك", intro: "صورة دعوة بمقاس الستوري وعليها رابطك: كل من يدخل منه يُحسب لك.", alt: "صورة الدعوة", fname: "kanz-physics-invite.png",
    draw: () => drawCard({ invite: true }, false), url: () => link("invite"), text: () => INVITE_TXT });

  /* ---------- «تحدَّ صديقك»: بطاقة السؤال تُرسل صورةً، والرابط يفتح السؤال عند الصديق بلا تسجيل ---------- */
  const challenge = (q, ch, right) => storySheet({ title: "تحدَّ صديقك بهذا السؤال", intro: "بطاقة فيها السؤال وخياراته ورابط التحدي: يجيب صديقك بلا تسجيل، ثم يعرف هل أجبت أنت صح.", alt: "بطاقة التحدي", fname: "kanz-physics-challenge.png",
    heading: "أرسلها لصديقك أو انشرها ستوري في:", nameLabel: `أظهر اسمي (${esc(firstName())}) لصديقي`, nameOn: true,
    draw: (named) => challengeCard(q, ch, right, named), url: (named) => challengeLink(q, ch, right, named ? firstName() : ""),
    text: (named) => (named && firstName() ? firstName() + " يتحداك" : "أتحداك") + " في سؤال فيزياء 🔥 تكَدر تجاوبه؟",
    copyLabel: "نسخ رابط التحدي", linkWord: "رابط التحدي", copyToast: "نُسخ رابط التحدي. الصقه في أي محادثة أو في ملصق «رابط» على الستوري" });


  /* ---------- المسابقة المباشرة: صورة دعوة الغرفة، وصورة النتيجة (ترتيب الطالب وحده، بلا أسماء غيره) ---------- */
  const chsT = (chs) => ((chs || []).length >= 9 ? "كل الفصول" : (chs || []).map((c) => "الفصل " + ["", "الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع"][c]).join("، "));
  async function roomCard(V, url, result) {
    const { W, cv, g, fit, rr, logo, dahr, umaraa } = await cardBase();
    logo(dahr, W / 2 + 102, 300, 84); logo(umaraa, W / 2 - 102, 300, 84);
    g.fillStyle = "#fff"; g.font = '700 86px "El Messiri", "Cairo", sans-serif'; g.fillText("كنز الفيزياء", W / 2, 487);
    g.fillStyle = "#FCD34D"; g.font = '600 37px "Cairo", sans-serif'; g.fillText("أ. عبد الحسن الدهر · السادس العلمي", W / 2, 545);
    rr(80, 600, W - 160, 680, 40); g.fillStyle = "#fff"; g.fill();
    g.fillStyle = "#2E1065"; fit("مسابقة فيزياء مباشرة ⚔️", '700 %px "El Messiri", "Cairo", sans-serif', 76, 860); g.fillText("مسابقة فيزياء مباشرة ⚔️", W / 2, 720);
    g.fillStyle = "#5B4E7A"; fit(chsT(V.chs), '600 %px "Cairo", sans-serif', 40, 840); g.fillText(chsT(V.chs), W / 2, 790);
    g.font = '600 36px "Cairo", sans-serif'; g.fillText(ar(V.n) + " أسئلة، " + ar(V.secs) + " ثانية لكل سؤال", W / 2, 848);
    if (result) {
      const P = V.players || [], k = P.findIndex((p) => p.me), me = P[k] || { score: 0, ok: 0 }, md = ["🥇", "🥈", "🥉"][k] || "🏅";
      g.font = '120px "Cairo", sans-serif'; g.fillText(md, W / 2, 1000);
      g.fillStyle = "#2E1065"; const rk = k === 0 ? "المركز الأول" : "المركز " + ar(k + 1); fit(rk + " من " + ar(P.length) + " طلاب", '800 %px "Cairo", sans-serif', 64, 840); g.fillText(rk + " من " + ar(P.length) + " طلاب", W / 2, 1100);
      g.fillStyle = "#1E1533"; g.font = '700 42px "Cairo", sans-serif'; g.fillText(ar(me.score) + " نقطة، و" + ar(me.ok) + " من " + ar(V.n) + " إجابات صحيحة", W / 2, 1180);
    } else {
      g.fillStyle = "#5B4E7A"; g.font = '600 40px "Cairo", sans-serif'; g.fillText("رمز الغرفة", W / 2, 960);
      rr(W / 2 - 230, 990, 460, 160, 30); g.fillStyle = "#F5A623"; g.fill();
      g.fillStyle = "#2E1065"; g.font = '800 120px "Cairo", sans-serif'; g.direction = "ltr"; g.fillText(ar(V.code), W / 2, 1115); g.direction = "rtl";
      g.fillStyle = "#1E1533"; g.font = '700 40px "Cairo", sans-serif'; g.fillText("حتى عشرة طلاب، والأسرع يفوز", W / 2, 1220);
    }
    const by = 1340; rr(80, by, W - 160, 200, 30); g.fillStyle = "rgba(255,255,255,.14)"; g.fill(); drawQR(g, url, 100, by + 15, 170);
    const cta = result ? "تكَدر تغلبني؟ ادخل وتحداني" : "ادخل الغرفة الآن قبل أن تبدأ";
    g.textAlign = "right"; g.fillStyle = "#fff"; fit(cta, '700 %px "Cairo", sans-serif', 45, 640); g.fillText(cta, W - 108, by + 73);
    g.fillStyle = "#FCD34D"; g.font = '600 31px "Cairo", sans-serif'; g.fillText("امسح الرمز وادخل المنصة مجاناً", W - 108, by + 130);
    g.direction = "ltr"; g.textAlign = "right"; g.fillStyle = "rgba(255,255,255,.8)"; g.font = '600 28px "Cairo", sans-serif'; g.fillText(SITE(), W - 108, by + 174);
    return cv;
  }
  const ROOMS = { heading: "أرسلها لأصدقائك أو انشرها ستوري في:", copyLabel: "نسخ رابط الغرفة", linkWord: "رابط الغرفة", copyToast: "نُسخ رابط الغرفة. الصقه في أي محادثة أو في ملصق «رابط» على الستوري" };
  const shareRoom = (V, url) => storySheet({ ...ROOMS, title: "ادعُ أصدقاءك إلى الغرفة", intro: "صورة فيها رمز الغرفة ورابطها: من يدخل منه يلعب معك الآن.", alt: "صورة دعوة الغرفة", fname: "kanz-physics-room.png",
    draw: () => roomCard(V, url, false), url: () => url, text: () => "مسابقة فيزياء مباشرة ⚔️ ادخل غرفتي (" + V.code + ") وخلّي نشوف منو الأسرع 🔥" });
  const shareRoomResult = (V, url) => { const P = V.players || [], k = P.findIndex((p) => p.me);
    return storySheet({ ...ROOMS, title: "شارك نتيجتك", intro: "صورة بترتيبك ونقاطك فقط، بلا أسماء أصدقائك.", alt: "صورة نتيجة المسابقة", fname: "kanz-physics-room-result.png",
      draw: () => roomCard(V, link("room"), true), url: () => link("room"), copyLabel: "نسخ رابطي", linkWord: "رابطك",
      text: () => (k === 0 ? "فزت بالمركز الأول" : "حصلت على المركز " + ar(k + 1)) + " في مسابقة فيزياء مباشرة على كنز الفيزياء 💪 تكَدر تغلبني؟" }); };

  /* ---------- رابط الدعوة في «حسابي» ---------- */
  const INVITE_TXT = "أدرس الفيزياء على «كنز الفيزياء» منصة الأستاذ عبد الحسن الدهر: شرح تفاعلي ومختبرات واختبارات، مجاناً. ادخل من رابطي 👇";
  function inviteHtml() {
    if (!myRef()) return "";
    return `<h2>ادعُ أصدقاءك</h2><div class="card"><p>هذا رابطك الخاص. كل صديق يدخل منه يُحسب لك.</p>
      <div class="ginv ltr" id="ginv">${esc(link("invite"))}</div><div class="row" style="margin-top:10px"><button class="btn" id="ginvs" type="button">انشر دعوتك ستوري</button><button class="btn ghost" id="ginvl" type="button">مشاركة الرابط</button></div></div>`;
  }
  function bindInvite(root) {
    const r = root || document, s = r.querySelector("#ginvs"); if (!s) return;
    s.onclick = shareInvite; r.querySelector("#ginvl").onclick = () => shareText(INVITE_TXT, link("invite"));
  }
  window.GROW = { shareRoom, shareRoomResult, roomCard, GOVS, areasOf, signupExtra, shareCard, challenge, challengeCard, decode, qhash, rowOpts, inviteHtml, bindInvite, shareInvite, link, firstName };
})();
