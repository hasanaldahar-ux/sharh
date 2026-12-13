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
  const SRCS = ["card", "challenge", "invite", "qr", "umaraa"];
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
    if (await copy(text + "\n" + url)) toast("نُسخ الرابط، الصقه في واتساب أو تلغرام");
  }
  const waLink = (text, url) => "https://wa.me/?text=" + encodeURIComponent(text + "\n" + url);

  /* ---------- رمز QR ---------- */
  const loadQR = () => window.qrcode ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = "lib/qrcode.js"; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  function drawQR(ctx, text, x, y, size) {
    const q = window.qrcode(0, "M"); q.addData(text); q.make(); const n = q.getModuleCount(), m = size / n;
    ctx.fillStyle = "#fff"; ctx.fillRect(x, y, size, size); ctx.fillStyle = "#2E1065";
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) ctx.fillRect(Math.floor(x + c * m), Math.floor(y + r * m), Math.ceil(m), Math.ceil(m));
  }
  const img = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

  /* ---------- بطاقة النتيجة ---------- */
  async function drawCard(o, withName) {
    await loadQR();
    try { await Promise.all(['700 80px "El Messiri"', '800 60px "Cairo"', '600 40px "Cairo"'].map((f) => document.fonts.load(f, "كنز الفيزياء ٠١٢"))); } catch (e) {}
    const W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const g = cv.getContext("2d");
    g.direction = "rtl"; g.textAlign = "center";
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, "#2E1065"); bg.addColorStop(0.7, "#5B21B6"); bg.addColorStop(1, "#7C3AED");
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    // زخرفة خفيفة
    g.globalAlpha = 0.08; g.strokeStyle = "#fff"; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(W * 0.85, H * 0.12, 120 + i * 70, 0, Math.PI * 2); g.stroke(); } g.globalAlpha = 1;
    // الشعاران
    const [d, u] = await Promise.all([img("dahr-256.png"), img("umaraa-256.png")]);
    const logo = (im, cx) => { g.save(); g.beginPath(); g.arc(cx, 150, 78, 0, Math.PI * 2); g.fillStyle = "#fff"; g.fill(); g.lineWidth = 6; g.strokeStyle = "#F5A623"; g.stroke(); g.clip(); if (im) g.drawImage(im, cx - 70, 80, 140, 140); g.restore(); };
    logo(d, W / 2 + 95); logo(u, W / 2 - 95);
    g.fillStyle = "#fff"; g.font = '700 70px "El Messiri", "Cairo", sans-serif'; g.fillText("كنز الفيزياء", W / 2, 320);
    g.fillStyle = "#FCD34D"; g.font = '600 34px "Cairo", sans-serif'; g.fillText("أ. عبد الحسن الدهر · السادس العلمي", W / 2, 372);
    // اللوحة البيضاء
    const rr = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
    rr(90, 420, W - 180, 520, 36); g.fillStyle = "#fff"; g.fill();
    g.fillStyle = "#5B4E7A"; g.font = '600 36px "Cairo", sans-serif'; g.fillText(o.title, W / 2, 495);
    const pct = Math.max(0, Math.min(100, Math.round(o.pct)));
    // حلقة النسبة
    const cx = W / 2, cy = 690, R = 150; g.lineWidth = 30; g.lineCap = "round";
    g.strokeStyle = "#EDE7FB"; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = pct >= 90 ? "#15803D" : pct >= 60 ? "#F5A623" : "#7C3AED"; g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * pct) / 100); g.stroke();
    g.fillStyle = "#2E1065"; g.font = '800 104px "Cairo", sans-serif'; g.fillText(ar(pct) + "٪", cx, cy + 36);
    g.fillStyle = "#1E1533"; g.font = '700 40px "Cairo", sans-serif'; g.fillText(o.line || "", W / 2, 900);
    // اسم الطالب والأيام المتتالية
    let y = 1010; g.fillStyle = "#fff";
    if (withName && firstName()) { g.font = '700 50px "El Messiri", "Cairo", sans-serif'; g.fillText("بطل اليوم: " + firstName(), W / 2, y); y += 60; }
    if (o.streak > 1) { g.fillStyle = "#FCD34D"; g.font = '700 36px "Cairo", sans-serif'; g.fillText("🔥 " + ar(o.streak) + " أيام متتالية من الدراسة", W / 2, y); }
    // رمز QR والدعوة
    rr(90, 1110, W - 180, 190, 28); g.fillStyle = "rgba(255,255,255,.14)"; g.fill();
    drawQR(g, link("card"), 120, 1125, 160);
    g.textAlign = "right"; g.fillStyle = "#fff"; g.font = '700 42px "Cairo", sans-serif'; g.fillText("تقدر تجيب أعلى؟ جرّب نفسك", W - 120, 1190);
    g.fillStyle = "#FCD34D"; g.font = '600 30px "Cairo", sans-serif'; g.fillText("امسح الرمز وادخل المنصة مجاناً", W - 120, 1245);
    g.direction = "ltr"; g.textAlign = "right"; g.fillStyle = "rgba(255,255,255,.75)"; g.font = '600 26px "Cairo", sans-serif'; g.fillText(base().replace(/^https?:\/\//, "").replace(/\/$/, ""), W - 120, 1285);
    return cv;
  }
  async function shareCard(o) {
    const ov = sheet(`<h2>شارك نتيجتك</h2><p class="small mute">صورة تشاركها مع أصدقائك في واتساب أو الستوري. لا يُنشر شيء إلا إذا ضغطت أنت «مشاركة».</p>
      <div class="gprev"><span class="mute small">لحظة…</span></div>
      ${firstName() ? `<label class="switch"><span>اكتب اسمي (${esc(firstName())}) على البطاقة</span><input type="checkbox" class="tg" id="gname"></label>` : ""}
      <div class="row"><button class="btn" id="gsh" type="button">مشاركة</button><button class="btn ghost" id="gdl" type="button">حفظ الصورة</button></div>`);
    let cv = null;
    const redraw = async () => { cv = await drawCard(o, !!(ov.querySelector("#gname") || {}).checked); const p = ov.querySelector(".gprev"); p.innerHTML = ""; const im = new Image(); im.src = cv.toDataURL("image/png"); im.alt = "بطاقة النتيجة"; p.appendChild(im); };
    await redraw(); const nm = ov.querySelector("#gname"); if (nm) nm.onchange = redraw;
    const blob = () => new Promise((r) => cv.toBlob(r, "image/png"));
    const text = `حصلت على ${ar(Math.round(o.pct))}٪ في ${o.title} على كنز الفيزياء 💪 تقدر تجيب أعلى؟`;
    ov.querySelector("#gsh").onclick = async () => {
      const b = await blob(), f = new File([b], "نتيجتي-كنز-الفيزياء.png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], text: text + "\n" + link("card") }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
      await shareText(text, link("card"));
    };
    ov.querySelector("#gdl").onclick = async () => { const b = await blob(), a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "نتيجتي-كنز-الفيزياء.png"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  }

  /* ---------- «تحدَّ صديقك» ---------- */
  const b64e = (s) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const b64d = (s) => decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))));
  function decode(s) {
    try { const o = JSON.parse(b64d(s)); if (!o || typeof o.q !== "string" || !Array.isArray(o.o) || o.o.length < 2 || o.o.length > 6 || !(o.a >= 0 && o.a < o.o.length)) return null;
      return { q: o.q.slice(0, 600), o: o.o.map((x) => String(x).slice(0, 200)), a: +o.a, why: String(o.w || "").slice(0, 600), n: String(o.n || "").slice(0, 30), r: o.r ? 1 : 0, ch: +o.c || 0 }; }
    catch (e) { return null; }
  }
  function challenge(q, ch, right) {
    const ov = sheet(`<h2>تحدَّ صديقك بهذا السؤال</h2><p class="small mute">يفتح صديقك الرابط ويجيب مباشرة بلا تسجيل، ثم يرى هل أجبت أنت صح.</p>
      <div class="card gq"><b>${esc(q.q)}</b></div>
      ${firstName() ? `<label class="switch"><span>أظهر اسمي (${esc(firstName())}) لصديقي</span><input type="checkbox" class="tg" id="gcn" checked></label>` : ""}
      <div class="row"><button class="btn" id="gcs" type="button">مشاركة</button><a class="btn ghost" id="gcw" target="_blank" rel="noopener">واتساب</a></div>`);
    const make = () => { const n = (ov.querySelector("#gcn") || {}).checked ? firstName() : "";
      const url = link("challenge", "#/c/" + b64e(JSON.stringify({ q: q.q, o: q.o, a: q.a, w: q.why || "", n, r: right ? 1 : 0, c: ch })))
      const text = (n ? n + " يتحداك" : "أتحداك") + " في سؤال فيزياء 🔥 هل تعرف الجواب؟";
      ov.querySelector("#gcw").href = waLink(text, url); return { url, text }; };
    make(); const cn = ov.querySelector("#gcn"); if (cn) cn.onchange = make;
    ov.querySelector("#gcs").onclick = () => { const m = make(); shareText(m.text, m.url); };
  }

  /* ---------- رابط الدعوة في «حسابي» ---------- */
  function inviteHtml() {
    if (!myRef()) return "";
    return `<h2>ادعُ أصدقاءك</h2><div class="card"><p>هذا رابطك الخاص. كل صديق يدخل منه يُحسب لك.</p>
      <div class="ginv ltr" id="ginv">${esc(link("invite"))}</div><div class="row" style="margin-top:10px"><button class="btn" id="ginvs" type="button">مشاركة الرابط</button><a class="btn ghost" target="_blank" rel="noopener" id="ginvw">واتساب</a></div></div>`;
  }
  function bindInvite(root) {
    const s = (root || document).querySelector("#ginvs"); if (!s) return;
    const text = INVITE_TXT;
    s.onclick = () => shareText(text, link("invite")); (root || document).querySelector("#ginvw").href = waLink(text, link("invite"));
  }

  const INVITE_TXT = "أدرس الفيزياء على «كنز الفيزياء» منصة الأستاذ عبد الحسن الدهر: شرح تفاعلي ومختبرات واختبارات، مجاناً. ادخل من رابطي 👇";
  function shareInvite() {
    const ov = sheet(`<h2>ادعُ أصدقاءك</h2><p class="small mute">رابطك الخاص: كل صديق يدخل منه يُحسب لك، وأكثر الطلاب دعوةً يظهرون عند الأستاذ.</p>
      <div class="ginv ltr">${esc(link("invite"))}</div>
      <div class="row"><a class="btn" target="_blank" rel="noopener" href="${esc(waLink(INVITE_TXT, link("invite")))}">واتساب</a><button class="btn ghost" id="gis" type="button">مشاركة أو نسخ</button></div>`);
    ov.querySelector("#gis").onclick = () => shareText(INVITE_TXT, link("invite"));
  }
  window.GROW = { GOVS, areasOf, signupExtra, shareCard, challenge, decode, inviteHtml, bindInvite, shareInvite, link, firstName };
})();
