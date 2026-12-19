// واجهة «منصة الفيزياء» (أ. عبد الحسن الدهر): صفحات بسيطة تتبدل بعنوان # في الرابط
(function () {
  const A = window.API, C = window.PLATFORM_CONFIG || {};
  // إعدادات لوحة التحكم من الخادم (site): تعريف الأستاذ وحساباته وموعد الامتحان تعلو config.js، والإعلان يظهر في الرئيسية.
  // تُحفظ آخر نسخة في الهاتف لتعمل بلا إنترنت. siteP(true) يعيد التحميل بعد الحفظ (admin.test.js)
  let SITEP = null;
  function applySite(s) { if (!s) return s; const t = s.teacher; if (t) { const T = (C.teacher = Object.assign({}, C.teacher)); ["name", "title", "bio"].forEach((k) => { if (t[k]) T[k] = t[k]; }); if (t.links) T.links = Object.assign({}, T.links, t.links); }
    if (s.examDate) C.examDate = s.examDate; return s; }
  const siteP = (fresh) => { if (fresh) SITEP = null; return SITEP || (SITEP = (A.site ? A.site().then((s) => { try { localStorage.setItem("kanz-site", JSON.stringify(s)); } catch (e) {} return s; })
    : Promise.resolve(null)).catch(() => { try { return JSON.parse(localStorage.getItem("kanz-site") || "null"); } catch (e) { return null; } }).then(applySite)); };
  const KV = window.KV || "", VQ = window.VQ || ((u) => u); // رقم نسخة الملفات وإلحاقه بالروابط (api.js)
  const $ = (s, r = document) => r.querySelector(s);
  const view = $("#view");
  // سباق التحميل (race.test.js): كل انتقال يزيد RSEQ، وكل صفحة غير متزامنة تحفظ رقمها my$ عند بدئها.
  // إن تأخرت بياناتها حتى فتح الطالب صفحة أخرى، فكتابتها في #view تتوقف برمي STALE ولا تمحو الصفحة الأحدث.
  let RSEQ = 0; const STALE = { stale: true }; const live$ = (m) => { if (m !== undefined && m !== RSEQ) throw STALE; return true; }; const VW$ = (m) => { if (m !== undefined && m !== RSEQ) throw STALE; return view; };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ar = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
  let INDEX = null;
  const index = async () => INDEX || (INDEX = await A.index());
  // الأسطر التي فيها معادلات لاتينية تُعرض من اليسار
  const line = (t) => /^[\x20-\x7E×−√²³⁻¹⁰⁴⁵⁶⁷⁸⁹ΩωπφθλμεΔΦ⟹≈±°·()\[\]]+$/.test(t.trim()) ? '<span class="m">' + esc(t) + "</span>" : "<p>" + esc(t) + "</p>";
  // جواب نموذجي: الأسطر التي تبدأ بـ | تُعرض جدولاً، و[chips: …] سنوات ورود السؤال
  function answerHtml(lines) {
    let out = "", rows = [];
    const cell = (t) => { const m = /\[chips:\s*([^\]]*)\]/.exec(t); return esc(t.replace(/\[chips:[^\]]*\]/, "").trim()) + (m ? '<small class="yrs">ورد: ' + esc(m[1]) + "</small>" : ""); };
    const flush = () => { if (!rows.length) return; out += '<div class="tw"><table>' + rows.map((r, k) => "<tr>" + r.map((c) => (k ? "<td>" : "<th>") + cell(c) + (k ? "</td>" : "</th>")).join("") + "</tr>").join("") + "</table></div>"; rows = []; };
    lines.forEach((t) => {
      if (/^\s*\|/.test(t)) { if (!/^\s*\|[\s|:-]+\|\s*$/.test(t)) rows.push(t.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim())); }
      else { flush(); out += "<p>" + cell(t) + "</p>"; }
    });
    flush(); return out;
  }
  function toast(m) { const t = $("#toast"); t.textContent = m; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => (t.hidden = true), 3200); }
  function busy(btn, on) { if (!btn) return; btn.disabled = on; if (on) { btn._t = btn.textContent; btn.textContent = "لحظة…"; } else if (btn._t) btn.textContent = btn._t; }
  const go = (h) => { location.hash = h; };
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  /* ------------------------- السؤال بهوية الملزمة ------------------------- */
  // يُكتب السؤال كما في صفحات الملزمة: شارة نوعه بلونها، وشريط البطاقة الجانبي باللون نفسه (المتغير --tc)، ثم شارة «وزاري» وسنواته.
  // الألوان مأخوذة من صفحات الملزمة نفسها (app/part1 و part2). فحوصها: tools/tests/theme.test.js
  const TAGC = { "سؤال": "#6D28D9", "تعريف": "#1D4ED8", "علل": "#BE185D", "ماذا يحصل": "#C2410C", "علام يعتمد": "#4338CA", "قارن": "#0F766E", "نشاط": "#B45309", "اشتق": "#047857",
    "صح/خطأ": "#E11D48", "اختر": "#7C3AED", "ما الفائدة": "#0E7490", "فكّر": "#A16207", "ارسم": "#92400E", "وضّح": "#0E7490", "مسألة": "#5B21B6", "إثرائي": "#B45309", "مسألة إثرائية": "#9A3412" };
  const tcS = (tag) => ` style="--tc:${TAGC[tag] || TAGC["سؤال"]}"`; // يوضع على البطاقة (class="… qc") وعلى الشارة
  const tagH = (tag) => `<span class="tag"${tcS(tag)}>${esc(tag)}</span>`;
  const wzH = (src, sim) => { const ys = String(src || "").split("·").map((y) => y.trim()).filter(Boolean); return ys.length ? ` <span class="wz${sim ? " sim" : ""}"><b>${sim ? "ورد مشابهاً" : "وزاري"}</b>${ys.map((y) => `<span>${esc(y)}</span>`).join(" <i>·</i> ")}</span>` : ""; }; // الفراغ حول النقطة هو موضع التفاف السطر: بدونه تصير السنوات كلها سطراً واحداً أعرض من الهاتف
  // خيارات الاختيار: حرف لكل خيار (a b c d) كما في الملزمة، بترتيب مخلوط. يُستثنى من الخلط:
  //  - الخيار الذي يشير إلى ما قبله («كل الاحتمالات السابقة»، «ولا واحدة منها»): يبقى في مكانه (الأخير)
  //  - الخيارات التي هي تسميات أشكال ((a)… أو «الشكل a»): تبقى بترتيبها في صف واحد بلا حرف مكرر (كما على بطاقة التحدي)
  const ANCH = /السابق|المذكور|آنف|(?:مما|ما) سبق|(?:مما|ما) ذُ?كر|ولا واحد|(?:جميع|كل) الاحتمالات|(?:جميع|كل) ما |لا شيء مما/;
  function optOrder(q, keep) {
    const l = q.o.map((t, k) => ({ t, k })); if (keep || GROW.rowOpts(q.o)) return l;
    const free = shuffle(l.filter((o) => !ANCH.test(o.t))); return l.map((o) => (ANCH.test(o.t) ? o : free.shift()));
  }
  // اتجاه نص الخيار صريح: ما فيه حرف عربي يُقرأ من اليمين ولو بدأ برمز لاتيني («XL أكبر من XC»)، والرمز أو العدد وحده من اليسار («−3 μC»)
  const optDir = (t) => (/[\u0600-\u06FF]/.test(t) ? "rtl" : "ltr");
  const optsH = (q, order) => { const row = GROW.rowOpts(q.o);
    return `<div class="opts${row ? " oneline" : ""}">${order.map((o, j) => `<button data-k="${o.k}">${row ? "" : `<span class="ol">${"abcdef"[j] || ""}</span>`}<span class="ot"><bdi dir="${optDir(o.t)}">${esc(o.t)}</bdi></span></button>`).join("")}</div>`; };
  // بعد الجواب: الحكم ثم التعليل في مربع ملاحظات الملزمة، يبدأ بشارة «ج»
  const whyH = (ok, why) => (why ? `<div class="why"><b class="${ok ? "wok" : "wno"}">${ok ? "✓ صحيح" : "✗ الجواب الصحيح مظلل بالأخضر"}</b><p><span class="jc">ج</span>${esc(why)}</p></div>` : "");

  /* ------------------------- رسوم الأسئلة ------------------------- */
  // السؤال الذي يعتمد على شكل يحمل مفاتيح أشكاله: q.fig (تُعرض مع السؤال) و q.afig (مع الجواب).
  // الشكل ملف SVG من أشكال الملزمة: content/figs/<المفتاح>.svg، يُجلب مرة واحدة (وفي نسخة الصف من window.FIGS).
  // أسئلة الأساسيات تحمل رسمها في q.svg. الرسم دائماً على ورقة بيضاء، ويُفتح مكبّراً بالضغط عليه.
  const FIGK = /^[1-9]-[\w~-]{1,16}$/, FIGC = {}, FIGZ = 1.7, FIGWAIT = '<span class="figwait">جارٍ تحميل الرسم…</span>';
  const figAttr = (svg, n) => (new RegExp("\\s" + n + '="([^"]*)"').exec(svg.slice(0, svg.indexOf(">"))) || [])[1] || "";
  const figW = (svg) => Math.round((+figAttr(svg, "data-w") || 260) * FIGZ) + "px"; // لا نكبّر الرسم فوق ١٫٧ من مقاسه في الملزمة
  function figLoad(k) {
    const c = FIGC[k] || (FIGC[k] = {});
    return c.p || (c.p = (window.FIGS && window.FIGS[k] ? Promise.resolve(window.FIGS[k]) : fetch(VQ("content/figs/" + k + ".svg")).then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); }))
      .then((t) => { if (!/^<svg[\s>]/.test(t) || /<script|<foreignObject|\son\w+\s*=/i.test(t)) throw new Error("svg"); c.svg = t; }).catch(() => { c.err = true; })
      .then(() => { c.done = true; document.querySelectorAll('figure.qfig[data-fig="' + k + '"]').forEach(figFill); }));
  }
  function figFill(el) { // يملأ مكان الرسم بعد اكتمال جلبه، أو يضع ملاحظة التعذّر وزر الإعادة
    const c = FIGC[el.dataset.fig]; if (!c || !c.done) return;
    el.classList.toggle("err", !!c.err);
    if (c.err) { el.innerHTML = '<button type="button">تعذّر تحميل الرسم. اضغط لإعادة المحاولة</button>'; return; }
    const cap = figAttr(c.svg, "data-cap"); el.style.setProperty("--fw", figW(c.svg)); el.title = "اضغط للتكبير";
    el.innerHTML = c.svg + (cap ? "<figcaption>" + cap + "</figcaption>" : "");
  }
  function figHtml(q, f) { // f: "fig" رسوم السؤال، "afig" رسوم الجواب
    if (!q) return ""; let h = f === "fig" && q.svg ? '<figure class="qfig" title="اضغط للتكبير" style="--fw:' + figW(q.svg) + '">' + q.svg + "</figure>" : "";
    const keys = (Array.isArray(q[f]) ? q[f] : []).filter((k) => FIGK.test(k));
    keys.forEach((k) => { figLoad(k); h += '<figure class="qfig" data-fig="' + k + '">' + FIGWAIT + "</figure>"; });
    // ما جُلب من قبل يُرسم فوراً بعد أن توضع الصفحة (قبل أن تُعرض)
    if (keys.length) Promise.resolve().then(() => document.querySelectorAll("figure.qfig[data-fig]:not(.err)").forEach((el) => { if (!el.querySelector("svg")) figFill(el); }));
    return h;
  }
  GROW.figSvg = (k) => (FIGK.test(k) ? figLoad(k).then(() => (FIGC[k] && !FIGC[k].err && FIGC[k].svg) || "") : Promise.resolve("")); // لبطاقة التحدي (grow.js)
  const figWarm = (qs) => qs.forEach((q) => [].concat((q && q.fig) || [], (q && q.afig) || []).forEach((k) => { if (FIGK.test(k)) figLoad(k); })); // جلب رسوم الجولة مسبقاً
  // الرسم مكبّراً: يظهر كاملاً بأكبر مقاس تسعه الشاشة. الرسم العريض على هاتف قائم يُدار ليأخذ طول الهاتف (يدير الطالب هاتفه)
  function figZoom(svg) {
    const ov = document.createElement("div"), s = svg.cloneNode(true), vb = (s.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number), ar0 = vb[2] > 0 && vb[3] > 0 ? vb[2] / vb[3] : 1.5;
    ov.className = "figbox"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "الرسم مكبّراً");
    ov.innerHTML = '<button type="button" class="figx" aria-label="إغلاق">✕ إغلاق</button><p class="fighint">أدر الهاتف لترى الرسم بأكبر مقاس</p>'; ov.appendChild(s);
    const lay = () => {
      const W = ov.clientWidth - 24, H = ov.clientHeight - 80, rot = H > W && ar0 > 1.25, w = rot ? Math.min(H, W * ar0) : Math.min(W, H * ar0); // w: طول الرسم على محوره الأفقي
      s.style.width = Math.floor(w) + "px"; s.style.height = Math.floor(w / ar0) + "px"; s.classList.toggle("rot", rot); ov.classList.toggle("rot", rot);
    };
    const key = (e) => { if (e.key === "Escape") close(); }, close = () => { ov.remove(); removeEventListener("keydown", key); removeEventListener("resize", lay); };
    ov.onclick = close; addEventListener("keydown", key); addEventListener("resize", lay); document.body.appendChild(ov); lay();
  }
  document.addEventListener("click", (e) => {
    const f = e.target.closest ? e.target.closest("figure.qfig") : null; if (!f) return;
    if (f.classList.contains("err")) { const k = f.dataset.fig; delete FIGC[k]; document.querySelectorAll('figure.qfig[data-fig="' + k + '"]').forEach((x) => { x.classList.remove("err"); x.innerHTML = FIGWAIT; }); figLoad(k); return; }
    const s = f.querySelector("svg"); if (s) figZoom(s);
  });

  // وضع «أسئلة اليوم» وحدها (يُفتح من زر الصف في منصة الفيزياء): لا قائمة ولا صفحات أخرى
  const SOLO = (location.search.match(/[?&]solo=(today|bank)\b/) || [])[1] || "";
  const SOLOHOME = SOLO === "bank" ? "#/train" : "#/today";
  // نسخة الصف تُفتح من ملف: كل رابط إلى الإنترنت يُفتح في نافذة جديدة، فتبقى نسخة الصف في مكانها ويُغلق ما فوقها للعودة
  if ((window.PLATFORM_CONFIG || {}).classroom) document.addEventListener("click", (e) => { const a = e.target.closest && e.target.closest('a[href^="https://"]'); if (a && !a.target) a.target = "_blank"; }, true);
  const START = /\/ملفات-المنصة\/منصة\/[^/]*$/.test(decodeURIComponent(location.pathname)) ? "../../" + encodeURI("منصة الفيزياء.html") : "";
  const SOLOOK = SOLO === "bank" ? ["train", "exams", "quiz", "problems", "prob", "practice", "wz", "path", "ch", "topic"] : ["today"];
  if (SOLO) document.body.classList.add("solo", "mz");
  function header() {
    const u = A.user();
    if (SOLO) { const br = $(".brand"); if (br) br.setAttribute("href", SOLOHOME); $("#who").innerHTML = '<button id="solox" class="btn ghost">🏠 الرئيسية</button>'; $("#solox").onclick = () => { if (window.opener && !window.opener.closed) { try { window.opener.focus(); } catch (_) {} window.close(); } else location.href = "../../" + encodeURI("منصة الفيزياء.html"); }; return; }
    $("#demo").hidden = true; // ملاحظة الوضع التجريبي تظهر في «حسابي» فقط
    if (A.mode === "classroom") { // داخل واجهة بدء الدرس (منصة الفيزياء.html ← ملفات-المنصة/منصة): زر يعود إليها من كل شاشة
      $("#who").innerHTML = (START ? '<button id="starthome" class="btn ghost">🏠 واجهة الدرس</button> ' : "") + '<span class="small">نسخة الصف</span>';
      if (START) $("#starthome").onclick = () => { location.href = START; }; return; }
    $("#who").innerHTML = u ? esc(u.kind === "teacher" ? "الأستاذ" : u.kind === "guest" ? "زائر" : u.name.split(" ")[0]) + ' <button id="out">خروج</button>' : "";
    let gs = $("#gstrip");
    if (u && u.kind === "guest") {
      if (!gs) { gs = document.createElement("div"); gs.id = "gstrip"; gs.className = "gstrip"; view.parentNode.insertBefore(gs, view); }
      gs.innerHTML = `<span>تتصفّح كزائر${u.gname ? " (" + esc(u.gname) + ")" : ""}: لا يُحفظ شيء.</span> <a href="#/login" id="greg">سجّل باسمك لتحفظ تقدمك</a>`;
      $("#greg").onclick = async (e) => { e.preventDefault(); await A.signOut(); go("#/login"); };
    } else if (gs) gs.remove();
    const o = $("#out"); if (o) o.onclick = async () => { await A.signOut(); go("#/login"); };
  }

  /* ------------------------- الدخول ------------------------- */
  // معرّف عشوائي لهذا الجهاز (لحدّ الحسابات لكل جهاز عند التسجيل)، لا يحمل شيئاً عن صاحبه
  const devId = () => { try { let d = localStorage.getItem("kanz-dev"); if (!d) { d = "d" + Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem("kanz-dev", d); } return d; } catch (e) { return ""; } };
  const AR_NAME = /^[\u0621-\u064A\u0671-\u06D3\u0640 ]+$/;
  function pageLogin() {
    const rinv = A.room && ((sessionStorage.getItem("afterLogin") || "").match(/^#\/room\/(\d{4})/) || [])[1];
    // على الهاتف: الخطوة الأولى تثبيت التطبيق ثم التسجيل من داخله (إلا القادم إلى مسابقة جارية، فيسجّل فوراً)
    const step1 = !rinv && canInstall() && matchMedia("(pointer:coarse)").matches && innerWidth < 900 && !sessionStorage.getItem("kanz-skipinst");
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `${rinv ? `<div class="card rinv" id="rinv"><b>مسابقة فيزياء مباشرة ⚔️</b><span>اكتب اسمك ومدرستك لتدخل الغرفة</span></div>` : ""}<div class="hero"><div class="lgos"><img class="lgo" src="dahr-256.png" alt="الدهر"><img class="lgo" src="umaraa-256.png" alt="مدارس الأمراء الأهلية"></div><h1>أهلاً بك في «كنز الفيزياء»</h1>
      <p class="mute">الشرح التفاعلي، والمختبرات، والامتحانات، في مكان واحد</p></div>
      ${A.quick ? `${step1 ? `<ol class="steps" id="steps"><li class="on">ثبّت التطبيق</li><li>سجّل</li><li>فعّل الإشعارات</li></ol>
        <div class="card step1" id="step1"><img src="icon-192.png" alt=""><b>الخطوة الأولى: ثبّت «كنز الفيزياء» على هاتفك</b><span class="small mute">يفتح بنقرة من شاشة هاتفك كأي تطبيق، وتصلك منه التنبيهات. ثم تسجّل من داخله.</span>
        <button type="button" class="btn gold block" id="ins1">ثبّت التطبيق</button><button type="button" class="later">سجّل الآن وثبّت لاحقاً</button></div>` : ""}<form id="qf" class="card quick"${step1 ? " hidden" : ""}><p class="qh"><b>ادخل مجاناً في ثوانٍ</b><span class="small mute">كل فصول السادس العلمي مفتوحة لك</span></p>
        <div id="qerr" class="err" hidden></div>
        <label>اسمك الثلاثي<input id="qn" autocomplete="name" placeholder="مثلاً: علي حسن محمد" maxlength="80" required><span class="small mute">اكتبه صحيحاً: هو الاسم الذي يظهر على بطاقة نتيجتك وشهادة التفوق.</span></label>
        <label>محافظتك<select id="qg" required><option value="">اختر المحافظة</option>${GROW.GOVS.map((g) => `<option>${g}</option>`).join("")}</select></label>
        <label id="qaw" hidden>القضاء أو الناحية <span class="small mute">(اختياري)</span><select id="qa"></select></label>
        <label>مدرستك<input id="qs" list="qsl" placeholder="مثلاً: إعدادية الكرخ" maxlength="80" autocomplete="off" required><datalist id="qsl"></datalist></label>
        <label>رقم هاتفك<input id="qp" class="ltr" inputmode="tel" autocomplete="tel" placeholder="07XXXXXXXXX" maxlength="14" required><span class="small mute">رقمك أنت، تدخل به حسابك من أي هاتف.</span></label>
        <label>رمز سري من ٤ أرقام<input id="qpin" class="ltr" type="password" inputmode="numeric" autocomplete="new-password" maxlength="4" required><span class="small mute">احفظه: تدخل به مع رقم هاتفك إن غيّرت هاتفك.</span></label>
        <button class="btn gold block" id="qgo">ادخل المنصة</button>
        <p class="small mute center" style="margin:6px 0 0">المدرسة والمحافظة لمعرفة أين وصلت المنصة فقط، ولا يراها غير الأستاذ.</p></form>
        <p class="center"><a href="#/public">عندي حساب: أدخل برقم هاتفي ورمزي السري</a></p><p class="center small"><a class="tlogin" href="#/public">دخول الأستاذ</a></p>`
      : `<div class="gate"><a href="#/public"><b>ادخل المنصة</b><span>سجّل برقم هاتفك، وكل الفصول مفتوحة لك مجاناً</span></a></div>`}
      ${A.guest && !rinv ? `<p class="center glink"><a href="#/guest">تصفّح كزائر (للمدرسين وأولياء الأمور)</a></p>` : ""}
      <p class="small center" id="setupL" hidden><a href="#/setup">إعداد حساب الأستاذ (أول مرة)</a></p>`;
    if (A.status) A.status().then((r) => { if (!r.ready && $("#setupL")) $("#setupL").hidden = false; }).catch(() => {});
    if (rinv) A.room.peek(rinv).then((r) => { const b = $("#rinv b"); if (b) b.textContent = (r.owner || "صديقك") + " يدعوك لمسابقة فيزياء مباشرة ⚔️"; }).catch(() => {});
    if ($("#qg")) $("#qg").onchange = async () => {
      const g = $("#qg").value, ar2 = GROW.areasOf(g);
      $("#qa").innerHTML = `<option value="">اختر (أو اتركه)</option>${ar2.map((a) => `<option>${a}</option>`).join("")}<option>منطقة أخرى</option>`; $("#qaw").hidden = !ar2.length;
      const list = g && A.schools ? await A.schools(g) : []; $("#qsl").innerHTML = list.map((x) => `<option value="${esc(x)}">`).join("");
    };
    if ($("#ins1")) $("#ins1").onclick = () => install();
    if ($("#step1")) $("#step1 .later").onclick = () => { sessionStorage.setItem("kanz-skipinst", "1"); $("#step1").hidden = true; $("#qf").hidden = false;
      const li = view.querySelectorAll("#steps li"); li[0].classList.remove("on"); li[0].classList.add("skip"); li[1].classList.add("on"); $("#qn").focus(); };
    if ($("#qf")) $("#qf").onsubmit = async (e) => {
      e.preventDefault(); const er = $("#qerr"), b = $("#qgo"); er.hidden = true; const nm = $("#qn").value.trim().replace(/\s+/g, " ");
      if (!AR_NAME.test(nm)) { er.textContent = "اكتب اسمك الثلاثي بالعربية، بلا أرقام ولا رموز"; er.hidden = false; return; }
      if (nm.split(" ").length < 3) { er.textContent = "اكتب اسمك الثلاثي (ثلاث كلمات)"; er.hidden = false; return; }
      if (!/^\s*(07|٠٧)[\d٠-٩]{9}\s*$/.test($("#qp").value)) { er.textContent = "اكتب رقم هاتفك كاملاً، مثل 07701234567"; er.hidden = false; return; }
      if (!/^[\d٠-٩]{4}$/.test($("#qpin").value)) { er.textContent = "الرمز السري ٤ أرقام"; er.hidden = false; return; }
      if (!$("#qg").value) { er.textContent = "اختر محافظتك"; er.hidden = false; return; }
      if ($("#qs").value.trim().length < 3) { er.textContent = "اكتب اسم مدرستك"; er.hidden = false; return; }
      busy(b, true);
      try { await A.quick(Object.assign({ name: nm, gov: $("#qg").value, area: $("#qa").value, school: $("#qs").value.trim(), phone: $("#qp").value.trim(), pin: $("#qpin").value, dev: devId() }, GROW.signupExtra()));
        const nx = sessionStorage.getItem("afterLogin"); sessionStorage.removeItem("afterLogin"); go(nx || "#/home"); }
      catch (x) { er.textContent = x.message; er.hidden = false; } finally { busy(b, false); }
    };
  }

  // الزائر: نقرة واحدة لنوعه، ثم يتصفّح كل شيء بلا حساب ولا يُحفظ له شيء
  function pageGuest() {
    if (!A.guest) return go("#/login");
    const T = [["teacher", "مدرّس", "ترى ما يتعلّمه الطلاب وكيف يُمتحنون", "user"], ["parent", "وليّ أمر", "ترى ما يدرسه ابنك أو ابنتك", "star"], ["student", "طالب", "تجرّب المنصة قبل أن تسجّل", "bolt"]];
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/login">→ الدخول</a></p><h1>تصفّح كزائر</h1>
      <p class="mute">تصفّح كل الفصول والشرح والمختبر والامتحانات بلا تسجيل. لا يُحفظ شيء: لا تقدّم ولا درجات، وتزول عند إغلاق المنصة.</p>
      <h2>من أنت؟</h2><div class="gtypes" id="gtypes">${T.map(([v, t, d, ic]) => `<button type="button" class="act" data-g="${v}">${IC[ic] || ""}<span><b>${t}</b><span>${d}</span></span></button>`).join("")}</div>
      <p class="small mute">نعدّ الزوار حسب النوع فقط، بلا أسماء.</p>`;
    view.querySelectorAll("#gtypes button").forEach((b) => (b.onclick = () => { A.guest(b.dataset.g); go("#/home"); }));
  }

  // أول تشغيل على الخادم: إنشاء حساب الأستاذ برمز الإعداد الموجود في مجلد البيانات
  function pageSetup() {
    if (!A.setup) return go("#/login");
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<h1>إعداد حساب الأستاذ</h1><p class="mute">مرة واحدة فقط. رمز الإعداد تجده في الملف SETUP-CODE.txt داخل مجلد بيانات المنصة على الخادم.</p>
      <div id="err" class="err" hidden></div>
      <form id="f" class="card"><label>رمز الإعداد<input id="code" class="ltr" required></label><label>الاسم<input id="name" value="الأستاذ عبد الحسن الدهر"></label>
      <label>رقم الهاتف<input id="phone" class="ltr" inputmode="tel" required></label><label>كلمة المرور (٤ أرقام على الأقل)<input id="pw" type="password" class="ltr" inputmode="numeric" minlength="4" required></label>
      <button class="btn block">إنشاء حساب الأستاذ</button></form>`;
    $("#f").onsubmit = async (e) => { e.preventDefault(); const b = e.target.querySelector("button"); busy(b, true);
      try { await A.setup({ code: $("#code").value, name: $("#name").value, phone: $("#phone").value, password: $("#pw").value }); go("#/teacher"); }
      catch (x) { $("#err").textContent = x.message; $("#err").hidden = false; } finally { busy(b, false); } };
  }

  function pageSchool() {
    let stream = null, timer = null, pendingToken = null;
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<h1>الدخول ببطاقة المدرسة</h1>
      <div class="tabs"><button data-t="cam" class="on">مسح البطاقة</button><button data-t="code">رقم الطالب</button></div>
      <div id="err" class="err" hidden></div>
      <section data-p="cam" class="card">
        <p class="small mute">وجّه الكاميرا إلى رمز QR في بطاقة المدرسة.</p>
        <div class="cam"><video id="vid" playsinline muted></video></div>
        <p class="small mute" id="camMsg"></p>
        <button class="btn block" id="camGo">تشغيل الكاميرا</button>
      </section>
      <section data-p="code" class="card" hidden>
        <form id="fCode"><label>رقم الطالب<input class="ltr" id="code" inputmode="numeric" autocomplete="username" required></label>
        <label>الرمز السري<input class="ltr" id="pin" type="password" inputmode="numeric" maxlength="6" autocomplete="current-password" required></label>
        <button class="btn block">دخول</button></form>
      </section>
      <section id="pinStep" class="card" hidden><form id="fPin"><p id="pinHi"></p>
        <label>الرمز السري<input class="ltr" id="pin2" type="password" inputmode="numeric" maxlength="6" required></label>
        <button class="btn block">دخول</button></form></section>
      <p class="small mute">رقم الطالب والرمز السري هما نفسهما في نظام المدرسة.</p>`;
    const err = (m) => { const e = $("#err"); e.textContent = m || ""; e.hidden = !m; };
    const stop = () => { clearInterval(timer); timer = null; if (stream) stream.getTracks().forEach((t) => t.stop()); stream = null; };
    view._cleanup = stop;
    view.querySelectorAll("[data-t]").forEach((b) => (b.onclick = () => {
      view.querySelectorAll("[data-t]").forEach((x) => x.classList.toggle("on", x === b));
      view.querySelectorAll("[data-p]").forEach((p) => (p.hidden = p.dataset.p !== b.dataset.t));
      if (b.dataset.t !== "cam") stop();
    }));
    async function login(args, btn) {
      err(""); busy(btn, true);
      try {
        const r = await A.schoolLogin(args);
        if (r && r.need_pin) { stop(); pendingToken = args.token; $("#pinHi").textContent = "مرحباً " + r.name + "، اكتب رمزك السري."; $("#pinStep").hidden = false; view.querySelectorAll("[data-p]").forEach((p) => (p.hidden = true)); $("#pin2").focus(); return; }
        stop(); go("#/home");
      } catch (e) { err(e.message); } finally { busy(btn, false); }
    }
    $("#fCode").onsubmit = (e) => { e.preventDefault(); login({ code: A.latin($("#code").value.trim()), pin: A.latin($("#pin").value.trim()) }, e.submitter); };
    $("#fPin").onsubmit = (e) => { e.preventDefault(); login({ token: pendingToken, pin: A.latin($("#pin2").value.trim()) }, e.submitter); };
    $("#camGo").onclick = async () => {
      err("");
      try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } }); }
      catch (e) { err("لم نتمكن من فتح الكاميرا. اسمح للمتصفح باستعمالها، أو ادخل برقم الطالب."); return; }
      const v = $("#vid"); v.srcObject = stream; await v.play(); $("#camGo").hidden = true; $("#camMsg").textContent = "جارٍ البحث عن الرمز…";
      const det = "BarcodeDetector" in window ? new window.BarcodeDetector({ formats: ["qr_code"] }) : null;
      if (!det) await loadLib(VQ("lib/jsqr.js"), "jsQR");
      const cv = document.createElement("canvas"), cx = cv.getContext("2d", { willReadFrequently: true });
      timer = setInterval(async () => {
        if (!v.videoWidth) return;
        let txt = null;
        try {
          if (det) { const r = await det.detect(v); txt = r[0] && r[0].rawValue; }
          else { cv.width = 480; cv.height = Math.round((480 * v.videoHeight) / v.videoWidth); cx.drawImage(v, 0, 0, cv.width, cv.height); const im = cx.getImageData(0, 0, cv.width, cv.height); const q = window.jsQR(im.data, im.width, im.height); txt = q && q.data; }
        } catch (e) {}
        if (!txt || !timer) return;
        const m = /[?&]t=([A-Za-z0-9]{16,64})/.exec(txt) || /^([A-Za-z0-9]{20,64})$/.exec(txt.trim());
        if (!m) { $("#camMsg").textContent = "هذا ليس رمز بطاقة المدرسة."; return; }
        clearInterval(timer); timer = -1; $("#camMsg").textContent = "تم قراءة البطاقة…";
        login({ token: m[1] });
      }, 300);
    };
  }

  function pagePublic() {
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<h1>الدخول برقم الهاتف</h1>
      <div class="tabs"><button data-t="in" class="on">دخول</button><button data-t="up">حساب جديد</button></div>
      <div id="err" class="err" hidden></div>
      <form id="f" class="card">
        <label data-up hidden>الاسم الثلاثي<input id="name" autocomplete="name"></label>
        <label data-up hidden>المحافظة<select id="gov"><option value="">اختر محافظتك</option>${GROW.GOVS.map((g) => `<option>${g}</option>`).join("")}</select></label>
        <label data-up hidden>المدرسة<input id="school" placeholder="مثلاً: ثانوية الأمراء للبنين" maxlength="80"></label>
        <p data-up hidden class="small mute">نسأل عن مدرستك ومحافظتك لنعرف أين وصلت المنصة فقط. لا يراها أحد غير الأستاذ، ولا تظهر لأي طالب.</p>
        <label>رقم الهاتف<input class="ltr" id="phone" inputmode="tel" autocomplete="tel" placeholder="07XXXXXXXXX" required></label>
        <label>الرمز السري أو كلمة المرور<input class="ltr" id="pass" type="password" autocomplete="current-password" minlength="4" required></label>
        <button class="btn block" id="go">دخول</button>
      </form>
      <p class="small mute">كل فصول السادس العلمي مفتوحة لك مجاناً بعد التسجيل.</p>`;
    let mode = "in";
    const err = (m) => { const e = $("#err"); e.textContent = m || ""; e.hidden = !m; };
    view.querySelectorAll("[data-t]").forEach((b) => (b.onclick = () => {
      mode = b.dataset.t; view.querySelectorAll("[data-t]").forEach((x) => x.classList.toggle("on", x === b));
      view.querySelectorAll("[data-up]").forEach((x) => (x.hidden = mode !== "up")); $("#go").textContent = mode === "up" ? "إنشاء الحساب" : "دخول";
      $("#pass").autocomplete = mode === "up" ? "new-password" : "current-password"; err("");
    }));
    $("#f").onsubmit = async (e) => {
      e.preventDefault(); err(""); const b = $("#go"); busy(b, true);
      try {
        const a = { name: $("#name").value, phone: $("#phone").value, password: $("#pass").value };
        if (mode === "up") { if (!$("#gov").value) throw new Error("اختر محافظتك"); if ($("#school").value.trim().length < 3) throw new Error("اكتب اسم مدرستك"); Object.assign(a, { gov: $("#gov").value, school: $("#school").value.trim() }, GROW.signupExtra()); }
        await (mode === "up" ? A.signUp(a) : A.signIn(a));
        go(sessionStorage.getItem("afterLogin") || "#/home"); sessionStorage.removeItem("afterLogin");
      } catch (x) { err(x.message); } finally { busy(b, false); }
    };
  }

  /* ------------------------- الرئيسية ------------------------- */
  /* ===================== التصميم الجديد: الأيقونات والتقدم والتنقل ===================== */
  const ORD = ["", "الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع"];
  const chN = (n) => "الفصل " + (ORD[+n] || ar(n));
  const fixT = (t) => String(t || "").replace(/^الفصل ([٠-٩0-9]+):/, (m, d) => chN(+API.latin(d)) + ":");
  const IC = {
    bell: '<svg class="ic" viewBox="0 0 48 48" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="c1"><path d="M14 32V22a10 10 0 0 1 20 0v10l3 4H11z"/></g><g class="c2"><path d="M20 40a4 4 0 0 0 8 0M24 8v4"/></g></svg>',
    inst: '<svg class="ic" viewBox="0 0 48 48" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="c1"><rect x="13" y="4" width="22" height="40" rx="5"/><path d="M21 38h6"/></g><g class="c2"><path d="M24 12v15M18 21l6 6 6-6"/></g></svg>',
    calc: '<svg class="ic" viewBox="0 0 48 48" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="c1"><rect x="10" y="5" width="28" height="38" rx="5"/><path d="M16 13h16"/></g><g class="c2"><path d="M17 23h4M19 21v4M27 23h4M17 33l4 4M21 33l-4 4M27 33h4M27 37h4"/></g></svg>',
    lock: '<svg class="ic lk" viewBox="0 0 48 48" fill="none" stroke-width="3" stroke-linecap="round" aria-label="مقفل"><g class="c1"><rect x="11" y="21" width="26" height="20" rx="4"/><path d="M17 21v-5a7 7 0 0 1 14 0v5"/></g></svg>',
    sun: '<svg class="ic" viewBox="0 0 48 48" fill="none" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><g class="c2"><circle cx="24" cy="24" r="9"/><path d="M24 5v5M24 38v5M5 24h5M38 24h5M10.5 10.5l3.5 3.5M34 34l3.5 3.5M10.5 37.5l3.5-3.5M34 14l3.5-3.5"/></g></svg>',
    path: '<svg class="ic" viewBox="0 0 48 48" fill="none" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><g class="c1"><path d="M10 40c0-8 8-8 14-14s4-14 14-14"/><circle cx="10" cy="40" r="4"/><circle cx="24" cy="26" r="4"/><circle cx="38" cy="12" r="4"/></g></svg>',
    atom: '<svg class="ic" viewBox="0 0 48 48" fill="none" stroke-width="2.4" aria-hidden="true"><circle class="f3" cx="24" cy="24" r="3.5"/><g class="c3 orbit"><ellipse cx="24" cy="24" rx="19" ry="7.5"/><ellipse cx="24" cy="24" rx="19" ry="7.5" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="19" ry="7.5" transform="rotate(120 24 24)"/></g></svg>',
    bolt: '<svg class="ic" viewBox="0 0 48 48" fill="none" stroke-width="2.6" stroke-linejoin="round" aria-hidden="true"><path class="c2" d="M27 4L11 27h12l-3 17 17-24H25z"/></svg>',
    exam: '<svg class="ic" viewBox="0 0 48 48" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="c1"><rect x="10" y="6" width="28" height="36" rx="4"/><path d="M17 16h14M17 24h14M17 32h8"/></g></svg>',
    user: '<svg class="ic" viewBox="0 0 48 48" fill="none" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><g class="c3"><circle cx="24" cy="17" r="8"/><path d="M8 42c2-9 8-13 16-13s14 4 16 13"/></g></svg>',
    book: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke-width="1.8" aria-hidden="true"><path class="c1" d="M4 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-5a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h5z"/></svg>',
    flask: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path class="c3" d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/></svg>',
    qmark: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><g class="c2"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/></g></svg>',
    pen: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path class="c1" d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/></svg>',
    cards: '<svg class="ic" viewBox="0 0 48 48" fill="none" stroke-width="2.6" stroke-linejoin="round" aria-hidden="true"><g class="c3"><rect x="6" y="12" width="26" height="30" rx="4"/><path d="M16 6h22a4 4 0 0 1 4 4v24"/></g></svg>',
    star: '<svg class="ic" viewBox="0 0 48 48" fill="none" stroke-width="2.6" stroke-linejoin="round" aria-hidden="true"><path class="c2" d="M24 5l5.6 12 13 1.4-9.7 8.8 2.7 12.8L24 33.5 12.4 40l2.7-12.8L5.4 18.4l13-1.4z"/></svg>',
    note: '<svg class="ic" viewBox="0 0 48 48" fill="none" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><g class="c1"><path d="M10 6h22l8 8v28H10z"/><path d="M17 22l14 14M31 22L17 36"/></g></svg>',
    chart: '<svg class="ic" viewBox="0 0 48 48" fill="none" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path class="c1" d="M6 40V20M18 40V8M30 40V26M42 40V14"/></svg>',
    target: '<svg class="ic" viewBox="0 0 48 48" fill="none" stroke-width="2.6" aria-hidden="true"><g class="c2"><circle cx="24" cy="24" r="18"/><circle cx="24" cy="24" r="10"/><circle cx="24" cy="24" r="3"/></g></svg>',
    card: '<svg class="ic" viewBox="0 0 48 48" fill="none" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><g class="c2"><rect x="5" y="12" width="38" height="26" rx="4"/><path d="M5 20h38M12 31h8"/></g></svg>',
    fire: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z"/></svg>',
  };
  const BK = {}; const bankOf = (ch) => BK[ch] || (BK[ch] = A.bank(ch).catch((e) => { delete BK[ch]; throw e; }));
  const NAVI = [["home", "يومي", "sun"], ["path", "المسار", "path"], ["lab", "المختبر", "atom"], ["train", "تدرّب", "bolt"], ["me", "حسابي", "user"]];
  function nav(cur) {
    let n = $(".nav");
    if (!cur) { if (n) n.remove(); document.body.classList.remove("hasnav"); return; }
    if (!n) {
      n = document.createElement("nav"); n.className = "nav"; n.setAttribute("aria-label", "الأقسام");
      n.innerHTML = NAVI.map(([k, t, i]) => `<a href="#/${k}" data-k="${k}">${IC[i]}<span>${t}</span></a>`).join("");
      document.body.appendChild(n); document.body.classList.add("hasnav");
    }
    n.querySelectorAll("a").forEach((a) => a.classList.toggle("on", a.dataset.k === cur));
  }
  const NAVOF = { home: "home", path: "path", hwpath: "path", ch: "path", topic: "path", practice: "train", wz: "train", problems: "train", prob: "train", lab: "lab", train: "train", exams: "train", quiz: "train", exam: "train", paper: "train", papers: "train", marking: "me", placement: "home", me: "me", activate: "me", teacher: "me", admin: "me", today: "home", about: "me", class: "home", reach: "home", update: "home", room: "train" };

  // التقدم محفوظ في الجهاز لكل حساب: أيام النشاط، مستوى كل سؤال، صندوق البطاقات، الأخطاء، آخر موضوع
  const day = (d) => (d || new Date()).toISOString().slice(0, 10);
  const isG = () => (A.user() || {}).kind === "guest";
  const noShare = () => A.mode === "classroom" || isG(); // لا بطاقة نتيجة ولا تحدٍّ باسم أحد في نسخة الصف ولا للزائر
  const PK = () => "plat-prog:" + ((A.user() || {}).id || "x");
  function prog() { const p = loadJ(PK(), {}); p.days = p.days || {}; p.m = p.m || {}; p.box = p.box || {}; p.wrong = p.wrong || {}; p.wz = p.wz || {}; p.goal = p.goal || 10; return p; }
  // يُحفظ في الهاتف فوراً، وعلى الخادم بعد ثانيتين من آخر تغيير (ليبقى التقدم عند تغيير الهاتف)
  let pushT = null;
  const saveP = (p) => { p.ts = Date.now(); saveJ(PK(), p); if (A.pushProg) { clearTimeout(pushT); pushT = setTimeout(() => A.pushProg(prog()).catch(() => {}), 2000); } };
  let pulled = false;
  async function pullProg() {
    if (pulled || !A.pullProg || !A.user() || isG()) return; pulled = true;
    try { const r = await A.pullProg(); const loc = loadJ(PK(), null);
      if (r && r.data && (!loc || (r.data.ts || 0) > (loc.ts || 0))) saveJ(PK(), r.data);
      else if (loc && (!r || !r.data || (loc.ts || 0) > (r.data.ts || 0))) A.pushProg(loc).catch(() => {});
    } catch (e) { pulled = false; }
  }
  function did(n) { const p = prog(); p.days[day()] = (p.days[day()] || 0) + (n || 1); saveP(p); }
  function streak(p) { let s = 0, d = new Date(); if (!p.days[day(d)]) d.setDate(d.getDate() - 1); while (p.days[day(d)]) { s++; d.setDate(d.getDate() - 1); } return s; }
  function rate(q, ch, s) { // s: 2 صح، 1 جزئياً، 0 خطأ
    const p = prog(), k = q.id; const lv = p.m[k] || 0;
    p.m[k] = s === 2 ? Math.min(4, lv + 1) : s === 1 ? lv : Math.max(0, lv - 1);
    const b = p.box[k] || { b: 0 }; b.b = s === 2 ? Math.min(5, b.b + 1) : s === 1 ? b.b : 0; b.ch = ch;
    b.due = day(new Date(Date.now() + [0, 1, 3, 7, 14, 30][b.b] * 864e5)); p.box[k] = b;
    if (s === 0) p.wrong[k] = ch; else if (s === 2) delete p.wrong[k];
    p.days[day()] = (p.days[day()] || 0) + 1; saveP(p);
  }
  // المسألة الوزارية (تدريب الوزاريات): يُحفظ آخر تقييم للطالب (٢ صح، ١ جزئياً، ٠ لم يعرف). لا تدخل دفتر الأخطاء ولا البطاقات (هما لأسئلة الشرح)
  function rateWz(w, s) { const p = prog(); p.wz[w.id] = s; p.days[day()] = (p.days[day()] || 0) + 1; saveP(p); }
  const qPool = (bank) => bank.qs.filter((q) => !SKIP.includes(q.tag));
  function topicLv(p, bank, t) { const qs = qPool(bank).filter((q) => q.t === t); if (!qs.length) return { lv: 0, n: 0, touched: false }; let s = 0, tch = false; qs.forEach((q) => { if (p.m[q.id] != null) tch = true; s += p.m[q.id] || 0; }); return { lv: Math.round(s / qs.length), n: qs.length, touched: tch, pct: Math.round((25 * s) / qs.length) }; }
  const LVN = ["جديد", "بدأت", "جيد", "متقن", "ممتاز"];
  const lvDots = (lv) => `<span class="lvl" aria-label="${LVN[lv]}">${[1, 2, 3, 4].map((i) => `<i class="${i <= lv ? "on" : ""}"></i>`).join("")}</span>`;
  function ringSvg(v, max) { const c = 2 * Math.PI * 22, f = Math.min(1, max ? v / max : 0) * c; return `<svg class="ring" viewBox="0 0 54 54" aria-hidden="true"><circle class="bg" cx="27" cy="27" r="22"/><circle class="fg" cx="27" cy="27" r="22" stroke-dasharray="${f.toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 27 27)"/></svg>`; }
  // الملزمة صفحة كبيرة يحتفظ بها المتصفح، وقد يعيد فتح نسخته المحفوظة ساعاتٍ بعد تغيّرها على الخادم (ولا زر تحديث داخل التطبيق المثبَّت).
  // نسأل الخادم عن بصمة نسختها الحالية (طلب HEAD صغير، مرة كل خمس دقائق) ونضعها في رابط «الشرح» (?b=…): إذا تغيّرت الملزمة تغيّر الرابط
  // ففُتحت الجديدة. إن لم يعلن الخادم بصمة أو تعذّر سؤاله بقي الرابط كما هو. فحوصها: tools/tests/bookfresh.test.js
  const bookVer = {};
  const bookPage = (part) => (C.bookBase || "../app/") + "part" + part + "/index.html";
  function bookStamp(part) {
    const k = bookVer[part], now = Date.now(); if (k && now - k.at < 5 * 60e3) return k.p;
    const o = (bookVer[part] = { at: now, v: k ? k.v : "" }), off = A.mode === "classroom" || !/^https?:$/.test(location.protocol);
    o.p = (off ? Promise.resolve("") : fetch(bookPage(part), { method: "HEAD", cache: "no-store" }).then((r) => (r.ok ? ((r.headers.get("etag") || r.headers.get("last-modified") || "").match(/[A-Za-z0-9]/g) || []).join("").slice(-16) : ""), () => "")).then((v) => (o.v = v || o.v));
    return o.p;
  }
  const bookUrl = (ch, part) => bookPage(part) + ((bookVer[part] || {}).v ? "?b=" + bookVer[part].v : "") + "#" + (ch === 1 ? "N1Logo.dc.html" : "N" + ch + "P03.dc.html");
  const bookA = (ch, part) => `<a data-book="${part}" href="${bookUrl(ch, part)}">${IC.book}الشرح</a>`;
  const bookFresh = (part) => bookStamp(part).then((v) => { if (v) view.querySelectorAll('a[data-book="' + part + '"]').forEach((a) => a.setAttribute("href", a.getAttribute("href").replace(/index\.html(\?b=[^#]*)?#/, "index.html?b=" + v + "#"))); });
  // شرح الواجبات: صفحات خارج المنصة. hwBase عنوانها العام (موقع المدرسة يخدم مجلد المنصة وحده، فالرابط النسبي ../wN لا يعمل فيه)، وتُفتح في نافذة فوق المنصة
  // نسخة الصف: شاشات الصف متصلة بالإنترنت، فملزمة الواجبات من موقع المدرسة وشرحها من صفحات الشرح العامة (نافذة فوق نسخة الصف)
  const CLSNET = A.mode === "classroom", HWW = CLSNET ? "https://hasanaldahar-ux.github.io/sharh/" : C.hwBase || "../", HWAPP = CLSNET ? "https://alumaraa-school.com/physics/app/" : C.bookBase || "app/";
  const hwUrl = (ch) => HWW + "w" + ch + "/1/";
  const hwPage = (ch, pg) => HWW + "w" + ch + "/" + pg + "/"; // صفحة شرح مسألة بعينها (فيها الشرح الصوتي)
  // ملزمة الواجبات نفسها (PDF) في تطبيق القلم app/hw/: h1 للفصول ١-٤ و h2 للفصول ٥-٩. الرقم: صفحة عنوان الفصل في الملف.
  // صفحة الملف لصفحة الفصل المطبوعة k = بداية الفصل + ١ (صفحة الشعار) + k
  const HWB = { 1: ["h1", 3], 2: ["h1", 59], 3: ["h1", 101], 4: ["h1", 155], 5: ["h2", 3], 6: ["h2", 25], 7: ["h2", 65], 8: ["h2", 79], 9: ["h2", 99] };
  const hwBook = (ch, k) => { const b = HWB[ch]; return !b ? null : HWAPP + "hw/?book=" + b[0] + "&p=" + (k ? b[1] + 1 + k : b[1]); };
  const hwBookA = (ch) => (hwBook(ch) ? `<a class="hwb" href="#/hwpath/${ch}">${IC.book}ملزمة الواجبات</a>` : ""); // مسار واجبات الفصل (#/hwpath/N)
  const hwA = (hw) => `<a href="${hw}"${/^https?:/.test(hw) ? ' target="_blank" rel="noopener"' : ""}>${IC.pen}الواجبات</a>`;
  function setLast(o) { const p = prog(); p.last = o; saveP(p); }
  async function chapterPct(p, ch) { try { const b = await bankOf(ch); const ts = b.topics.map((t) => topicLv(p, b, t.num)).filter((x) => x.n); return ts.length ? Math.round(ts.reduce((s, x) => s + x.pct, 0) / ts.length) : 0; } catch (e) { return 0; } }

  /* ------------------------- المسائل: معطيات متغيرة وتصحيح آلي وتلميحات ------------------------- */
  const PB = {}; const probsOf = (ch) => PB[ch] || (PB[ch] = A.problems(ch).catch(() => { delete PB[ch]; return { ch, items: [] }; }));
  const PK0 = { h: 6.63e-34, c: 3e8, e: 1.6e-19, me: 9.11e-31, e0: 8.85e-12, pi: Math.PI, sqrt: Math.sqrt, cbrt: Math.cbrt, pow: Math.pow, abs: Math.abs,
    cosd: (x) => Math.cos((x * Math.PI) / 180), sind: (x) => Math.sin((x * Math.PI) / 180), asind: (x) => (Math.asin(x) * 180) / Math.PI, atand: (x) => (Math.atan(x) * 180) / Math.PI };
  function pev(ex, env) { const o = { ...PK0, ...env }, k = Object.keys(o); return Function(...k, '"use strict";return (' + ex + ");")(...k.map((x) => o[x])); }
  const SUP = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
  function fmtN(x) {
    if (!isFinite(x)) return "—"; if (x === 0) return "0";
    const a = Math.abs(x);
    if (a >= 1e5 || a < 1e-3) { const e = Math.floor(Math.log10(a)); let m = +(x / Math.pow(10, e)).toPrecision(3); return m + "×10" + String(e).replace(/./g, (d) => SUP[d]); }
    const r = +x.toPrecision(a >= 100 ? 4 : 3); return String(Math.abs(r - Math.round(r)) < 1e-9 ? Math.round(r) : r);
  }
  function ptpl(s, env) {
    return String(s || "").replace(/\{=([^{}]+)\}/g, (m, ex) => { try { return fmtN(pev(ex, env)); } catch (e) { return "?"; } })
      .replace(/\{([A-Za-z]\w*)\}/g, (m, k) => (k in env ? String(env[k]) : m))
      .replace(/\$([^$]+)\$/g, (m, t) => `<span class="mth" dir="ltr">${t.replace(/_\{([^}]*)\}|_([A-Za-z0-9]+)/g, (q, a, b) => "<sub>" + (a || b) + "</sub>").replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")}</span>`);
  }
  function penv(it) { const e = {}; if (it.rows) Object.assign(e, pick(it.rows)); for (const k in it.vars || {}) e[k] = pick(it.vars[k]); return e; }
  // المعطيات بفهارسها (رقم صف المعطيات وفهرس قيمة كل متغير): هكذا تُحفظ مسألة الورقة التي يصحّحها الأستاذ، فتُعاد كتابتها عنده بالأرقام نفسها
  function penvI(it) { const r = it.rows ? Math.floor(Math.random() * it.rows.length) : null, v = {}; for (const k in it.vars || {}) v[k] = Math.floor(Math.random() * it.vars[k].length); return { r, v, env: penvOf(it, r, v) }; }
  function penvOf(it, r, v) { // يعيد null إن لم تطابق الفهارس المسألة (تغيّر بنك المسائل بعد الامتحان)
    const e = {}; if (it.rows) { if (!Number.isInteger(r) || !it.rows[r]) return null; Object.assign(e, it.rows[r]); }
    for (const k in it.vars || {}) { const i = (v || {})[k]; if (!Number.isInteger(i) || i < 0 || i >= it.vars[k].length) return null; e[k] = it.vars[k][i]; }
    return e;
  }
  function pnum(s) {
    let t = A.latin(String(s || "")).replace(/[٫,]/g, ".").replace(/\s+/g, "").replace(/−/g, "-");
    t = t.replace(/[x×*]10\^?\(?([+-]?\d+)\)?$/i, "e$1"); if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(t)) return NaN; return parseFloat(t);
  }
  const pOK = (x, ans) => Math.abs(x - ans) <= 0.02 * Math.abs(ans) + 1e-12;
  const probDone = (p, id) => ((p.pr || {})[id] || {}).best || 0;
  function savePr(id, pts) { const p = prog(); p.pr = p.pr || {}; const r = p.pr[id] || { best: 0, n: 0 }; r.best = Math.max(r.best, pts); r.n++; r.day = day(); p.pr[id] = r; p.days[day()] = (p.days[day()] || 0) + 1; saveP(p); }
  // مسألة اليوم من الدروس التي درسها الطالب فقط: فصول شعبته («أين وصلنا») أو الفصول حتى موضعه في «أين وصلت»، وفي فصل موضعه
  // الدروس حتى درسه. بلا موضع: الفصول التي ذكرها في اختبار المستوى. الفحص: tools/tests/daily.test.js
  async function dailyProblem(open, at, rc) {
    const pr = prog(), pl = (pr.place || {}).upto;
    // بلا «أين وصلت» ولا اختبار مستوى (نسخة الصف، الأستاذ): الفصول حتى آخر فصل فُتح
    let chs = rc && rc.chs && rc.chs.length ? rc.chs.slice() : at ? [1, 2, 3, 4, 5, 6, 7, 8, 9] : pl && pl.length ? pl.slice() : pr.last && pr.last.ch ? open.filter((c) => c <= pr.last.ch) : open;
    if (at) { chs = chs.filter((c) => c <= at.ch); if (!chs.includes(at.ch)) chs.push(at.ch); }
    chs = open.filter((c) => chs.includes(c));
    let upto = null; if (at) { const nums = (await bankOf(at.ch)).topics.map((t) => t.num), k = nums.indexOf(at.t); if (k >= 0) upto = new Set(nums.slice(0, k + 1)); }
    const all = []; for (const ch of chs) { const b = await probsOf(ch); b.items.forEach((it) => { if (!(upto && ch === at.ch && it.t && !upto.has(it.t))) all.push({ ch, it }); }); }
    if (!all.length) return null; let s = 0; const key = day() + ((A.user() || {}).id || ""); for (const c of key) s = (s * 31 + c.charCodeAt(0)) >>> 0;
    return all[s % all.length];
  }
  async function pageProblems() { const my$ = RSEQ;
    const [idx, open] = await Promise.all([index(), A.chapters()]); const p = prog();
    const rows = []; for (const c of idx) { if (!open.includes(c.ch)) { rows.push({ c, n: 0, done: 0, lock: true }); continue; } const b = await probsOf(c.ch); if (!b.items.length) continue; const done = b.items.filter((it) => probDone(p, it.id)).length; rows.push({ c, n: b.items.length, done, lock: !open.includes(c.ch) }); }
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/train">→ التدريب</a></p><h1>مسائل بتصحيح فوري</h1>
      <p class="mute">لكل طالب أرقام مختلفة. اكتب الناتج، والمنصة تصححه فوراً. إذا توقفت فاطلب تلميحاً: القانون، ثم التعويض، ثم الخطوة الأخيرة. الحل بلا تلميح يأخذ الدرجة كاملة.</p>
      <div class="grid">${rows.map(({ c, n, done, lock }) => `<a class="ch${lock ? " lock" : ""}" href="${lock ? "#/activate" : "#/prob/" + c.ch + "/all"}"><span class="n">${chN(c.ch)}</span><b>${esc(c.title)}</b><div class="bar"><i style="width:${n ? Math.round((100 * done) / n) : 0}%"></i></div><span class="small mute">${lock ? "يُفتح بالكارت" : ar(done) + " من " + ar(n) + " مسألة محلولة"}</span></a>`).join("")}</div>
      <p class="small mute">مسائل الفصل الثالث تُضاف قريباً.</p>`;
  }
  async function pageProb(ch, t, id) { const my$ = RSEQ;
    const [idx, open] = await Promise.all([index(), A.chapters()]); if (!open.includes(ch)) return go("#/activate");
    const c = idx.find((x) => x.ch === ch), b = await probsOf(ch);
    const pool = b.items.filter((it) => !t || t === "all" || it.t === t);
    if (!pool.length) { VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/problems">→ المسائل</a></p><div class="card"><p>لا توجد مسائل لهذا الموضوع بعد.</p></div>`; return; }
    let it = id ? b.items.find((x) => x.id === id) : null;
    if (!it) { const last = sessionStorage.getItem("plat-lastprob"); const cand = pool.length > 1 ? pool.filter((x) => x.id !== last) : pool; const p0 = prog(); const fresh = cand.filter((x) => !probDone(p0, x.id)); it = pick(fresh.length ? fresh : cand); }
    sessionStorage.setItem("plat-lastprob", it.id);
    const env = penv(it); let ans; try { ans = pev(it.ans, env); } catch (e) { ans = NaN; }
    let hints = 0, solved = false, shown = false, tries = 0;
    const tp = (await bankOf(ch).catch(() => ({ topics: [] }))).topics.find((x) => x.num === it.t);
    const back = id ? "#/home" : "#/problems", backT = id ? "يومي" : "المسائل";
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="${back}">→ ${backT}</a></p><p class="mute small" style="margin:0">${chN(ch)}${tp ? " · " + esc(tp.title) : ""}</p><h1>${esc(it.title)}</h1>
      <div class="tq prob qc"${tcS("مسألة")}><div class="pq">${tagH("مسألة")}${ptpl(it.q, env)}</div>
        <form id="pf" class="pin" autocomplete="off"><label for="pa" class="pl">${ptpl("$" + it.ask + " =$", env)}</label>
          <input id="pa" class="ltr" inputmode="decimal" enterkeyhint="done" placeholder="الناتج" aria-label="الناتج"><span class="px" dir="ltr" title="قوة العشرة (اختياري)"><b>×10</b><input id="pe" class="ltr pexp" inputmode="numeric" enterkeyhint="done" placeholder="أس" aria-label="أس العشرة"></span>${it.unit ? `<span class="pu">${ptpl("$" + it.unit + "$", env)}</span>` : ""}</form>
        <div id="pfb" class="pfb" aria-live="polite"></div>
        <div class="row0"><button class="btn" id="chk" type="submit" form="pf">تحقّق</button><button class="btn ghost" id="hint" type="button">تلميح <small>(${ar(1)} من ${ar(it.hints.length)})</small></button><button class="btn ghost" id="rev" type="button">أظهر الحل</button></div>
        <ol id="hs" class="hs"></ol><div id="sol"></div></div>`;
    const inp = $("#pa"), fb = $("#pfb");
    function finish(pts) {
      if (!shown) savePr(it.id, pts);
      view.querySelector(".prob .row0").remove(); inp.readOnly = true; const pe0 = $("#pe"); if (pe0) pe0.readOnly = true;
      $("#sol").innerHTML = `<div class="why"><b>الحل</b><div class="ps">${ptpl(it.sol, env)}</div></div>
        <p class="pts">${pts ? `درجتك: <b>${ar(pts)} من ٣</b>${hints ? ` (استعملت ${ar(hints)} ${hints === 1 ? "تلميحاً" : "تلميحات"})` : " · حللتها بلا تلميح"}` : "لم تُحسب درجة لهذه المسألة، جرّب مسألة أخرى."}</p>
        <a class="btn block" href="#/prob/${ch}/${encodeURIComponent(t || "all")}" id="nxp">مسألة أخرى</a>`;
      // الرابط قد يساوي العنوان الحالي فلا يتغير شيء: نعيد بناء الصفحة بمسألة جديدة
      $("#nxp").onclick = (e) => { const h = $("#nxp").getAttribute("href"); if (location.hash === h) { e.preventDefault(); route(); } };
    }
    $("#pf").onsubmit = (e) => {
      e.preventDefault(); if (solved) return; let x = pnum(inp.value);
      const peS = A.latin(String(($("#pe") || {}).value || "")).replace(/\s+/g, "").replace(/−/g, "-");
      if (peS) { if (!/^[+-]?\d+$/.test(peS)) { fb.className = "pfb warn"; fb.textContent = "في مربع الأس اكتب عدداً صحيحاً فقط، مثل -19 أو 6"; return; } x = x * Math.pow(10, +peS); }
      if (isNaN(x)) { fb.className = "pfb warn"; fb.textContent = "اكتب عدداً فقط، مثل 12.5 أو 3.2×10^-19"; return; }
      tries++;
      if (pOK(x, ans)) { solved = true; fb.className = "pfb ok"; fb.innerHTML = `✓ صحيح${tries > 1 ? " بعد " + ar(tries) + " محاولات" : ""}.`; inp.classList.add("good"); finish(Math.max(1, 3 - hints)); }
      else { fb.className = "pfb no"; inp.classList.remove("bad"); void inp.offsetWidth; inp.classList.add("bad");
        const r = x / ans, lg = Math.log10(Math.abs(r)); fb.textContent = Math.abs(lg - Math.round(lg)) < 0.03 && Math.round(lg) !== 0 ? "غير صحيح. يبدو أن الخطأ في قوى العشرة: راجع تحويل الوحدات." : r < 0 ? "غير صحيح. انتبه إلى الإشارة." : hints < it.hints.length ? "غير صحيح. حاول مرة أخرى، أو اطلب تلميحاً." : "غير صحيح. راجع التلميحات وحاول مرة أخرى."; }
    };
    $("#hint").onclick = () => {
      if (hints >= it.hints.length) return; $("#hs").insertAdjacentHTML("beforeend", `<li>${ptpl(it.hints[hints], env)}</li>`); hints++;
      $("#hint").innerHTML = hints < it.hints.length ? `تلميح <small>(${ar(hints + 1)} من ${ar(it.hints.length)})</small>` : "لا تلميحات أخرى"; $("#hint").disabled = hints >= it.hints.length; inp.focus();
    };
    $("#rev").onclick = () => { shown = true; savePr(it.id, 0); fb.className = "pfb"; fb.innerHTML = `الجواب: <span class="mth" dir="ltr">${fmtN(ans)} ${esc(it.unit)}</span>`; finish(0); };
    if (matchMedia("(hover:hover)").matches) inp.focus();
  }

  /* ------------------------- يومي ------------------------- */
  /* ---------- «كنز الفيزياء» بشكل تطبيق: أيقونة على شاشة الهاتف ---------- */
  // أندرويد والحاسوب: نافذة التثبيت من المتصفح (beforeinstallprompt). آيفون: خطوات «مشاركة ← إضافة إلى الشاشة الرئيسية» في Safari.
  // لا يظهر الزر داخل التطبيق المثبّت ولا في نسخة الصف. «لاحقاً» يخفيه من الرئيسية أسبوعين ويبقى في «حسابي».
  let bip = null;
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); bip = e; });
  addEventListener("appinstalled", () => { bip = null; document.querySelectorAll("#instb, #instm").forEach((x) => x.remove()); });
  const standalone = () => { try { return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; } catch (e) { return false; } };
  const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const canInstall = () => A.mode !== "classroom" && !SOLO && !standalone();
  const instHome = () => (canInstall() && !(+localStorage.getItem("plat-inst-later") > Date.now())
    ? `<div class="task inst" id="instb" role="button" tabindex="0">${IC.inst}<div><small>تفتحها بنقرة من شاشة هاتفك، كأي تطبيق</small><b>ثبّت «كنز الفيزياء» على هاتفك</b></div><span class="ist"><span class="go">ثبّت</span><button type="button" class="ilater">لاحقاً</button></span></div>` : "");
  function instSheet() {
    const ios = isIOS(), ov = document.createElement("div"); ov.className = "isheet"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "تثبيت التطبيق");
    ov.innerHTML = `<div class="ibox"><img src="icon-192.png" alt="" class="iic"><h2>ثبّت «كنز الفيزياء»</h2>
      ${ios ? `<ol><li>افتح المنصة في متصفح <b>Safari</b> (إن فتحتها من تطبيق آخر فاختر «فتح في Safari»).</li><li>اضغط زر <b>مشاركة</b> <span class="ishr" aria-hidden="true">⬆︎</span> (مربع يخرج منه سهم) أسفل الشاشة.</li><li>اختر <b>«إضافة إلى الشاشة الرئيسية»</b>، ثم اضغط <b>«إضافة»</b>.</li></ol>`
        : `<ol><li>افتح قائمة المتصفح <b>⋮</b> (أعلى الشاشة).</li><li>اختر <b>«تثبيت التطبيق»</b> أو <b>«إضافة إلى الشاشة الرئيسية»</b>.</li><li>اضغط <b>«تثبيت»</b>.</li></ol>`}
      <p class="small mute">بعدها تجد أيقونة «كنز الفيزياء» على شاشة هاتفك، فتفتح المنصة بنقرة وبلا شريط المتصفح.</p><button type="button" class="btn block iclose">فهمت</button></div>`;
    const close = () => ov.remove(); ov.onclick = (e) => { if (e.target === ov || e.target.closest(".iclose")) close(); };
    document.body.appendChild(ov);
  }
  async function install() {
    if (!bip) return instSheet();
    const e = bip; bip = null;
    try { await e.prompt(); const c = await e.userChoice; if (c && c.outcome === "accepted") document.querySelectorAll("#instb").forEach((x) => x.remove()); } catch (x) { instSheet(); }
  }
  function bindInst() {
    const b = $("#instb"); if (b) { b.onclick = (e) => { if (e.target.closest(".ilater")) { localStorage.setItem("plat-inst-later", String(Date.now() + 14 * 864e5)); b.remove(); return; } install(); };
      b.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); install(); } }; }
    const m = $("#instm"); if (m) m.onclick = install;
  }

  async function pageHome() { const my$ = RSEQ;
    const u = A.user(), cls = A.mode === "classroom";
    const [idx, open0, cm] = await Promise.all([index(), A.chapters(), myClass()]);
    // «أين وصلنا» في الصف: فصول الشعبة أولاً (والحالي قبلها) في مهمة اليوم
    const rc = cm && cm.reach, open = rc ? rc.chs.filter((c) => open0.includes(c)).sort((a, b) => (b === rc.ch) - (a === rc.ch)).concat(open0.filter((c) => !rc.chs.includes(c))) : open0;
    const p = prog(), st = streak(p), today = p.days[day()] || 0;
    const at = !cls && u.kind !== "teacher" ? await myAt(cm) : null, atTp = at && (await topicOf(at.ch, at.t).catch(() => null));
    const last = p.last || { ch: open[0] || 1, title: chN(open[0] || 1) + ": " + idx[0].title, href: "#/ch/" + (open[0] || 1) };
    const lastPct = await chapterPct(p, last.ch);
    // مهمة اليوم: أضعف موضوع بدأه الطالب، وإلا أول موضوع لم يبدأه
    let task = null;
    if (atTp && open.includes(at.ch)) { const x = topicLv(p, await bankOf(at.ch), at.t); if (x.n && x.lv < 3) task = { ch: at.ch, t: at.t, title: atTp.title, lv: x.lv, touched: x.touched }; } // «أين وصلت»: درس الطالب أولاً
    if (!task) for (const ch of open) { const b = await bankOf(ch); for (const t of b.topics) { const x = topicLv(p, b, t.num); if (!x.n) continue; if (x.touched && x.lv < 3 && (!task || !task.touched || x.lv < task.lv)) task = { ch, t: t.num, title: t.title, lv: x.lv, touched: true }; else if (!x.touched && !task) task = { ch, t: t.num, title: t.title, lv: 0, touched: false }; } if (task && task.touched) break; }
    const due = Object.values(p.box).filter((b) => b.due <= day() && open.includes(b.ch)).length;
    let mastered = 0; for (const ch of open) { const b = await bankOf(ch); b.topics.forEach((t) => { if (topicLv(p, b, t.num).lv >= 3) mastered++; }); }
    const needCard = u.kind === "public" && open.length < 9;
    const hour = new Date().getHours();
    const dp = await dailyProblem(open0, at, rc).catch(() => null), dpDone = dp && ((p.pr || {})[dp.it.id] || {}).day === day();
    const pm = !cls && u.kind !== "teacher" && A.papersMine ? await A.papersMine().catch(() => []) : [];
    const unreadM = !cls && u.kind !== "teacher" && u.kind !== "guest" && A.msgUnread ? ((await A.msgUnread().catch(() => null)) || {}).n || 0 : 0;
    const pw = !cls && u.kind === "teacher" && A.paperList ? ((await A.paperList("sent").catch(() => null)) || {}).waiting || 0 : 0;
    const cNew = cm && cm.sec ? cm.tasks.filter((t) => !t.mine && t.due_at > cm.now) : [];
    const site = await siteP(), ann = site && site.ann && site.ann.text ? site.ann : null;
    const exam = C.examDate ? Math.max(0, Math.ceil((new Date(C.examDate) - Date.now()) / 864e5)) : null;
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="hello"><div><small>${cls ? "نسخة الصف" : hour < 12 ? "صباح الخير" : "مساء الخير"}</small><b>${cls ? "فيزياء السادس العلمي" : u.kind === "teacher" ? "أهلاً أستاذ" : esc(u.name.split(" ").slice(0, 2).join(" "))}</b></div>
        ${cls ? "" : `<span class="pill" title="أيام متتالية">${IC.fire}${ar(st)} ${st === 1 ? "يوم" : "يوماً"}</span>`}</div>
      <a class="hero2" href="${esc(last.href)}"><small>${p.last ? "أكمل من حيث توقفت" : "ابدأ من هنا"}</small><b>${esc(fixT(last.title))}</b><div class="bar"><i style="width:${lastPct}%"></i></div><span class="go">${ar(lastPct)}٪ من الفصل · متابعة ←</span></a>
      ${ann ? (ann.link ? `<a class="ann" href="${esc(ann.link)}"${/^https:/.test(ann.link) ? ' target="_blank" rel="noopener"' : ""}>📢 <span>${esc(ann.text)}</span></a>` : `<div class="ann">📢 <span>${esc(ann.text)}</span></div>`) : ""}
      ${A.room ? `<a class="task rhome" href="#/room">${IC.bolt}<div><small>مسابقة مباشرة مع أصدقائك ⚔️</small><b>أنشئ غرفة وتحدَّ حتى عشرة طلاب الآن</b></div><span class="go">ابدأ</span></a>` : ""}
      ${paperAlert(pm)}${cls ? "" : paperResume()}
      ${cNew.length ? `<a class="task tnew" href="#/class/t/${cNew[0].id}">${IC.pen}<div><small>${TSK[cNew[0].kind] ? TSK[cNew[0].kind].name : "واجب"} من الأستاذ${cNew.length > 1 ? " · " + ar(cNew.length) + " واجبات جديدة" : ""}</small><b>${esc(cNew[0].title)}</b></div><span class="go">حلّ</span></a>` : ""}
      ${rc ? `<a class="task reach" href="${reachHref(rc)}">${IC.path}<div><small>وصلنا في الصف</small><b>${esc(reachTxt(rc))}</b></div><span class="go">تدرّب</span></a>` : ""}${instHome()}${notHome()}
      ${pw ? `<a class="task pnew" href="#/marking">${IC.exam}<div><small>أوراق امتحانات تنتظر تصحيحك</small><b>${ar(pw)} ورقة</b></div><span class="go">صحّح</span></a>` : ""}
      ${u.kind !== "teacher" && u.ref ? `<button class="task invite" id="hinv" type="button">${IC.star}<div><small>ادعُ أصدقاءك إلى المنصة</small><b>انشر دعوتك ستوري أو أرسل رابطك</b></div><span class="go">شارك</span></button>` : ""}
      ${cls ? "" : `<div class="duo"><div class="box">${ringSvg(today, p.goal)}<div><small>هدف اليوم</small><b>${ar(Math.min(today, p.goal))} من ${ar(p.goal)}</b></div></div>
        <div class="box"><div><small>${exam != null ? "إلى الامتحان الوزاري" : "مواضيع أتقنتها"}</small><b style="color:var(--sage)">${exam != null ? ar(exam) + " يوماً" : ar(mastered)}</b></div></div></div>`}
      ${!cls && u.kind !== "teacher" && u.kind !== "guest" && !p.place ? `<a class="task diag" href="#/placement">${IC.target}<div><small>أول خطوة لك في «كنز الفيزياء»</small><b>اختبار تحديد المستوى: نعرف من أين تبدأ</b></div><span class="go">ابدأ</span></a>` : ""}
      ${task ? `<a class="task" href="#/practice/${task.ch}/${encodeURIComponent(task.t)}">${IC.bolt}<div><small>${task.touched ? "مهمة اليوم: أضعف مواضيعك" : "مهمة اليوم: موضوع جديد"}</small><b>${esc(task.title)}</b></div><span class="go">ابدأ</span></a>` : ""}
      ${dp ? `<a class="task" href="#/prob/${dp.ch}/all/${dp.it.id}">${IC.calc}<div><small>${dpDone ? "مسألة اليوم · حللتها اليوم" : "مسألة اليوم · " + chN(dp.ch)}</small><b>${esc(dp.it.title)}</b></div><span class="go">${dpDone ? "أعد" : "حلّ"}</span></a>` : ""}
      ${u.kind === "public" && (!u.school || !u.gov) ? `<a class="task" href="#/me">${IC.user}<div><small>خطوة صغيرة</small><b>أكمل بياناتك: مدرستك ومحافظتك</b></div><span class="go">أكمل</span></a>` : ""}
      ${due ? `<a class="task" href="#/practice/due">${IC.cards}<div><small>بطاقات حان وقت مراجعتها</small><b>${ar(due)} بطاقة</b></div><span class="go">راجع</span></a>` : ""}
      ${needCard ? `<a class="act" href="#/activate">${IC.card}<span><b>فعّل كارت الاشتراك</b><span>اشترِ الكارت من المكتبة واكتب رقمه لتفتح بقية الفصول</span></span></a>` : ""}
      <div class="tiles">
        ${cls ? `<a class="tile" href="#/path">${IC.path}<b>المسار</b><small>${ar(idx.length)} فصول، موضوعاً بعد موضوع</small></a>
        <a class="tile" href="#/lab">${IC.atom}<b>المختبر</b><small>كل التجارب الحية</small></a>
        <a class="tile" href="#/train">${IC.bolt}<b>التدريب</b><small>اختبار سريع وبطاقات ووزاري</small></a>` : ""}
        <a class="tile" href="#/exams">${IC.exam}<b>الامتحانات</b><small>بوقت ودرجة</small></a>
        ${canToday() ? `<a class="tile" href="#/today">${IC.target}<b>أسئلة اليوم</b><small>أسئلة شفوية لطلاب الشعبة</small></a>` : ""}
        ${canClass() ? `<a class="tile" href="#/class">${IC.cards}<b>${u.kind === "teacher" ? "صفوفي" : "صفّي"}</b><small>${u.kind === "teacher" ? "واجبات شعب الأمراء ومتابعتها" : "واجبات الأستاذ لشعبتك"}</small></a>` : ""}
        ${cls || u.kind === "teacher" ? "" : `<a class="tile" href="#/about">${IC.user}<b>عن الأستاذ</b><small>تعرّف إليه وراسله${unreadM ? ` <span class="nb">${ar(unreadM)}</span>` : ""}</small></a>`}
        ${u.kind === "teacher" ? `<a class="tile" href="#/teacher">${IC.chart}<b>لوحة الأستاذ</b><small>الطلاب والدرجات والكارتات</small></a>` : ""}
        ${cls || u.kind === "teacher" ? "" : `<a class="tile" href="#/reach">${IC.target}<b>أين وصلت</b><small>${atTp ? esc(atTp.title) : "حدّد درسك في الصف"}</small></a>`}
      </div>`;
    if ($("#hinv")) $("#hinv").onclick = () => GROW.shareInvite();
    bindInst(); bindNot();
  }

  /* ------------------------- المسار ------------------------- */
  async function pagePath() { const my$ = RSEQ;
    const [idx, open] = await Promise.all([index(), A.chapters()]); const p = prog();
    const pcts = await Promise.all(idx.map((c) => (open.includes(c.ch) ? chapterPct(p, c.ch) : 0)));
    const cur = idx.findIndex((c, i) => open.includes(c.ch) && pcts[i] < 75);
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<h1>المسار</h1>${`<a class="hwpath" href="#/hwpath">${IC.pen}<span><b>مسار الواجبات</b><small>ملزمة الواجبات بالفصول والمواضيع: القوانين، المسائل المحلولة، حل الواجبات</small></span></a><div class="hwbks">${[["h1", "الجزء الأول", "الفصول ١ إلى ٤"], ["h2", "الجزء الثاني", "الفصول ٥ إلى ٩"]].map(([b, t, sub]) => `<a class="hwbk" href="${HWAPP}hw/?book=${b}">${IC.book}<span><small>ملزمة الواجبات</small><b>${t}</b><small>${sub}</small></span></a>`).join("")}</div>`}<p class="mute">الفصول التسعة بالترتيب. افتح الفصل لترى مواضيعه.</p>
      <div class="path">${idx.map((c, i) => { const lock = !open.includes(c.ch), lv = Math.min(4, Math.floor(pcts[i] / 25));
        return `<a class="pn l${lv}${i === cur ? " cur" : ""}" href="${lock ? "#/activate" : "#/ch/" + c.ch}"><span class="dot">${lock ? IC.lock : ar(c.ch)}</span><span class="tx"><b>${esc(c.title)}</b><small>${lock ? "يُفتح بالكارت" : ar(pcts[i]) + "٪ إتقان"}</small></span></a>`; }).join("")}</div>`;
  }

  /* ------------------------- مسار الواجبات ------------------------- */
  // ملزمة الواجبات بالفصول (#/hwpath)، ثم مواضيع الفصل كما في فهرس الملزمة (#/hwpath/N) وصفحات كل موضوع بأنواعها.
  // الخريطة content/hwmap.json (tools/build_hwmap.js): pages [الصفحة، الموضوع، النوع، العنوان]، tt [عنوان الموضوع، صفحته في PDF]
  const HWK = [["law", "القوانين وطريقة الحل"], ["ex", "المسائل المحلولة"], ["hw", "حل الواجبات"]];
  async function pageHwPath(ch) { const my$ = RSEQ;
    if (!hwBook(1)) return go("#/path");
    const [idx, open, M] = await Promise.all([index(), A.chapters(), API.hwmap()]);
    if (!ch) {
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/path">→ المسار</a></p><h1>مسار الواجبات</h1><p class="mute">اختر الفصل، ثم الموضوع، ثم الصفحة: تُفتح في ملزمة الواجبات على رقمها، ومع كل صفحة شرحها الصوتي.</p>
        <div class="path">${idx.map((c) => { const m = M[c.ch] || { pages: [], tt: [] }, lock = !open.includes(c.ch);
          return `<a class="pn hwch" href="${lock ? "#/activate" : "#/hwpath/" + c.ch}"><span class="dot">${lock ? IC.lock : ar(c.ch)}</span><span class="tx"><b>${esc(c.title)}</b><small>${lock ? "يُفتح بالكارت" : ar((m.tt || []).length) + " مواضيع، " + ar(m.pages.length) + " صفحة"}</small></span></a>`; }).join("")}</div>
        <div class="hwbks">${[["h1", "الجزء الأول", "الفصول ١ إلى ٤"], ["h2", "الجزء الثاني", "الفصول ٥ إلى ٩"]].map(([b, t, sub]) => `<a class="hwbk" href="${HWAPP}hw/?book=${b}">${IC.book}<span><small>الملزمة كاملة</small><b>${t}</b><small>${sub}</small></span></a>`).join("")}</div>`;
      return;
    }
    const c = idx.find((x) => x.ch === ch), m = M[ch]; if (!c || !m) return go("#/hwpath");
    if (!open.includes(ch)) return go("#/activate");
    const ex = (k) => hwPage(ch, k);
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/hwpath">→ مسار الواجبات</a></p><p class="mute small" style="margin:0">${chN(ch)} · ملزمة الواجبات</p><h1>${esc(c.title)}</h1>
      <div class="acts"><a class="hwall" href="${hwBook(ch)}">${IC.book}الفصل في الملزمة</a><a href="#/ch/${ch}">${IC.qmark}مواضيع الشرح</a></div>
      ${(m.tt || []).map(([t, pdf], i) => { const ps = m.pages.filter((p) => p[1] === i + 1);
        return `<section class="card hwtp"><div class="hwh"><span class="dot">${ar(i + 1)}</span><div><small class="mute">الموضوع ${ORD[i + 1] || ar(i + 1)}</small><b>${esc(t)}</b></div></div>
          <a class="btn block tpopen" href="${HWAPP}hw/?book=${HWB[ch][0]}&p=${pdf}">افتح الموضوع في الملزمة</a>
          ${HWK.map(([k, kt]) => { const l = ps.filter((p) => p[2] === k); return l.length ? `<h3 class="hwk k-${k}">${kt}</h3><ul class="hwpgs">${l.map((p) => `<li><a class="hwpg" href="${hwBook(ch, p[0])}"><bdi class="pgn">ص ${ar(p[0])}</bdi><span>${esc(p[3])}</span></a>${ex(p[0]) ? `<a class="hwex" href="${ex(p[0])}" target="_blank" rel="noopener" title="شرح الصفحة الصوتي">الشرح</a>` : ""}</li>`).join("")}</ul>` : ""; }).join("")}</section>`; }).join("")}`;
  }

  async function pageChapter(ch) { const my$ = RSEQ;
    const [idx, open] = await Promise.all([index(), A.chapters()]);
    const c = idx.find((x) => x.ch === ch); if (!c) return go("#/path");
    if (!open.includes(ch)) return go("#/activate");
    const bank = await bankOf(ch), p = prog(), pct = await chapterPct(p, ch);
    const ts = bank.topics.map((t) => ({ ...t, ...topicLv(p, bank, t.num) })).filter((t) => t.n);
    const cur = ts.findIndex((t) => t.lv < 3);
    setLast({ ch, title: chN(ch) + ": " + c.title, href: "#/ch/" + ch });
    const hw = hwUrl(ch);
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/path">→ المسار</a></p><p class="mute small" style="margin:0">${chN(ch)} من تسعة فصول</p><h1>${esc(c.title)}</h1>
      <div class="row0"><div class="bar" style="flex:1"><i style="width:${pct}%"></i></div><b class="small" style="color:var(--pu2)">${ar(pct)}٪</b></div>
      <div class="acts">${bookA(ch, c.part)}<a href="#/lab/${ch}">${IC.flask}المحاكاة</a>${c.mcq ? `<a href="#/quiz/${ch}/mcq">${IC.qmark}اختبار</a>` : `<a href="#/practice/${ch}/all">${IC.qmark}أسئلة</a>`}${hw ? hwA(hw) : `<a href="#/practice/${ch}/all">${IC.pen}تدريب</a>`}${hwBookA(ch)}</div>
      <h2>المواضيع</h2><div class="path">${ts.map((t, i) => `<a class="pn l${t.lv}${i === cur ? " cur" : ""}" href="#/topic/${ch}/${encodeURIComponent(t.num)}"><span class="dot"><bdi dir="ltr">${ar(t.num)}</bdi></span><span class="tx"><b>${esc(t.title)}</b><small>${LVN[t.lv]} ${lvDots(t.lv)} · ${ar(t.n)} سؤالاً</small></span></a>`).join("")}</div>`;
    bookFresh(c.part);
  }

  async function pageTopic(ch, t) { const my$ = RSEQ;
    const [idx, open] = await Promise.all([index(), A.chapters()]); if (!open.includes(ch)) return go("#/activate");
    const c = idx.find((x) => x.ch === ch), bank = await bankOf(ch), tp = bank.topics.find((x) => x.num === t); if (!tp) return go("#/ch/" + ch);
    const p = prog(), x = topicLv(p, bank, t), qs = qPool(bank).filter((q) => q.t === t);
    const tags = {}; qs.forEach((q) => (tags[q.tag] = (tags[q.tag] || 0) + 1));
    setLast({ ch, title: tp.title, href: "#/topic/" + ch + "/" + encodeURIComponent(t) });
    const np = (await probsOf(ch)).items.filter((x) => x.t === t).length;
    const hw = hwUrl(ch);
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/ch/${ch}">→ ${esc(c.title)}</a></p><p class="mute small" style="margin:0">الموضوع <bdi dir="ltr">${ar(t)}</bdi></p><h1>${esc(tp.title)}</h1>
      <p>الإتقان: <b>${LVN[x.lv]}</b> ${lvDots(x.lv)}</p>
      <div class="acts">${bookA(ch, c.part)}<a href="#/lab/${ch}">${IC.flask}المحاكاة</a><a href="#/practice/${ch}/${encodeURIComponent(t)}">${IC.qmark}الأسئلة</a>${hw ? hwA(hw) : ""}</div>
      ${(() => { const L = ((TL[ch] || []).find((x) => x[0] === t) || [])[2]; return L ? `<h2>محاكاة هذا الموضوع</h2><div class="tiles">${L.map(labBtn).join("")}</div>` : ""; })()}
      <div class="card"><b>في هذا الموضوع ${ar(qs.length)} سؤالاً من الملزمة</b><div class="chips" style="margin-top:8px">${Object.entries(tags).map(([k, n]) => `<span class="pill" style="color:var(--pu2)">${esc(k)} · ${ar(n)}</span>`).join("")}</div>
      <p class="small mute">كل سؤال تجيب عنه صحيحاً يرفع إتقانك، والسؤال الذي تخطئ فيه يذهب إلى دفتر أخطائك ويعود إليك لاحقاً.</p>
      <a class="btn block" href="#/practice/${ch}/${encodeURIComponent(t)}">ابدأ أسئلة الموضوع</a>${np ? `<a class="btn ghost block" style="margin-top:10px" href="#/prob/${ch}/${encodeURIComponent(t)}">${np === 1 ? "مسألة واحدة" : np === 2 ? "مسألتان" : ar(np) + " مسائل"} بتصحيح فوري</a>` : ""}</div>`;
    bindLabs(); bookFresh(c.part);
  }

  /* ------------------------- التدريب بأسئلة الملزمة ------------------------- */
  async function pagePractice(a, b) { const my$ = RSEQ;
    if (a === "wz") return location.replace("#/wz/go/all/th/" + (/^\d{4}$/.test(b) ? b : "all")); // رابط قديم: وزاريات سنة من كل الكتاب
    const open = await A.chapters(), p = prog(); let items = [], title = "", back = "#/train";
    const pickN = (arr, n) => shuffle(arr).slice(0, n);
    if (a === "due" || a === "wrong") {
      const keys = Object.entries(a === "due" ? p.box : p.wrong).filter(([k, v]) => (a === "due" ? v.due <= day() && open.includes(v.ch) : !k.startsWith("m") && open.includes(v)));
      const byCh = {}; keys.forEach(([k, v]) => { const ch = a === "due" ? v.ch : v; (byCh[ch] = byCh[ch] || []).push(k); });
      for (const ch of Object.keys(byCh)) { const bk = await bankOf(+ch); items.push(...bk.qs.filter((q) => byCh[ch].includes(q.id)).map((q) => ({ q, ch: +ch }))); }
      items = pickN(items, 10); title = a === "due" ? "مراجعة البطاقات" : "دفتر أخطائي";
      if (!items.length) { VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/train">→ التدريب</a></p><h1>${title}</h1><div class="card"><p>${a === "due" ? "لا بطاقات تنتظر المراجعة اليوم. أحسنت!" : "دفترك فارغ: لا أسئلة أخطأت فيها بعد."}</p><a class="btn" href="#/path">تدرّب على موضوع</a></div>`; return; }
    } else {
      const ch = +a; if (!open.includes(ch)) return go("#/activate");
      const bk = await bankOf(ch); const pool = qPool(bk).filter((q) => b === "all" || q.t === b);
      // الأسئلة التي لم يتقنها أولاً
      items = shuffle(pool).sort((x, y) => (p.m[x.id] || 0) - (p.m[y.id] || 0)).slice(0, 8).map((q) => ({ q, ch }));
      const tp = bk.topics.find((x) => x.num === b); title = tp ? tp.title : "أسئلة الفصل " + ar(ch); back = tp ? "#/topic/" + ch + "/" + encodeURIComponent(b) : "#/ch/" + ch;
    }
    live$(typeof my$ === "undefined" ? undefined : my$) && runCards(items, title, back);
  }
  // جولة بطاقات يقيّم فيها الطالب نفسه. البطاقة سؤال من بنك الملزمة { q, ch } (يكتب جوابه ثم يقارنه بالجواب النموذجي)
  // أو مسألة وزارية { w, ch } (يحلها على الورق ثم يقارن بالحل خطوة بخطوة). opt: chName اسم الفصل فوق كل بطاقة،
  // backT نص رابط الرجوع، lostT(n) سطر ما لم يعرفه في بطاقة النتيجة، foot() ما يُضاف إليها
  function runCards(items, title, back, opt = {}) {
    let i = 0; const res = [], p = prog(); figWarm(items.map((x) => x.q || x.w));
    const self = (ok) => `<div class="self"><button data-s="2">✓ ${ok}</button><button data-s="1">◐ جزئياً</button><button data-s="0">✗ لم أعرف</button></div>`;
    function show() {
      const { q, w, ch } = items[i];
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="${back}">→ ${opt.backT || "رجوع"}</a></p><h1>${esc(title)}</h1>
        <div class="prog"><span>السؤال ${ar(i + 1)} من ${ar(items.length)}</span><span>${opt.chName ? chN(ch) + " " : ""}${q && !opt.rate ? lvDots(p.m[q.id] || 0) : ""}</span></div><div class="bar"><i style="width:${(100 * i) / items.length}%"></i></div>
        ${q ? `<div class="card qc" data-id="${esc(q.id)}"${tcS(q.tag)}><div class="q">${tagH(q.tag)}${q.html ? q.q : esc(q.q)}${wzH(q.src)}</div>${figHtml(q, "fig")}${q.o ? `<div class="qo">${q.o}</div>` : ""}
        <textarea id="mine" class="mine" rows="3" placeholder="اكتب جوابك هنا (أو على الورق)، ثم قارنه بالجواب النموذجي"></textarea>
        <button class="btn ghost block" id="show" style="margin-top:10px">أظهر الجواب النموذجي</button><div id="after"></div></div>`
        : `<div class="card qc wzp" data-id="${esc(w.id)}"${tcS("مسألة")}><div class="pq">${tagH("مسألة")}${w.q}${w.book ? ` <span class="wzb">${esc(w.book)}</span>` : ""}${wzH(w.src)}${wzH(w.sim, true)}</div>${figHtml(w, "fig")}
        <textarea id="mine" class="mine" rows="3" placeholder="حلّها على الورق أولاً، ثم اكتب نواتجك هنا لتقارنها بالحل"></textarea>
        <button class="btn ghost block" id="show" style="margin-top:10px">أظهر الحل</button><div id="after"></div></div>`}`;
      $("#show").onclick = () => {
        $("#show").remove(); const mn = $("#mine"); if (mn) { if (mn.value.trim()) { mn.readOnly = true; mn.classList.add("done"); } else mn.remove(); }
        const hw = w && hwPage(ch, w.pg);
        $("#after").innerHTML = q ? `<div class="ans">${q.a || ""}${figHtml(q, "afig")}</div><p class="small mute" style="margin-top:10px">قيّم جوابك بصدق:</p>${self("أجبت صح")}`
          : `<div class="wsol">${w.a}${figHtml(w, "afig")}</div>${hw ? `<p class="small" style="margin:10px 0 0"><a class="hwx" href="${hw}"${/^https?:/.test(hw) ? ' target="_blank" rel="noopener"' : ""}>🔊 استمع لشرح هذه المسألة في صفحة الواجبات</a></p>` : ""}<p class="small mute" style="margin-top:10px">قيّم حلك بصدق:</p>${self("حللتها صح")}`;
        view.querySelectorAll(".self button").forEach((bt) => (bt.onclick = () => { const s = +bt.dataset.s; q ? (opt.rate ? opt.rate(q, s) : rate(q, ch, s)) : rateWz(w, s); res.push(s); i++; i < items.length ? show() : finish(); }));
      };
    }
    function finish() {
      const ok = res.filter((s) => s === 2).length, part = res.filter((s) => s === 1).length, lost = items.length - ok - part;
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="card res"><p class="mute">${esc(title)}</p><div class="big">${ar(ok)} / ${ar(items.length)}</div><p>${part ? ar(part) + " جزئياً · " : ""}${opt.lostT ? opt.lostT(lost) : opt.rate ? ar(lost) + " لم تعرفها" : ar(lost) + " ذهبت إلى دفتر أخطائك"}</p>${opt.foot ? opt.foot() : ""}
        ${noShare() ? "" : `<button class="btn gold block" id="gshare" type="button">📸 شارك نتيجتك</button>`}
        <div class="row"><a class="btn" href="#" id="again">جولة أخرى</a><a class="btn ghost" href="${back}">${opt.backT || "رجوع"}</a></div></div>`;
      $("#again").onclick = (e) => { e.preventDefault(); route(true); };
      if ($("#gshare")) $("#gshare").onclick = () => GROW.shareCard({ title, pct: (100 * (ok + part / 2)) / items.length, line: ar(ok) + " صح من " + ar(items.length), streak: streak(prog()) });
    }
    show();
  }

  /* ------------------------- تدريب الوزاريات ------------------------- */
  // الطالب يختار الفصول (واحداً أو أكثر أو الكل) والنوع (شامل، شرح فقط، مسائل فقط) وربما سنة، فيتدرب على كل ما ورد وزارياً فيها:
  //  - الشرح: أسئلة بنك الملزمة التي لها سنوات ورود (src)، ومنها الاشتقاقات والنشاطات التي وردت.
  //  - المسائل: المسائل الوزارية المحلولة في صفحات شرح الواجبات (content/wz، تبنيها tools/build_wz.js): يحلها على الورق ثم يقارن ويقيّم نفسه.
  // الترتيب: ما لم يُجب عنه بعد أولاً والأكثر وروداً قبل غيره، ثم ما أجابه والأضعف أولاً. والجولة تأخذ من كل فصل مختار بالدور.
  // السنة تشمل كل دورات السؤال (لا أولها فقط) وما ورد فيها مشابهاً له. فحوصه: tools/tests/wz.test.js
  const WZP = {}; const wzOf = (ch) => WZP[ch] || (WZP[ch] = A.wz(ch).catch(() => { delete WZP[ch]; return { ch, items: [] }; }));
  const WZN = { mix: { th: 6, pr: 2 }, th: { th: 10, pr: 0 }, pr: { th: 0, pr: 3 } }; // حجم الجولة لكل نوع
  const wzData = async (ch) => { const [bk, wz] = await Promise.all([bankOf(ch), wzOf(ch)]); return { th: bk.qs.filter((q) => q.src), pr: wz.items }; };
  const sitsN = (x) => String(x.src || "").split("·").length;                       // عدد دورات الورود
  const wzIn = (x, y) => !y || (x.src + "·" + (x.sim || "")).includes(y);
  // «سؤال شرح واحد»، «سؤالا شرح»، «٥ أسئلة شرح»، «١٢ سؤال شرح»
  const cntW = (n, one, two, few, sing) => (n === 1 ? one : n === 2 ? two : ar(n) + " " + (n % 100 >= 3 && n % 100 <= 10 ? few : sing));
  const nTh = (n) => cntW(n, "سؤال شرح واحد", "سؤالا شرح", "أسئلة شرح", "سؤال شرح"), nPr = (n) => cntW(n, "مسألة واحدة", "مسألتان", "مسائل", "مسألة");
  function wzPick(byCh, n, lvl) { // lvl(x): غير معرَّف لما لم يُجب عنه، وإلا مستواه (الأقل أضعف)
    const out = [], turn = (lists) => { lists = lists.filter((l) => l.length); let k = Math.floor(Math.random() * (lists.length || 1)); while (out.length < n && lists.some((l) => l.length)) { const l = lists[k++ % lists.length]; if (l.length) out.push(l.shift()); } };
    const lists = (f, cmp) => Object.keys(byCh).map((ch) => shuffle(byCh[ch].filter(f)).sort(cmp).map((x) => ({ x, ch: +ch })));
    turn(lists((x) => lvl(x) == null, (a, b) => sitsN(b) - sitsN(a)));
    turn(lists((x) => lvl(x) != null, (a, b) => lvl(a) - lvl(b) || sitsN(b) - sitsN(a)));
    return out;
  }
  async function pageWz(a, cs, mode, year) { const my$ = RSEQ;
    if (a !== "go") return pageWzSetup();
    const open = await A.chapters(), chs = cs === "all" ? open.slice() : String(cs || "").split(",").map(Number).filter((c, i, l) => open.includes(c) && l.indexOf(c) === i).sort((x, y) => x - y);
    const N = WZN[mode]; if (!N || !chs.length) return go("#/wz");
    const y = /^\d{4}$/.test(year || "") ? year : "", p = prog(), th = {}, pr = {};
    await Promise.all(chs.map(async (ch) => { const d = await wzData(ch); th[ch] = d.th.filter((q) => wzIn(q, y)); pr[ch] = d.pr.filter((x) => wzIn(x, y)); }));
    const total = (o) => Object.values(o).reduce((n, l) => n + l.length, 0); let nth = N.th, npr = N.pr;
    if (mode === "mix") { if (!total(pr)) nth = WZN.th.th; if (!total(th)) npr = WZN.pr.pr; } // شامل والاختيار بلا مسائل (أو بلا شرح): جولة كاملة من الموجود
    const items = wzPick(th, nth, (q) => p.m[q.id]).map(({ x, ch }) => ({ q: x, ch })).concat(wzPick(pr, npr, (x) => p.wz[x.id]).map(({ x, ch }) => ({ w: x, ch })));
    const title = "وزاريات " + (chs.length === 1 ? chN(chs[0]) : chs.length === open.length ? "كل الفصول" : "الفصول: " + chs.map((c) => ORD[c]).join("، ")) + (y ? " · " + ar(y) : "");
    if (!items.length) { VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/wz">→ تغيير الاختيار</a></p><h1>${esc(title)}</h1><div class="card"><p>لا أسئلة وزارية بهذا الاختيار. جرّب فصولاً أخرى أو «كل السنوات».</p></div>`; return; }
    const foot = () => { const pp = prog(); let n = 0, d = 0;
      if (mode !== "pr") Object.values(th).forEach((l) => l.forEach((q) => { n++; if (pp.m[q.id] != null) d++; }));
      if (mode !== "th") Object.values(pr).forEach((l) => l.forEach((x) => { n++; if (pp.wz[x.id] != null) d++; }));
      return `<p class="small mute" style="margin-bottom:4px">أجبت عن ${ar(d)} من ${ar(n)} في اختيارك</p><div class="bar"><i style="width:${(100 * d) / n}%"></i></div>`; };
    live$(typeof my$ === "undefined" ? undefined : my$) && runCards(items, title, "#/wz", { chName: chs.length > 1, backT: "تغيير الاختيار", foot, lostT: (n) => (!n ? "لم يفتك شيء" : n === 1 ? "واحد لم تعرفه: يعود إليك في جولة قادمة" : ar(n) + " لم تعرفها: تعود إليك في جولة قادمة") });
  }
  async function pageWzSetup() { const my$ = RSEQ;
    const [idx, open] = await Promise.all([index(), A.chapters()]); const chs = idx.filter((c) => open.includes(c.ch)), data = {};
    await Promise.all(chs.map(async (c) => { data[c.ch] = await wzData(c.ch); }));
    const years = new Set(); Object.values(data).forEach((d) => d.th.concat(d.pr).forEach((x) => ((x.src + "·" + (x.sim || "")).match(/\d{4}/g) || []).forEach((y) => years.add(y))));
    // آخر اختيار للطالب، وإلا الفصول التي قال في اختبار المستوى إنه درسها
    const p0 = prog(), sel = p0.wzSel || {}, studied = p0.place && p0.place.kind === "studied" ? p0.place.upto || [] : [];
    const pre = (sel.chs || studied).filter((c) => open.includes(c)); let mode = WZN[sel.mode] ? sel.mode : "mix";
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/train">→ التدريب</a></p><h1>تدريب الوزاريات</h1>
      <p class="mute">كل ما ورد في الامتحانات الوزارية من الفصول التي تختارها. يبدأ بالأكثر تكراراً، ولا يعيد عليك سؤالاً أجبته حتى تنتهي من الجديد.</p>
      <div class="card"><h3 style="margin-top:0">١. الفصول</h3>
        <div class="chk" id="wchs"><label class="all"><input type="checkbox" id="wall"> <b>كل الفصول</b></label>
          ${chs.map((c) => `<label><input type="checkbox" name="wc" value="${c.ch}"${pre.includes(c.ch) ? " checked" : ""}> <span class="wct"><b>${chN(c.ch)}: ${esc(c.title)}</b><small>${ar(data[c.ch].th.length)} شرح · ${nPr(data[c.ch].pr.length)}</small></span></label>`).join("")}</div>
        <h3>٢. النوع</h3><div class="seg" id="wmode">${MODES.map(([v, t]) => `<a href="#" data-v="${v}"${v === mode ? ' class="on"' : ""}>${t}</a>`).join("")}</div>
        <h3>٣. السنة <small class="mute">(اختياري)</small></h3>
        <select id="wyear" aria-label="السنة"><option value="">كل السنوات</option>${[...years].sort().reverse().map((y) => `<option value="${y}"${sel.y === y ? " selected" : ""}>${ar(y)}</option>`).join("")}</select>
        <p class="small" id="wsum" style="margin:14px 0 6px"></p><div class="bar" id="wbar"><i></i></div>
        <button class="btn block" id="wgo" style="margin-top:14px">ابدأ التدريب</button></div>`;
    const boxes = [...view.querySelectorAll("#wchs input[name=wc]")], pick = () => boxes.filter((x) => x.checked).map((x) => +x.value);
    let n = 0;
    function sum() {
      const cs = pick(), y = $("#wyear").value, pp = prog(); let nth = 0, npr = 0, done = 0;
      cs.forEach((ch) => { const d = data[ch];
        if (mode !== "pr") d.th.forEach((q) => { if (wzIn(q, y)) { nth++; if (pp.m[q.id] != null) done++; } });
        if (mode !== "th") d.pr.forEach((x) => { if (wzIn(x, y)) { npr++; if (pp.wz[x.id] != null) done++; } }); });
      n = nth + npr; $("#wall").checked = cs.length === boxes.length; boxes.forEach((x) => x.closest("label").classList.toggle("on", x.checked));
      $("#wsum").innerHTML = !cs.length ? "اختر الفصول التي تريد التدرب على وزارياتها." : !n ? "لا أسئلة وزارية بهذا الاختيار." :
        `في اختيارك ${[nth ? `<b id="wnth">${nTh(nth)}</b>` : "", npr ? `<b id="wnpr">${nPr(npr)}</b>` : ""].filter(Boolean).join(" و")} مما ورد وزارياً${done ? `، أجبت عن <b id="wdone">${ar(done)}</b> منها` : ""}.`;
      $("#wbar").hidden = !n; $("#wbar i").style.width = (n ? (100 * done) / n : 0) + "%";
    }
    boxes.forEach((x) => (x.onchange = sum)); $("#wyear").onchange = sum;
    $("#wall").onchange = (e) => { boxes.forEach((x) => (x.checked = e.target.checked)); sum(); };
    view.querySelectorAll("#wmode a").forEach((a) => (a.onclick = (e) => { e.preventDefault(); mode = a.dataset.v; view.querySelectorAll("#wmode a").forEach((x) => x.classList.toggle("on", x === a)); sum(); }));
    $("#wgo").onclick = () => {
      const cs = pick(), y = $("#wyear").value; if (!cs.length) return toast("اختر فصلاً واحداً على الأقل"); if (!n) return toast("لا أسئلة وزارية بهذا الاختيار");
      const pp = prog(); pp.wzSel = { chs: cs, mode, y }; saveP(pp);
      go("#/wz/go/" + (cs.length === boxes.length && cs.length > 1 ? "all" : cs.join(",")) + "/" + mode + "/" + (y || "all"));
    };
    sum();
  }

  /* ------------------------- المختبر ------------------------- */
  const loaded = {};
  function loadJs(src) { return loaded[src] || (loaded[src] = new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => { delete loaded[src]; no(new Error("تعذّر تحميل المختبر")); }; document.head.appendChild(s); })); }
  async function openLab(name, is3d, mode, title) {
    const base = (C.bookBase || "../app/") + "part1/";
    toast("جارٍ تجهيز التجربة…");
    // ثنائي الأبعاد: يُفتح على جزء الموضوع وحده (only) بعنوان الموضوع
    try { if (is3d) { await loadJs(base + "lab3d.js"); LAB3D.open(name, mode || undefined); } else { await loadJs(base + "phys.js"); PHYS.open(name, mode ? { mode, only: 1, title, sub: "محاكاة تفاعلية" } : null); } $("#toast").hidden = true; }
    catch (e) { toast(e.message); }
  }

  // محاكاة كل موضوع: [المحاكي، الوضع، العنوان، ثلاثي الأبعاد]
  const TL = {
    1: [["1-1", "المتسعة", [["cap", "charge", "شحن المتسعة وتفريغها"]]], ["2-1", "المتسعة ذات الصفيحتين المتوازيتين", [["cap", "geom", "الصفيحتان والمجال بينهما"]]],
      ["3-1", "السعة", [["cap", "geom", "السعة: الشحنة وفرق الجهد"], ["cap", "sphere", "الموصل المنفرد"]]], ["4-1", "العازل الكهربائي", [["cap", "geom", "إدخال العازل بين الصفيحتين"]]],
      ["5-1", "العوامل المؤثرة في السعة", [["cap", "geom", "المساحة والبعد ونوع العازل"]]], ["6-1", "ربط المتسعات", [["cap", "combo", "التوالي والتوازي"]]],
      ["7-1", "الطاقة المختزنة", [["cap", "charge", "الطاقة في أثناء الشحن"]]], ["9-1", "دائرة مقاومة ومتسعة", [["cap", "charge", "منحنى الشحن والتفريغ RC"]]]],
    2: [["1-2", "مقدمة في المغناطيسية", [["field", "wire", "سلك يحمل تياراً في مجال"]]], ["2-2", "الجسيمات المشحونة في المجالين", [["field", "E", "المجال الكهربائي"], ["field", "B", "المجال المغناطيسي"], ["field", "EB", "قوة لورنز ومنتقي السرعة"]]],
      ["4-2", "اكتشاف فراداي", [["induct", "faraday", "المغناطيس والملف"], ["induct", "mutual", "حلقة فراداي"], ["induct", "act1", "نشاط (1): ثلاث حالات"]]],
      ["5-2", "القوة الدافعة الحركية", [["induct", "rod", "الساق المتحركة"]]], ["6-2", "التيار المحتث", [["induct", "faraday", "اتجاه التيار المحتث"]]],
      ["7-2", "الحث وحفظ الطاقة", [["induct", "rod", "الشغل والطاقة الكهربائية"]]], ["9-2", "قانون فراداي", [["induct", "faraday", "عدد اللفات والسرعة"]]],
      ["10-2", "قانون لنز", [["induct", "lenz", "كل حالات لنز"], ["induct", "iron", "ساق حديد داخل ملف"]]], ["11-2", "التيارات الدوامة", [["induct", "eddy", "البندول والصفيحة"]]],
      ["12-2", "المولدات الكهربائية", [["induct", "gen", "المولد"]]], ["13-2", "المحركات الكهربائية", [["induct", "motor", "المحرك والقوة الدافعة المضادة"]]],
      ["15-2", "الحث الذاتي", [["induct", "self", "نمو التيار وتلاشيه"]]], ["16-2", "الطاقة في المحث", [["induct", "self", "الطاقة ½LI²"]]],
      ["17-2", "الحث المتبادل", [["induct", "mutual", "ملفان متجاوران"], ["induct", "trans", "المحولة"]]]],
    3: [["3-3", "مقاومة صرف", [["ac", "single", "التيار والفولطية بطور واحد"]]], ["4-3", "القدرة في المقاومة", [["ac", "power", "القدرة الآنية والمعدل"]]],
      ["5-3", "المقدار المؤثر", [["ac", "single", "القيم المؤثرة"]]], ["6-3", "محث صرف", [["ac", "single", "رادة الحث"]]], ["7-3", "متسعة صرف", [["ac", "single", "رادة السعة"]]],
      ["8-3", "دائرة RLC متوالية", [["ac", "rlc", "مخطط الطور والممانعة"]]], ["9-3", "عامل القدرة", [["ac", "power", "عامل القدرة cosφ"]]],
      ["10-3", "الاهتزاز الكهرومغناطيسي", [["ac", "lc", "دائرة LC"]]], ["11-3", "الرنين", [["ac", "reson", "منحنى الرنين والتنغيم"]]], ["12-3", "عامل النوعية", [["ac", "reson", "عرض المنحنى وعامل النوعية"]]]],
    4: [["3-4", "توليد الموجات من الشحنات المعجلة", [["ac", "emwave", "الهوائي والموجة"]]], ["5-4", "دوائر الإرسال والتسلم", [["ac", "lc", "الدائرة المهتزة"]]],
      ["7-4", "التضمين", [["ac", "mod", "التضمين AM و FM"]]], ["9-4", "انتشار الموجات", [["ac", "emwave", "المجالان المتعامدان"]]]],
    5: [["3-5", "تجربة شقي يونك", [["young", null, "تجربة يونك", 1]]], ["4-5", "الأغشية الرقيقة", [["thinfilm", null, "ألوان الغشاء الرقيق", 1]]],
      ["5-5", "حيود الضوء", [["diffraction", "narrow", "الشق المفرد", 1], ["diffraction", "compare", "الشقان مقابل الشق المفرد", 1]]], ["6-5", "محزز الحيود", [["diffraction", "grating", "المحزز", 1]]],
      ["7-5", "استقطاب الضوء", [["polarization", "transverse", "الحبل والشق", 1], ["polarization", "analyzer", "المستقطب والمحلل", 1], ["polarization", "brewster", "الانعكاس وزاوية بروستر", 1]]],
      ["8-5", "استطارة الضوء", [["scatter", "sky", "زرقة السماء", 1], ["scatter", "sunset", "حمرة الغروب", 1], ["scatter", "tank", "حوض الماء العكر", 1]]]],
    6: [["2-6", "إشعاع الجسم الأسود", [["quantum", "blackbody", "منحنيات بلانك"]]], ["3-6", "الظاهرة الكهروضوئية", [["photo", null, "الخلية الكهروضوئية"]]],
      ["5-6", "الموجات المادية", [["quantum", "debroglie", "موجات دي برولي"]]], ["7-6", "مبدأ اللادقة", [["quantum", "uncert", "الشق ومبدأ اللادقة"]]],
      ["11-6", "نتائج النظرية النسبية", [["quantum", "rel", "تمدد الزمن وتقلص الطول"]]], ["12-6", "تكافؤ الكتلة والطاقة", [["quantum", "emc2", "E = mc²"]]]],
    7: [["4-7", "حزم الطاقة", [["elec", "bands", "الموصل وشبه الموصل والعازل"]]], ["5-7", "أشباه الموصلات النقية", [["semi", "pure", "تكسر الأواصر والفجوات"]]],
      ["6-7", "أشباه الموصلات المطعمة", [["semi", "n", "النوع n"], ["semi", "p", "النوع p"]]], ["7-7", "الثنائي", [["diode", "form", "تكوّن منطقة الاستنزاف"]]],
      ["8-7", "فولطية الانحياز", [["diode", "bias", "الانحياز ومنحنى I-V"]]],
      ["9-7", "بعض أنواع الثنائيات", [["elec", "rect", "المقوم"], ["elec", "led", "الثنائي الباعث للضوء"], ["elec", "solar", "الخلية الشمسية"], ["elec", "photodiode", "الثنائي المتحسس للضوء"], ["elec", "zener", "ثنائي زينر"]]],
      ["10-7", "الترانزستور", [["elec", "trans", "الترانزستور والتضخيم"]]]],
    8: [["2-8", "أنموذج بور", [["atom", "bohr", "قفزات الإلكترون"]]], ["5-8", "أنواع الأطياف", [["atom", "spectra", "الطيف المستمر والخطي والامتصاص"]]],
      ["6-8", "الأشعة السينية", [["atom", "xray", "أنبوبة كولج"]]], ["7-8", "تأثير كومبتن", [["atom", "compton", "استطارة الفوتون"]]],
      ["10-8", "آلية عمل الليزر", [["atom", "laser", "الانبعاث المحفز"]]], ["11-8", "توزيع بولتزمان", [["atom", "boltz", "التوزيع المعكوس"]]]],
    9: [["2-9", "تركيب النواة", [["nuc", "nucleus", "البروتونات والنيوترونات"]]], ["3-9", "طاقة الربط", [["nuc", "binding", "منحنى طاقة الربط"]]],
      ["4-9", "الانحلال الإشعاعي", [["nuc", "decay", "ألفا وبيتا وكاما"], ["nuc", "halflife", "عمر النصف"]]], ["6-9", "الانشطار النووي", [["nuc", "fission", "التفاعل المتسلسل والمفاعل"]]],
      ["7-9", "الاندماج النووي", [["nuc", "fusion", "اندماج الديوتيريوم والتريتيوم"]]]],
  };
  const labBtn = (l) => `<button class="lab" data-n="${l[0]}" data-m="${l[1] || ""}" data-3="${l[3] ? 1 : ""}">${IC.atom}<b>${esc(l[2])}</b></button>`;
  function bindLabs() { view.querySelectorAll(".lab").forEach((b) => (b.onclick = () => openLab(b.dataset.n, !!b.dataset["3"], b.dataset.m, b.querySelector("b").textContent))); }
  async function pageLab(ch) { const my$ = RSEQ;
    const idx = await index(); ch = +ch || +(sessionStorage.getItem("labCh") || 0) || 1; sessionStorage.setItem("labCh", ch);
    const ts = TL[ch] || [];
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<h1>المختبر</h1><p class="mute">كل موضوع ومحاكاته. جرّب الظاهرة بيدك: غيّر القيم وراقب النتيجة.</p>
      <div class="seg">${idx.filter((c) => TL[c.ch]).map((c) => `<a href="#/lab/${c.ch}" class="${ch === c.ch ? "on" : ""}">${chN(c.ch)}</a>`).join("")}</div>
      ${ts.map(([n, t, ls]) => `<section class="ltopic"><h2><bdi dir="ltr" class="tn">${ar(n)}</bdi> ${esc(t)}</h2><div class="tiles">${ls.map(labBtn).join("")}</div></section>`).join("") || `<div class="card"><p>تجارب هذا الفصل داخل الشرح التفاعلي.</p></div>`}`;
    bindLabs();
  }

  /* ------------------------- التدريب والامتحانات ------------------------- */
  async function pageTrain() { const my$ = RSEQ;
    const open = await A.chapters(), p = prog();
    const due = Object.values(p.box).filter((b) => b.due <= day() && open.includes(b.ch)).length, wrong = Object.entries(p.wrong).filter(([k, c]) => !k.startsWith("m") && open.includes(c)).length;
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<h1>التدريب</h1><div class="seg"><a href="#/train" class="on">تدرّب</a><a href="#/exams">الامتحانات</a></div>
      <a class="act wzgo" href="#/wz">${IC.exam}<span><b>تدريب الوزاريات</b><span>كل ما ورد في الامتحانات الوزارية من الفصول التي تختارها: شرح أو مسائل أو شامل</span></span></a>
      ${A.room ? `<a class="act rgo" href="#/room">${IC.bolt}<span><b>مسابقة مباشرة مع أصدقائك ⚔️</b><span>غرفة حتى عشرة طلاب، كلٌّ من جهازه، والأسرع يفوز. أرسل الرابط وابدأ</span></span></a>` : ""}
      <div class="tiles">
        <a class="tile" href="#/problems">${IC.calc}<b>مسائل بتصحيح فوري</b><small>أرقام مختلفة لكل طالب، مع تلميحات متدرجة</small></a>
        <a class="tile" href="#/quiz/mix/mcq">${IC.bolt}<b>اختبار سريع</b><small>عشرة أسئلة اختيار من كل الفصول المفتوحة</small></a>
        <a class="tile" href="#/practice/due">${IC.cards}<b>البطاقات</b><small>${due ? ar(due) + " بطاقة حان وقتها" : "التعاريف والتعاليل تعود في وقتها"}</small></a>
        <a class="tile" href="#/practice/wrong">${IC.note}<b>دفتر أخطائي</b><small>${wrong ? ar(wrong) + " سؤالاً تنتظرك" : "يمتلئ تلقائياً من أخطائك"}</small></a>
        <a class="tile" href="#/path">${IC.path}<b>حسب الموضوع</b><small>اختر الفصل ثم الموضوع</small></a>
      </div>`;
  }
  async function pageExams() { const my$ = RSEQ;
    const [idx, open, atts, pm, pcan] = await Promise.all([index(), A.chapters(), A.myAttempts(), A.papersMine && A.mode !== "classroom" ? A.papersMine().catch(() => []) : [], A.paperCan ? A.paperCan().catch(() => ({ can: false })) : { can: false }]);
    const sentN = pm.filter((x) => x.status !== "draft").length;
    const best = {}; atts.forEach((a) => { const q = Math.round((100 * a.score) / a.total); best[a.chapter] = Math.max(best[a.chapter] || 0, q); });
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<h1>الامتحانات</h1><div class="seg"><a href="#/train">تدرّب</a><a href="#/exams" class="on">الامتحانات</a></div>
      ${paperAlert(pm)}${paperResume()}
      ${sentN ? `<a class="act" href="#/papers">${IC.exam}<span><b>أوراقي</b><span>${ar(sentN)} ${sentN === 1 ? "ورقة أرسلتها" : "أوراق أرسلتها"} إلى الأستاذ: الدرجات والملاحظات</span></span></a>` : ""}
      ${pcan.can ? `<a class="act paperc" href="#/exam/daily/tch">${IC.exam}<span><b>📷 امتحان يصحّحه الأستاذ</b><span>تحلّ على ورقة، ثم تصوّرها بالهاتف وترسلها، فيصحّحها الأستاذ وتصلك درجته وملاحظته</span></span></a>` : ""}
      ${["daily", "monthly", "mid"].map((t) => `<a class="act exa" href="#/exam/${t}">${t === "daily" ? IC.bolt : t === "monthly" ? IC.exam : IC.star}<span><b>${EXT[t].name}</b><span>${EXT[t].sub} · شرح أو مسائل أو شامل</span></span></a>`).join("")}
      <h2>اختبارات سريعة (اختيار من متعدد)</h2>
      <a class="act" href="#/quiz/all/mcq">${IC.exam}<span><b>الاختبار الشامل السريع</b><span>عشرون سؤالاً من كل الفصول المفتوحة في عشرين دقيقة</span></span></a>
      <h2>اختبار كل فصل</h2><div class="grid">${idx.map((c) => { const lock = !open.includes(c.ch);
        return `<a class="ch${lock ? " lock" : ""}" href="${lock ? "#/activate" : "#/quiz/" + c.ch + "/mcq"}"><span class="n">${chN(c.ch)}</span><b>${esc(c.title)}</b><div class="bar"><i style="width:${best[c.ch] || 0}%"></i></div><span class="small mute">${lock ? "يُفتح بالكارت" : best[c.ch] != null ? "أفضل درجة " + ar(best[c.ch]) + "٪" : ar(Math.min(10, c.mcq)) + " أسئلة · بلا وقت"}</span></a>`; }).join("")}</div>`;
  }

  /* ===================== الامتحانات: يومي، شهري، نصف السنة ===================== */
  // الطالب يختار المحتوى (مواضيع / فصل / فصول) والنوع (شرح فقط، مسائل فقط، شامل).
  // ورقة بوقت محدد، ثم تصحيح: المسائل آلياً بمعطيات تتغير لكل طالب، والشرح بمقارنة جوابه بالجواب النموذجي.
  const EXT = {
    daily: { name: "الامتحان اليومي", sub: "مواضيع تختارها أنت · ٢٠ دقيقة", min: 20, th: { th: 5, pr: 0 }, pr: { th: 0, pr: 3 }, mix: { th: 3, pr: 2 } },
    monthly: { name: "الامتحان الشهري", sub: "فصل كامل أو مواضيع منه · ساعة", min: 60, th: { th: 10, pr: 0 }, pr: { th: 0, pr: 4 }, mix: { th: 5, pr: 2 } },
    mid: { name: "امتحان نصف السنة", sub: "الفصول التي تختارها · ساعتان", min: 120, th: { th: 12, pr: 0 }, pr: { th: 0, pr: 5 }, mix: { th: 7, pr: 3 } },
  };
  const MODES = [["mix", "شامل"], ["th", "شرح فقط"], ["pr", "مسائل فقط"]];
  const TH_PTS = 10, PR_PTS = 20; // درجة سؤال الشرح ودرجة المسألة
  async function pageExamSetup(type, pre) { const my$ = RSEQ;
    const X = EXT[type]; if (!X) return go("#/exams");
    const [idx, open, pc] = await Promise.all([index(), A.chapters(), A.paperCan ? A.paperCan().catch(() => ({ can: false })) : { can: false }]); const chs = idx.filter((c) => open.includes(c.ch));
    const multi = type === "mid";
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/exams">→ الامتحانات</a></p><h1>${X.name}</h1><p class="mute">${X.sub}</p>${paperResume()}
      <div class="card"><h3 style="margin-top:0">${multi ? "١. الفصول الداخلة في الامتحان" : "١. الفصل"}</h3>
        ${multi ? `<div class="chk">${chs.map((c) => `<label><input type="checkbox" name="ec" value="${c.ch}"> ${chN(c.ch)}: ${esc(c.title)}</label>`).join("")}</div>`
          : `<select id="ech"><option value="">اختر الفصل</option>${chs.map((c) => `<option value="${c.ch}">${chN(c.ch)}: ${esc(c.title)}</option>`).join("")}</select>`}
        <div id="etw" hidden><h3>٢. ${type === "monthly" ? "المحتوى" : "المواضيع"}</h3>
          ${type === "monthly" ? `<div class="seg" id="escope"><a href="#" data-v="all" class="on">الفصل كاملاً</a><a href="#" data-v="some">مواضيع أختارها</a></div>` : ""}
          <div class="chk" id="etp"></div></div>
        <h3>${multi ? "٢" : "٣"}. نوع الأسئلة</h3><div class="seg" id="emode">${MODES.map(([v, t], i) => `<a href="#" data-v="${v}"${i ? "" : ' class="on"'}>${t}</a>`).join("")}</div>
        ${pc.can || pc.why ? `<h3>${multi ? "٣" : "٤"}. من يصحّح؟</h3><div class="seg" id="ewho"><a href="#" data-v="sys" class="on">المنصة فوراً</a><a href="#" data-v="tch"${pc.can ? "" : ' class="off" aria-disabled="true"'}>الأستاذ يصحّح ورقتي</a></div>` : ""}
        <p class="small mute" id="ehint"></p><button class="btn block" id="ego">ابدأ الامتحان</button></div>`;
    let mode = "mix", scope = "all", who = "sys";
    if (pre === "tch" && pc.can) { who = "tch"; view.querySelectorAll("#ewho a").forEach((x) => x.classList.toggle("on", x.dataset.v === "tch")); }
    const seg = (id, f) => view.querySelectorAll(`#${id} a`).forEach((a) => (a.onclick = (e) => { e.preventDefault(); view.querySelectorAll(`#${id} a`).forEach((x) => x.classList.toggle("on", x === a)); f(a.dataset.v); }));
    const hint = () => { const n = X[mode]; $("#ehint").textContent = [n.th ? ar(n.th) + " أسئلة شرح" : "", n.pr ? ar(n.pr) + " مسائل" : ""].filter(Boolean).join(" و") + " · الوقت " + (X.min >= 60 ? ar(X.min / 60) + (X.min === 60 ? " ساعة" : " ساعة") : ar(X.min) + " دقيقة")
      + (who === "tch" ? ". تحلّ على ورقة ثم تصوّرها وترسلها، فيصحّحها الأستاذ وتصلك درجته." : ""); };
    seg("emode", (v) => { mode = v; hint(); }); hint();
    // من يصحّح: المنصة فوراً (الأصل)، أو الأستاذ يصحّح ورقة الطالب المصوَّرة. لا يظهر إلا لمن يسمح له الأستاذ بإرسال الأوراق
    view.querySelectorAll("#ewho a").forEach((a) => (a.onclick = (e) => { e.preventDefault(); if (a.classList.contains("off")) return toast(pc.why);
      view.querySelectorAll("#ewho a").forEach((x) => x.classList.toggle("on", x === a)); who = a.dataset.v; hint(); }));
    if ($("#escope")) seg("escope", (v) => { scope = v; $("#etp").hidden = v === "all"; });
    if ($("#ech")) $("#ech").onchange = async () => {
      const ch = +$("#ech").value; $("#etw").hidden = !ch; if (!ch) return;
      const b = await bankOf(ch); $("#etp").innerHTML = b.topics.filter((t) => t.n).map((t) => `<label><input type="checkbox" name="et" value="${esc(t.num)}"${type === "daily" ? "" : " checked"}> ${esc(t.title)}</label>`).join("");
      $("#etp").hidden = type === "monthly" && scope === "all";
    };
    $("#ego").onclick = async (e) => {
      const b = e.target; let sel;
      if (multi) { const cs = [...view.querySelectorAll("[name=ec]:checked")].map((x) => +x.value); if (!cs.length) return toast("اختر فصلاً واحداً على الأقل"); sel = cs.map((ch) => ({ ch, topics: null })); }
      else { const ch = +($("#ech").value || 0); if (!ch) return toast("اختر الفصل");
        const tps = type === "monthly" && scope === "all" ? null : [...view.querySelectorAll("[name=et]:checked")].map((x) => x.value);
        if (tps && !tps.length) return toast("اختر موضوعاً واحداً على الأقل"); sel = [{ ch, topics: tps }]; }
      const old = who === "tch" ? curPaper() : null;
      if (old && !confirm("عندك امتحان لم تُرسل ورقته بعد. هل تتركه وتبدأ امتحاناً جديداً؟")) return;
      busy(b, true);
      try { const paper = await buildPaper(type, mode, sel, who); if (!paper.items.length) { busy(b, false); return toast("لا توجد أسئلة كافية لهذا الاختيار بعد، جرّب نوعاً آخر"); }
        if (who !== "tch") return live$(typeof my$ === "undefined" ? undefined : my$) && examPaper(paper);
        if (old && old.id) await A.paperDel(old.id).catch(() => {});
        setPaper({ v: 1, type, mode, title: paper.title, min: paper.min, t0: Date.now(), end: null, id: null, items: paper.items.map(paperRef) }); go("#/paper"); }
      catch (x) { busy(b, false); toast(x.message); }
    };
  }
  // نوزّع الأسئلة على الفصول بالتساوي، ونفضّل أسئلة الوزاري في الشهري ونصف السنة
  // who = "tch" (الأستاذ يصحّح الورقة): المسائل وزارية محلولة بمعطياتها الأصلية (content/wz) حين يكون الاختيار فصلاً كاملاً؛ ومع مواضيع
  // مختارة تُقدَّم مسائل تلك المواضيع ثم تُكمَّل من وزاريات الفصل (المسائل الوزارية غير مصنّفة بالمواضيع)
  async function buildPaper(type, mode, sel, who) {
    const X = EXT[type], need = X[mode], th = {}, pr = {};
    for (const s of sel) {
      const bk = await bankOf(s.ch), pb = await probsOf(s.ch), inT = (t) => !s.topics || s.topics.includes(t);
      let tq = shuffle(qPool(bk).filter((q) => inT(q.t) && q.a)); if (type !== "daily") tq.sort((a, b) => (b.src ? 1 : 0) - (a.src ? 1 : 0));
      th[s.ch] = tq.map((q) => ({ k: "th", ch: s.ch, q }));
      const mk = (it) => { const { r, v, env } = penvI(it); let ans; try { ans = pev(it.ans, env); } catch (e) { ans = NaN; } return { k: "pr", ch: s.ch, it, env, ans, r, v }; };
      const inP = pb.items.filter((it) => inT(it.t)), outP = s.topics ? pb.items.filter((it) => !inT(it.t)) : [];
      if (who === "tch") { const wz = need.pr ? shuffle((await wzOf(s.ch)).items).map((w) => ({ k: "wz", ch: s.ch, w })) : [];
        pr[s.ch] = s.topics ? shuffle(inP).map(mk).concat(wz, shuffle(outP).map(mk)) : wz.concat(shuffle(inP).map(mk)); }
      else pr[s.ch] = shuffle(inP.length < need.pr ? inP.concat(outP) : inP).map(mk); // مسائل قليلة: نكمل من الفصل
    }
    const take = (pool, n) => { const out = [], cs = sel.map((s) => s.ch); let i = 0, guard = 0; while (out.length < n && guard++ < 500) { const l = pool[cs[i++ % cs.length]]; if (l.length) out.push(l.shift()); else if (cs.every((c) => !pool[c].length)) break; } return out; };
    const items = take(th, need.th).concat(take(pr, need.pr));
    const title = X.name + " · " + (sel.length === 1 ? chN(sel[0].ch) : "الفصول " + sel.map((s) => ORD[s.ch]).join("، "));
    return { type, mode, title, sel, items, min: X.min, short: need.th + need.pr > items.length };
  }
  const ptsOf = (x) => x.pts || (x.k === "th" ? TH_PTS : x.k === "mc" ? MC_PTS : PR_PTS); // درجة السؤال: من الواجب إن حددها، وإلا حسب نوعه
  function examPaper(P) {
    const t0 = Date.now(), lim = P.min * 60; let tick = null, done = false; // lim صفر: واجب بلا وقت
    const clock = () => { const left = Math.max(0, lim - Math.floor((Date.now() - t0) / 1000)); return ar(Math.floor(left / 60)) + ":" + ar(String(left % 60).padStart(2, "0")); };
    const total = P.items.reduce((s, x) => s + ptsOf(x), 0);
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="exhead"><b>${esc(P.title)}</b>${lim ? `<span class="timer" id="clk" dir="ltr">${clock()}</span>` : ""}</div>
      <p class="small mute">${ar(P.items.length)} أسئلة · الدرجة من ${ar(total)}${P.short ? " · الأسئلة المتوفرة أقل من المطلوب لهذا الاختيار" : ""}. ${P.task ? "اكتب أجوبتك ثم اضغط «سلّم»." : "اكتب أجوبتك ثم اضغط «سلّم الامتحان»."}</p>
      ${P.items.map((x, i) => `<div class="tq exq qc" id="q${i}"${tcS(x.k === "th" ? x.q.tag : x.k === "mc" ? "اختر" : "مسألة")}><div class="exn"><span class="qn">س${ar(i + 1)}</span><span class="small mute">${chN(x.ch)} · ${ar(ptsOf(x))} درجة</span></div>
        ${x.k === "mc" ? `<div class="q">${tagH("اختر")}${esc(x.m.q)}</div>${figHtml(x.m, "fig")}${optsH(x.m, (x.order = optOrder(x.m)))}`
          : x.k === "wz" ? `${itemQ(x)}<textarea class="mine" rows="4" data-i="${i}" placeholder="اكتب خطوات الحل والناتج"></textarea>` : x.k === "th" ? `<div class="q">${tagH(x.q.tag)}${esc(x.q.q)}${wzH(x.q.src)}</div>${figHtml(x.q, "fig")}${x.q.o ? `<div class="qo">${x.q.o}</div>` : ""}<textarea class="mine" rows="3" data-i="${i}" placeholder="اكتب جوابك هنا"></textarea>`
          : `<div class="pq">${tagH("مسألة")}${ptpl(x.it.q, x.env)}</div><div class="pin"><label class="pl">${ptpl("$" + x.it.ask + " =$", x.env)}</label><input class="ltr" data-i="${i}" inputmode="decimal" placeholder="الناتج"><span class="px" dir="ltr"><b>×10</b><input class="ltr pexp" data-e="${i}" inputmode="numeric" placeholder="أس"></span>${x.it.unit ? `<span class="pu">${ptpl("$" + x.it.unit + "$", x.env)}</span>` : ""}</div>`}</div>`).join("")}
      <button class="btn gold block" id="sub">${P.task ? "سلّم إلى الأستاذ" : "سلّم الامتحان"}</button>`;
    // الاختيار من متعدد: يختار الطالب جواباً (ويغيّره) ولا يظهر الصحيح إلا بعد التسليم
    view.querySelectorAll(".exq .opts").forEach((o) => { const x = P.items[+o.closest(".exq").id.slice(1)]; o.querySelectorAll("button").forEach((b) => (b.onclick = () => { x.pick = +b.dataset.k; o.querySelectorAll("button").forEach((y) => y.classList.toggle("on", y === b)); })); });
    if (lim) tick = setInterval(() => { const el = $("#clk"); if (!el) return clearInterval(tick); el.textContent = clock(); if (Date.now() - t0 >= lim * 1000) { clearInterval(tick); toast("انتهى الوقت، سُلّم الامتحان"); submit(); } }, 1000);
    view._cleanup = () => clearInterval(tick);
    const leave = (e) => { e.preventDefault(); e.returnValue = ""; }; addEventListener("beforeunload", leave);
    $("#sub").onclick = () => { const empty = P.items.filter((x, i) => (x.k === "mc" ? x.pick == null : !String((view.querySelector(`[data-i="${i}"]`) || {}).value || "").trim())).length;
      if (empty && !confirm("بقي " + empty + " من الأسئلة بلا جواب. هل تسلّم الامتحان؟")) return; submit(); };
    function submit() {
      if (done) return; done = true; clearInterval(tick); removeEventListener("beforeunload", leave);
      P.items.forEach((x, i) => { const v = (view.querySelector(`[data-i="${i}"]`) || {}).value || "";
        if (x.k === "mc") { x.mine = x.pick == null ? "" : x.m.o[x.pick]; x.score = x.pick === x.m.a ? ptsOf(x) : 0; }
        else if (x.k === "th" || x.k === "wz") x.mine = v.trim();
        else { let n = pnum(v); const e = A.latin(String((view.querySelector(`[data-e="${i}"]`) || {}).value || "")).replace(/\s+/g, "").replace(/−/g, "-"); if (e && /^[+-]?\d+$/.test(e)) n *= Math.pow(10, +e);
          x.mine = v.trim() ? v.trim() + (e ? " ×10^" + e : "") : ""; x.score = !isNaN(n) && pOK(n, x.ans) ? ptsOf(x) : 0; } });
      P.secs = Math.round((Date.now() - t0) / 1000); live$(typeof my$ === "undefined" ? undefined : my$) && examMark(P);
    }
  }
  function examMark(P) {
    const total = P.items.reduce((s, x) => s + ptsOf(x), 0);
    window.scrollTo(0, 0);
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="exhead"><b>تصحيح · ${esc(P.title)}</b><span class="timer" id="sc"></span></div>
      <p class="small mute">المسائل صُحّحت آلياً. في أسئلة الشرح قارن جوابك بالجواب النموذجي وقيّمه بصدق، ثم تظهر درجتك.</p>
      ${P.items.map((x, i) => `<div class="tq exq qc"${tcS(x.k === "th" ? x.q.tag : x.k === "mc" ? "اختر" : "مسألة")}><div class="exn"><span class="qn">س${ar(i + 1)}</span><span class="small mute">${ar(ptsOf(x))} درجة</span></div>
        ${x.k === "wz" ? `${itemQ(x)}<div class="exmine"><small>جوابك</small>${x.mine ? esc(x.mine) : '<span class="mute">لم تكتب جواباً</span>'}</div>${itemA(x)}<div class="self" data-i="${i}"><button data-s="1">✓ حلّي صحيح</button><button data-s="0.5">◐ نصفه</button><button data-s="0">✗ خطأ</button></div>`
          : x.k === "mc" ? `<div class="q">${tagH("اختر")}${esc(x.m.q)}</div>${figHtml(x.m, "fig")}<div class="exmine ${x.score ? "ok" : "no"}"><small>جوابك</small>${x.mine ? esc(x.mine) : "—"} ${x.score ? "✓ صحيح" : "✗"}</div>${itemA({ m: x.m })}` : x.k === "th" ? `<div class="q">${tagH(x.q.tag)}${esc(x.q.q)}${wzH(x.q.src)}</div>${figHtml(x.q, "fig")}<div class="exmine"><small>جوابك</small>${x.mine ? esc(x.mine) : '<span class="mute">لم تكتب جواباً</span>'}</div>
            <div class="ans">${x.q.a}${figHtml(x.q, "afig")}</div><div class="self" data-i="${i}"><button data-s="1">✓ جوابي صحيح</button><button data-s="0.5">◐ نصفه</button><button data-s="0">✗ خطأ</button></div>`
          : `<div class="pq">${tagH("مسألة")}${ptpl(x.it.q, x.env)}</div><div class="exmine ${x.score ? "ok" : "no"}"><small>جوابك</small><span dir="ltr">${x.mine ? esc(x.mine) : "—"}</span> ${x.score ? "✓ صحيح" : "✗ الجواب الصحيح: <b dir=\"ltr\">" + fmtN(x.ans) + " " + esc(x.it.unit || "") + "</b>"}</div>
            <div class="why"><b>الحل</b><div class="ps">${ptpl(x.it.sol, x.env)}</div></div>`}</div>`).join("")}
      <div id="exres"></div>`;
    const draw = async () => {
      const left = P.items.filter((x) => (x.k === "th" || x.k === "wz") && x.score == null).length, got = P.items.reduce((s, x) => s + (x.score || 0), 0);
      $("#sc").textContent = ar(got) + " / " + ar(total);
      if (left) { $("#exres").innerHTML = `<p class="center mute">بقي تقييم ${ar(left)} من أسئلة الشرح.</p>`; return; }
      if (P.saved) return; P.saved = true;
      const pct = Math.round((100 * got) / total);
      $("#exres").innerHTML = `<div class="card res"><p class="mute">${esc(P.title)}</p><div class="big">${ar(pct)}٪</div><p>${ar(got)} من ${ar(total)} · ${ar(Math.round(P.secs / 60))} دقيقة</p>
        <p>${pct >= 90 ? "ممتاز! مستوى امتحان وزاري." : pct >= 60 ? "جيد. راجع الأسئلة التي أخطأت فيها." : "راجع الشرح ثم أعد الامتحان."}</p>
        ${noShare() ? "" : `<button class="btn gold block" id="gshare" type="button">📸 شارك نتيجتك</button>`}
        <div class="row">${P.task ? `<a class="btn" href="#/class">صفّي</a><a class="btn ghost" href="#/home">الرئيسية</a>` : `<a class="btn" href="#/exam/${P.type}">امتحان جديد</a><a class="btn ghost" href="#/exams">الامتحانات</a>`}</div><p class="small mute" id="sv"></p></div>`;
      if ($("#gshare")) $("#gshare").onclick = () => GROW.shareCard({ title: P.title, pct, line: ar(got) + " من " + ar(total), streak: streak(prog()) });
      P.items.forEach((x) => { if (x.k === "th") rate(x.q, x.ch, x.score === ptsOf(x) ? 2 : x.score ? 1 : 0); else if (x.k === "pr") savePr(x.it.id, x.score ? 3 : 0); });
      if (P.task) { // واجب من الأستاذ: يُسلَّم مرة واحدة، والخادم يسجّل درجته لكل فصل
        try { const r = await A.taskSubmit({ id: P.task, score: got, total, secs: P.secs, answers: P.items.map((x) => ({ mine: x.mine || "", s: x.score || 0 })) });
          $("#sv").textContent = r && r.late ? "سُلّم إلى الأستاذ ✓ (متأخراً)" : "سُلّم إلى الأستاذ ✓"; $("#sv").classList.add("ok"); }
        catch (e) { $("#sv").textContent = "لم يُسلَّم: " + e.message; }
      } else if (A.mode !== "classroom") { // درجة لكل فصل، ليرى الأستاذ أين يضعف الطالب
        const per = {}; P.items.forEach((x) => { const r = per[x.ch] = per[x.ch] || { s: 0, t: 0 }; r.s += x.score || 0; r.t += ptsOf(x); });
        try { for (const ch in per) await A.saveAttempt({ chapter: +ch, kind: "exam", score: per[ch].s, total: per[ch].t, detail: { type: P.type, mode: P.mode } }); $("#sv").textContent = "حُفظت الدرجة ✓"; }
        catch (e) { $("#sv").textContent = "لم تُحفظ الدرجة: " + e.message; }
      }
    };
    view.querySelectorAll(".self").forEach((g) => g.querySelectorAll("button").forEach((b) => (b.onclick = () => {
      const x = P.items[+g.dataset.i]; if (P.saved) return; x.score = Math.round(ptsOf(x) * +b.dataset.s);
      g.querySelectorAll("button").forEach((y) => y.classList.toggle("on", y === b)); draw();
    })));
    draw();
  }

  /* ===================== امتحان يصحّحه الأستاذ ===================== */
  // الطالب يحل على ورقة، ثم يصوّرها ويرسل صورها؛ والأستاذ يصحّحها من لوحته ويضع درجة كل سؤال وملاحظة (أو يعيدها ليعاد تصويرها).
  // الورقة تُحفظ مراجعَ إلى أسئلة المنصة (النوع والفصل والمعرّف) لا نصوصاً: شاشة الأستاذ تعيد كتابة السؤال وجوابه من محتوى المنصة،
  // فلا يُعرض فيها نص HTML أرسله طالب. txt نص السؤال للمطابقة (إن تغيّر البنك بعد الامتحان عُرض هذا النص وحده، مهرَّباً).
  // الامتحان الجاري يُحفظ في الهاتف (plat-paper:<الحساب>) فلا يضيع بإعادة تحميل الصفحة (iOS قد يعيدها عند الرجوع من الكاميرا)،
  // وكل صورة تُرفع فور اختيارها إلى مسودة على الخادم. فحوصه: tools/tests/papers.test.js، وأوامر الخادم paper_* في server/api.php
  const PPK = () => "plat-paper:" + ((A.user() || {}).id || "x");
  const curPaper = () => loadJ(PPK(), null), setPaper = (S) => (S ? saveJ(PPK(), S) : localStorage.removeItem(PPK()));
  const stripT = (h) => String(h).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
  const paperRef = (x) => (x.k === "th" ? { k: "th", ch: x.ch, id: x.q.id, pts: TH_PTS, txt: String(x.q.q).slice(0, 600) }
    : x.k === "wz" ? { k: "wz", ch: x.ch, id: x.w.id, pts: PR_PTS, txt: stripT(x.w.q).slice(0, 600) }
    : { k: "pr", ch: x.ch, id: x.it.id, pts: PR_PTS, txt: stripT(ptpl(x.it.q, x.env)).slice(0, 600), r: x.r, v: x.v });
  // مراجع الورقة ← أسئلتها من محتوى المنصة. المرجع الذي لم يعد يطابق سؤالاً يبقى بنصه الاحتياطي (o.q و o.w و o.it غير معرّفة)
  async function paperItems(refs) {
    return Promise.all((refs || []).map(async (r) => {
      const o = { ref: r, k: r.k, ch: r.ch, pts: r.pts };
      try {
        if (r.k === "th") { const q = (await bankOf(r.ch)).qs.find((x) => x.id === r.id); if (q && String(q.q).slice(0, 600) === r.txt) o.q = q; }
        else if (r.k === "wz") { const w = (await wzOf(r.ch)).items.find((x) => x.id === r.id); if (w && stripT(w.q).slice(0, 600) === r.txt) o.w = w; }
        else if (r.k === "mc") { const q = ((await A.content(r.ch)).mcq || [])[+r.id]; if (q && String(q.q).slice(0, 600) === r.txt) o.m = q; }
        else if (r.k === "pr") { const it = (await probsOf(r.ch)).items.find((x) => x.id === r.id), env = it && penvOf(it, r.r, r.v);
          if (env && stripT(ptpl(it.q, env)).slice(0, 600) === r.txt) { o.it = it; o.env = env; try { o.ans = pev(it.ans, env); } catch (e) { o.ans = NaN; } } }
      } catch (e) {}
      return o;
    }));
  }
  const itemTag = (o) => (o.q ? o.q.tag : o.k === "mc" ? "اختر" : o.k === "th" ? "سؤال" : "مسألة");
  const itemQ = (o) => (o.m ? `<div class="q">${tagH("اختر")}${esc(o.m.q)}</div>${figHtml(o.m, "fig")}${optsH(o.m, optOrder(o.m, true))}` : o.q ? `<div class="q">${tagH(o.q.tag)}${esc(o.q.q)}${wzH(o.q.src)}</div>${figHtml(o.q, "fig")}${o.q.o ? `<div class="qo">${o.q.o}</div>` : ""}`
    : o.w ? `<div class="pq">${tagH("مسألة")}${o.w.q}${o.w.book ? ` <span class="wzb">${esc(o.w.book)}</span>` : ""}${wzH(o.w.src)}${wzH(o.w.sim, true)}</div>${figHtml(o.w, "fig")}`
    : o.it ? `<div class="pq">${tagH("مسألة")}${ptpl(o.it.q, o.env)}</div>`
    : `<div class="q">${tagH(itemTag(o))}${esc(o.ref.txt)}</div><p class="small mute pold">نص السؤال كما كان عند الامتحان (تغيّر بنك الأسئلة بعده).</p>`);
  const itemA = (o) => (o.m ? `<div class="why"><b class="wok">الجواب: ${esc(o.m.o[o.m.a])}</b>${o.m.why ? `<p><span class="jc">ج</span>${esc(o.m.why)}</p>` : ""}</div>` : o.q ? `<div class="ans">${o.q.a || ""}${figHtml(o.q, "afig")}</div>` : o.w ? `<div class="wsol">${o.w.a}${figHtml(o.w, "afig")}</div>`
    : o.it ? `<div class="why"><b>الحل</b><div class="ps">${ptpl(o.it.sol, o.env)}</div><p>الناتج: <b dir="ltr">${fmtN(o.ans)} ${esc(o.it.unit || "")}</b></p></div>` : "");
  const itemCard = (o, i, extra) => `<div class="tq exq qc${o.w ? " wzp" : ""}" id="q${i}"${tcS(itemTag(o))}><div class="exn"><span class="qn">س${ar(i + 1)}</span><span class="small mute">${chN(o.ch)} · ${ar(o.pts)} درجة</span></div>${itemQ(o)}${extra || ""}</div>`;
  // بطاقة «أكمل امتحانك» حيث يحتاجها الطالب (الرئيسية وصفحتا الامتحانات)
  const paperResume = () => { const S = A.mode === "classroom" ? null : curPaper(); return S ? `<a class="task pcur" href="#/paper">${IC.exam}<div><small>امتحان لم تُرسل ورقته بعد</small><b>${esc(S.title)}</b></div><span class="go">أكمل</span></a>` : ""; };
  async function paperQuit(S) {
    if (!confirm("هل تلغي هذا الامتحان؟ لن تُرسل ورقته إلى الأستاذ.")) return;
    if (S.id && A.paperDel) await A.paperDel(S.id).catch(() => {}); setPaper(null); go("#/exams");
  }
  async function pagePaper() { const my$ = RSEQ;
    const S = curPaper(); if (!S || !A.paperNew) return go("#/exams");
    if (!S.end && Date.now() - S.t0 >= S.min * 60e3) { S.end = S.t0 + S.min * 60e3; setPaper(S); } // مضى الوقت والصفحة مغلقة
    const items = await paperItems(S.items); figWarm(items.map((o) => o.q || o.w));
    return S.end ? paperAttach(S, items) : live$(typeof my$ === "undefined" ? undefined : my$) && paperSolve(S, items);
  }
  function paperSolve(S, items) {
    const lim = S.min * 60, total = S.items.reduce((n, x) => n + x.pts, 0); let tick = null;
    const clock = () => { const left = Math.max(0, lim - Math.floor((Date.now() - S.t0) / 1000)); return ar(Math.floor(left / 60)) + ":" + ar(String(left % 60).padStart(2, "0")); };
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="exhead"><b>${esc(S.title)}</b><span class="timer" id="clk" dir="ltr">${clock()}</span></div>
      <div class="why pnote"><b>هذا الامتحان يصحّحه الأستاذ</b><p>حلّ على ورقة: اكتب اسمك في أعلاها ورقم كل سؤال قبل جوابه. حين تنتهي صوّر الورقة وأرسلها من هنا.</p></div>
      <p class="small mute">${ar(items.length)} أسئلة · الدرجة من ${ar(total)}</p>
      ${items.map((o, i) => itemCard(o, i)).join("")}
      <button class="btn gold block" id="pdone" type="button">انتهيت من الحل: صوّر ورقتي</button>
      <p class="pctr"><button class="lnk" id="pquit" type="button">ألغِ هذا الامتحان</button></p>`;
    const finish = (auto) => { clearInterval(tick); S.end = Math.min(Date.now(), S.t0 + lim * 1000); setPaper(S); if (auto) toast("انتهى وقت الحل. صوّر ورقتك وأرسلها الآن"); route(true); };
    tick = setInterval(() => { const el = $("#clk"); if (!el) return clearInterval(tick); el.textContent = clock(); if (Date.now() - S.t0 >= lim * 1000) finish(true); }, 1000);
    view._cleanup = () => clearInterval(tick);
    $("#pdone").onclick = () => finish(false); $("#pquit").onclick = () => paperQuit(S);
  }
  async function paperAttach(S, items) {
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="exhead"><b>${esc(S.title)}</b><span class="pst st-draft">لم تُرسل بعد</span></div><h1>صوّر ورقتك وأرسلها</h1>
      <div class="card" id="pup"><p class="mute">لحظة…</p></div>
      <details class="card pqs"><summary>أسئلة الامتحان (${ar(items.length)})</summary>${items.map((o, i) => itemCard(o, i)).join("")}</details>
      <p class="pctr"><button class="lnk" id="pquit" type="button">ألغِ هذا الامتحان</button></p>`;
    $("#pquit").onclick = () => paperQuit(S);
    const box = $("#pup"); let pages = [];
    const open = async () => { const r = await A.paperNew({ type: S.type, mode: S.mode, title: S.title, min: S.min, items: S.items }); S.id = r.id; setPaper(S); };
    try { if (S.id) { try { pages = (await A.paperGet(S.id)).pages; } catch (e) { S.id = null; } } if (!S.id) await open(); } // المسودة التي حُذفت من الخادم تُفتح من جديد
    catch (e) { if (box.isConnected) { box.innerHTML = `<p class="err">${esc(e.message)}</p><button class="btn" id="pretry" type="button">إعادة المحاولة</button>`; $("#pretry").onclick = () => route(true); } return; }
    if (!box.isConnected) return;
    attachUI(box, S.id, pages, Math.round((S.end - S.t0) / 1000), () => {
      setPaper(null); const p = prog(); p.papers = 1; p.days[day()] = (p.days[day()] || 0) + S.items.length; saveP(p);
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="card res psent"><p class="mute">${esc(S.title)}</p><div class="big">✓</div><h2>وصلت ورقتك إلى الأستاذ</h2>
        <p>حين يصحّحها تجد درجتك وملاحظته في «أوراقي»، ويظهر لك تنبيه في الصفحة الرئيسية.</p>
        <div class="row"><a class="btn" href="#/papers/${S.id}">الأجوبة النموذجية</a><a class="btn ghost" href="#/exams">الامتحانات</a></div></div>`;
      window.scrollTo(0, 0);
    });
  }
  // صورة الورقة قبل الرفع: تُصغَّر إلى ٢٠٠٠ بكسل في ضلعها الأطول وتُحفظ JPEG (نحو ٣٠٠ كيلوبايت بدل عدة ميغات)، فتُرفع سريعاً على شبكة الهاتف.
  // وإعادة رسمها تحذف ما تحمله صورة الكاميرا من بيانات (الموقع ونوع الهاتف)، فلا يصل إلى الخادم غير الصورة
  async function shrink(file) {
    let src = null, url = null;
    try { src = await createImageBitmap(file, { imageOrientation: "from-image" }); }
    catch (e) { url = URL.createObjectURL(file); src = await new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => no(new Error("تعذّر فتح هذه الصورة. التقطها بكاميرا الهاتف مباشرة")); im.src = url; }); }
    const w0 = src.naturalWidth || src.width, h0 = src.naturalHeight || src.height;
    try {
      for (const [side, q] of [[2000, 0.82], [1600, 0.72], [1200, 0.6]]) {
        const k = Math.min(1, side / Math.max(w0, h0)), cv = document.createElement("canvas"); cv.width = Math.max(1, Math.round(w0 * k)); cv.height = Math.max(1, Math.round(h0 * k));
        const cx = cv.getContext("2d"); cx.fillStyle = "#FFFFFF"; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(src, 0, 0, cv.width, cv.height);
        const blob = await new Promise((ok) => cv.toBlob(ok, "image/jpeg", q));
        if (blob && blob.size <= 1200000) return blob;
      }
      throw new Error("الصورة كبيرة جداً، أعد التقاطها");
    } finally { if (url) URL.revokeObjectURL(url); if (src.close) src.close(); }
  }
  // خطوة التصوير والإرسال (للورقة الجديدة، وللورقة التي أعادها الأستاذ): تعرض الصفحات المرفوعة مرقّمة، وتضيف وتحذف، ثم ترسل
  function attachUI(box, id, pages, secs, onSent) {
    const urls = {}; let working = 0;
    box.innerHTML = `<p>صوّر كل صفحة من ورقتك صورة واضحة ومستقيمة، بترتيب الصفحات.</p>
      <div class="pth" id="pth"></div>
      <div class="row pbtns"><label class="btn" for="pcam">📷 صوّر صفحة</label><label class="btn ghost" for="pfile">اختر صوراً أو PDF</label></div>
      <input type="file" id="pcam" class="vh" accept="image/*" capture="environment"><input type="file" id="pfile" class="vh" accept="image/*,application/pdf" multiple>
      <p class="small" id="pst" role="status"></p>
      <button class="btn gold block" id="psend" type="button" disabled>أرسل ورقتي إلى الأستاذ</button>
      <p class="small mute">تصل ورقتك إلى الأستاذ وحده ليصحّحها، وتُحذف صورها من المنصة بعد ستين يوماً من تصحيحها.</p>`;
    const st = (t, bad) => { const el = $("#pst", box); if (el) { el.textContent = t || ""; el.classList.toggle("err", !!(bad && t)); } };
    const draw = () => { const th = $("#pth", box); if (!th) return;
      th.innerHTML = pages.map((p, i) => `<figure class="pt" data-n="${p.n}">${p.t === "pdf" ? `<span class="ppdf">PDF</span>` : `<img alt="الصفحة ${ar(i + 1)}"${urls[p.n] ? ` src="${urls[p.n]}"` : ""}>`}<figcaption>${ar(i + 1)}</figcaption><button type="button" class="pdel" aria-label="احذف الصفحة ${ar(i + 1)}">✕</button></figure>`).join("");
      $("#psend", box).disabled = !pages.length || working > 0; };
    const thumbs = () => pages.forEach((p) => { if (p.t === "pdf" || urls[p.n] != null) return; urls[p.n] = "";
      A.paperFile(id, p.n).then((b) => { urls[p.n] = URL.createObjectURL(b); const im = box.querySelector(`.pt[data-n="${p.n}"] img`); if (im) im.src = urls[p.n]; }).catch(() => { delete urls[p.n]; }); });
    async function add(list) {
      working++; draw();
      try {
        for (let i = 0; i < list.length; i++) { const f = list[i], pdf = f.type === "application/pdf" || /\.pdf$/i.test(f.name);
          if (pages.length >= 12) throw new Error("الورقة لا تزيد على ١٢ صورة");
          if (pdf ? f.size > 10e6 : !/^image\//.test(f.type) && !/\.(jpe?g|png|heic|heif|webp)$/i.test(f.name)) throw new Error(pdf ? "ملف PDF أكبر من ١٠ ميغا. صوّر الصفحات بدلاً منه" : "أرسل صور الورقة أو ملف PDF فقط");
          st(list.length > 1 ? "جارٍ رفع " + ar(i + 1) + " من " + ar(list.length) + "…" : pdf ? "جارٍ رفع الملف…" : "جارٍ رفع الصورة…");
          const blob = pdf ? f : await shrink(f), r = await A.paperPage(id, blob, pdf ? "pdf" : "jpg");
          pages = r.pages; if (!pdf) urls[r.n] = URL.createObjectURL(blob); draw(); }
        st("");
      } catch (e) { st(e.message, true); } finally { working--; draw(); }
    }
    box.querySelectorAll("input[type=file]").forEach((inp) => (inp.onchange = () => { const l = [...inp.files]; inp.value = ""; if (l.length) add(l); }));
    box.onclick = async (e) => {
      const d = e.target.closest(".pdel");
      if (d) { const n = +d.closest(".pt").dataset.n; d.disabled = true;
        try { pages = (await A.paperPageDel(id, n)).pages; if (urls[n]) URL.revokeObjectURL(urls[n]); delete urls[n]; draw(); } catch (x) { st(x.message, true); d.disabled = false; } return; }
      const t = e.target.closest(".pt"); if (t && t.querySelector("img[src]")) paperView(pages.filter((p) => urls[p.n]).map((p) => urls[p.n]), pages.filter((p) => urls[p.n]).findIndex((p) => p.n === +t.dataset.n));
    };
    $("#psend", box).onclick = async (e) => { const b = e.currentTarget; busy(b, true); try { await A.paperDone(id, secs); onSent(); } catch (x) { busy(b, false); st(x.message, true); } };
    draw(); thumbs();
    const prev = view._cleanup; view._cleanup = () => { if (prev) prev(); Object.values(urls).forEach((u) => u && URL.revokeObjectURL(u)); };
  }
  // صورة الورقة مكبّرة: تكبير وتصغير وتدوير (للصورة الملتقطة جانبياً) وتنقّل بين الصفحات
  function paperView(list, i) {
    const ov = document.createElement("div"); let z = 1; list = list.slice();
    ov.className = "pvw"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "صورة الورقة مكبّرة");
    ov.innerHTML = `<div class="pvb"><button type="button" data-a="x">✕ إغلاق</button><button type="button" data-a="p" aria-label="الصفحة السابقة">›</button><span class="pvn"></span><button type="button" data-a="n" aria-label="الصفحة التالية">‹</button>
      <button type="button" data-a="o" aria-label="تصغير">−</button><button type="button" data-a="i" aria-label="تكبير">+</button><button type="button" data-a="r" aria-label="تدوير الصورة">⟳</button></div><div class="pvs"><img alt=""></div>`;
    const img = $("img", ov), lay = () => { img.src = list[i]; img.style.width = z * 100 + "%"; $(".pvn", ov).textContent = ar(i + 1) + " / " + ar(list.length);
      $('[data-a="p"]', ov).disabled = i === 0; $('[data-a="n"]', ov).disabled = i === list.length - 1; };
    const made = [], turn = () => new Promise((ok) => { const im = new Image(); im.onload = () => { const cv = document.createElement("canvas"); cv.width = im.naturalHeight; cv.height = im.naturalWidth;
      const cx = cv.getContext("2d"); cx.translate(cv.width / 2, cv.height / 2); cx.rotate(Math.PI / 2); cx.drawImage(im, -im.naturalWidth / 2, -im.naturalHeight / 2); cv.toBlob((b) => { const u = URL.createObjectURL(b); made.push(u); ok(u); }, "image/jpeg", 0.9); }; im.src = list[i]; });
    const key = (e) => { if (e.key === "Escape") close(); }, close = () => { ov.remove(); removeEventListener("keydown", key); made.forEach((u) => URL.revokeObjectURL(u)); };
    ov.onclick = async (e) => { const a = (e.target.closest("button") || {}).dataset; if (!a) return;
      if (a.a === "x") return close(); if (a.a === "p" && i > 0) i--; if (a.a === "n" && i < list.length - 1) i++;
      if (a.a === "i") z = Math.min(4, z + 0.5); if (a.a === "o") z = Math.max(1, z - 0.5); if (a.a === "r") list[i] = await turn(); lay(); };
    addEventListener("keydown", key); document.body.appendChild(ov); lay();
  }

  // «أوراقي» للطالب و«تصحيح الأوراق» للأستاذ
  const arD = (x) => ar(x).replace(".", "٫");
  const PST = { draft: "لم تُرسل بعد", sent: "عند الأستاذ", back: "أعادها الأستاذ", marked: "صُحّحت" };
  const pstH = (s) => `<span class="pst st-${esc(s)}">${PST[s] || ""}</span>`;
  const pdt = (x) => { if (!x) return ""; const d = new Date(String(x).replace(" ", "T") + "Z"); return isNaN(d) ? "" : d.toLocaleString("ar-IQ", { day: "numeric", month: "long", hour: "numeric", minute: "2-digit" }); };
  const pagesN = (n) => (n === 1 ? "صفحة واحدة" : n === 2 ? "صفحتان" : ar(n) + " صفحات");
  const markOf = (p) => (p.status === "marked" && p.mark != null ? arD(p.mark) + " من " + ar(p.max) : "");
  // صور الورقة للعرض فقط (الأستاذ، والطالب بعد الإرسال): تُكبَّر بالنقر، وملف PDF يُفتح في نافذة
  function paperPhotos(box, id, pages) {
    const urls = {};
    box.innerHTML = `<div class="pth" id="mph">${pages.map((p, i) => `<figure class="pt" data-n="${p.n}">${p.t === "pdf" ? `<button type="button" class="ppdf" data-pdf="${p.n}">PDF</button>` : `<img alt="الصفحة ${ar(i + 1)}">`}<figcaption>${ar(i + 1)}</figcaption></figure>`).join("")}</div>`;
    pages.forEach((p) => A.paperFile(id, p.n).then((b) => { urls[p.n] = URL.createObjectURL(b); const im = box.querySelector(`.pt[data-n="${p.n}"] img`); if (im) im.src = urls[p.n]; }).catch(() => {}));
    box.onclick = (e) => { const t = e.target.closest(".pt"); if (!t) return; const n = +t.dataset.n;
      if (e.target.closest("[data-pdf]")) { if (urls[n]) window.open(urls[n], "_blank"); return; }
      const im = pages.filter((p) => p.t !== "pdf" && urls[p.n]); if (urls[n]) paperView(im.map((p) => urls[p.n]), im.findIndex((p) => p.n === n)); };
    const prev = view._cleanup; view._cleanup = () => { if (prev) prev(); Object.values(urls).forEach((u) => URL.revokeObjectURL(u)); };
  }
  const paperLi = (p, href, who) => `<a class="act pli" href="${href}"><span><b>${who ? esc(p.name || "طالب") + (p.section ? ` <span class="small mute">· ${esc(p.section)}</span>` : "") : esc(p.title)}</b>
    <span>${who ? esc(p.title) + (p.school ? " · " + esc(p.school) : "") + " · " : ""}${pagesN(p.pages)} · ${esc(pdt(p.sent_at || p.created_at))}</span></span>
    <span class="pli2">${pstH(p.status)}${markOf(p) ? `<b>${markOf(p)}</b>` : ""}</span></a>`;
  // تنبيه الطالب في الرئيسية: ورقة صُحّحت أو أُعيدت ولم يفتحها بعد
  const paperAlert = (list) => { const p = (list || []).find((x) => !x.seen && ["marked", "back"].includes(x.status)); if (!p) return "";
    return `<a class="task pnew" href="#/papers/${p.id}">${IC.exam}<div><small>${p.status === "marked" ? "صحّح الأستاذ ورقتك" : "أعاد الأستاذ ورقتك لتصوّرها ثانية"}</small><b>${esc(p.title)}${p.status === "marked" ? " · " + markOf(p) : ""}</b></div><span class="go">افتح</span></a>`; };

  async function pagePapers(id) { const my$ = RSEQ;
    if (!A.papersMine) return go("#/exams");
    if (!id) {
      const l = await A.papersMine();
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/exams">→ الامتحانات</a></p><h1>أوراقي</h1><p class="mute">امتحاناتك التي يصحّحها الأستاذ: درجتك وملاحظته والأجوبة النموذجية.</p>${paperResume()}
        ${l.filter((p) => p.status !== "draft").map((p) => paperLi(p, "#/papers/" + p.id)).join("") || `<p class="mute">لم ترسل ورقة بعد. اختر «الأستاذ يصحّح ورقتي» حين تبدأ امتحاناً.</p>`}`;
      return;
    }
    const P = await A.paperGet(+id); if (P.status === "draft") return go(curPaper() ? "#/paper" : "#/papers");
    const items = await paperItems(P.exam.items); figWarm(items.map((o) => o.q || o.w));
    const mk = P.status === "marked" && Array.isArray(P.marks) ? P.marks : null;
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/papers">→ أوراقي</a></p><div class="exhead"><b>${esc(P.title)}</b>${pstH(P.status)}</div>
      ${P.status === "marked" ? `<div class="card res pres"><p class="mute">درجتك في هذه الورقة</p><div class="big">${markOf(P)}</div>${P.note ? `<div class="why"><b>ملاحظة الأستاذ</b><p>${esc(P.note)}</p></div>` : ""}</div>`
        : P.status === "back" ? `<div class="why"><b>أعاد الأستاذ ورقتك</b><p>${esc(P.note)}</p></div><h2>صوّر ورقتك ثانية وأرسلها</h2><div class="card" id="pup"></div>`
        : `<div class="why"><b>ورقتك عند الأستاذ</b><p>أُرسلت ${esc(pdt(P.sent_at))}. حين يصحّحها تجد درجتك هنا ويظهر لك تنبيه في الصفحة الرئيسية.</p></div>`}
      ${P.status !== "back" ? `<h2>صور ورقتك</h2><div id="pph"></div>` : ""}
      <h2>الأسئلة والأجوبة النموذجية</h2>
      ${items.map((o, i) => itemCard(o, i, (mk ? `<p class="pgot${mk[i] ? "" : " z"}">${arD(mk[i])} من ${ar(o.pts)}</p>` : "") + itemA(o))).join("")}`;
    if (P.status === "back") attachUI($("#pup"), P.id, P.pages, null, () => {
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="card res psent"><p class="mute">${esc(P.title)}</p><div class="big">✓</div><h2>وصلت ورقتك إلى الأستاذ</h2><p>حين يصحّحها تجد درجتك وملاحظته في «أوراقي».</p>
        <div class="row"><a class="btn" href="#/papers">أوراقي</a><a class="btn ghost" href="#/exams">الامتحانات</a></div></div>`; window.scrollTo(0, 0); });
    else paperPhotos($("#pph"), P.id, P.pages);
  }

  async function pageMarking(id) { const my$ = RSEQ;
    const u = A.user(); if (u.kind !== "teacher" || !A.paperList) return go("#/home");
    if (!id) {
      let tab = "sent";
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/teacher">→ لوحة الأستاذ</a></p><h1>تصحيح الأوراق</h1>
        <div class="seg" id="mtabs">${[["sent", "تنتظر التصحيح"], ["marked", "صُحّحت"], ["back", "أُعيدت للتصوير"]].map(([v, t]) => `<a href="#/marking" data-v="${v}">${t}</a>`).join("")}</div><div id="mlist"><p class="mute">لحظة…</p></div>`;
      const draw = async () => { view.querySelectorAll("#mtabs a").forEach((a) => a.classList.toggle("on", a.dataset.v === tab));
        try { const r = await A.paperList(tab); if (!$("#mlist")) return;
          $("#mlist").innerHTML = r.items.map((p) => paperLi(p, "#/marking/" + p.id, true)).join("") || `<p class="mute">لا توجد أوراق ${tab === "sent" ? "تنتظر التصحيح الآن" : "هنا بعد"}.</p>`; }
        catch (e) { if ($("#mlist")) $("#mlist").innerHTML = `<p class="err">${esc(e.message)}</p>`; } };
      $("#mtabs").onclick = (e) => { const a = e.target.closest("a"); if (!a) return; e.preventDefault(); tab = a.dataset.v; draw(); };
      await draw(); return;
    }
    const P = await A.paperGet(+id), items = await paperItems(P.exam.items), s = P.student || {}; figWarm(items.map((o) => o.q || o.w));
    const can = ["sent", "marked"].includes(P.status), mk = Array.isArray(P.marks) ? P.marks : [];
    const pmk = (o, i) => `<div class="pmk" data-i="${i}"><span class="small">درجة س${ar(i + 1)}</span><div class="pq2">${[["0", "صفر"], [".5", "النصف"], ["1", "كاملة"]].map(([v, t]) => `<button type="button" data-s="${v}">${t}</button>`).join("")}</div>
      <input type="number" inputmode="decimal" min="0" max="${o.pts}" step="0.5" value="${mk[i] != null ? mk[i] : ""}" aria-label="درجة السؤال ${ar(i + 1)}"${can ? "" : " disabled"}><span class="small mute">من ${ar(o.pts)}</span></div>`;
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/marking">→ الأوراق</a></p><div class="exhead"><b>${esc(s.name || "طالب")}</b>${pstH(P.status)}</div>
      <p class="mute">${esc(P.title)}${s.school ? " · " + esc(s.school) : ""}${s.section ? " · الشعبة " + esc(s.section) : ""} · أُرسلت ${esc(pdt(P.sent_at))}${P.secs != null ? " · حلّها في " + ar(Math.max(1, Math.round(P.secs / 60))) + " دقيقة" : ""}</p>
      <div class="mgrid"><div class="mside"><h2>ورقة الطالب</h2><div id="pph"></div></div>
      <div class="mmain"><h2>الأسئلة والأجوبة النموذجية</h2>${items.map((o, i) => itemCard(o, i, itemA(o) + pmk(o, i))).join("")}
      <div class="card" id="mact"><p class="ptot" id="ptot"></p><label>ملاحظة للطالب (اختيارية)<textarea id="pnote2" rows="3" maxlength="1000"${can ? "" : " disabled"}>${esc(P.status === "marked" ? P.note || "" : "")}</textarea></label>
        <p class="small err" id="pmst" role="status"></p>
        ${can ? `<button class="btn gold block" id="pmark" type="button">${P.status === "marked" ? "احفظ التعديل" : "احفظ الدرجة وأرسلها للطالب"}</button>` : ""}
        ${P.status === "sent" ? `<p class="pctr"><button class="lnk" id="pback" type="button">الصورة غير واضحة: أعدها للطالب ليصوّرها ثانية</button></p>
          <div class="pbk" hidden><label>السبب (يراه الطالب)<textarea id="pbr" rows="2" maxlength="300" placeholder="مثل: الصفحة الثانية غير واضحة"></textarea></label><button class="btn" id="pbgo" type="button">أعدها للطالب</button></div>` : ""}
        ${P.status === "back" ? `<div class="why"><b>أُعيدت للطالب</b><p>${esc(P.note)}</p></div>` : ""}</div></div></div>`;
    paperPhotos($("#pph"), P.id, P.pages);
    const ins = [...view.querySelectorAll(".pmk input")], msg = (t) => ($("#pmst").textContent = t || "");
    const tot = () => { const v = ins.map((x) => (x.value === "" ? 0 : +x.value || 0)); $("#ptot").innerHTML = `المجموع: <b>${arD(v.reduce((a, b) => a + b, 0))} من ${ar(P.max)}</b>`; };
    view.querySelectorAll(".pmk").forEach((g) => { const i = +g.dataset.i, inp = $("input", g), on = () => g.querySelectorAll(".pq2 button").forEach((b) => b.classList.toggle("on", inp.value !== "" && +inp.value === items[i].pts * +b.dataset.s));
      g.querySelectorAll(".pq2 button").forEach((b) => (b.onclick = () => { if (!can) return; inp.value = String(items[i].pts * +b.dataset.s); on(); tot(); msg(""); }));
      inp.oninput = () => { on(); tot(); }; on(); });
    tot();
    const done = (html) => { $("#mact").innerHTML = `<div class="pmdone">${html}<div class="row">${P.next ? `<a class="btn" href="#/marking/${P.next}">الورقة التالية</a>` : ""}<a class="btn ghost" href="#/marking">كل الأوراق</a></div></div>`;
      view.querySelectorAll(".pmk input, .pmk button").forEach((x) => (x.disabled = true)); $("#mact").scrollIntoView({ block: "center" }); };
    if ($("#pmark")) $("#pmark").onclick = async (e) => {
      const marks = []; for (let i = 0; i < ins.length; i++) { const t = ins[i].value.trim(), v = +t, pts = items[i].pts;
        if (t === "" || isNaN(v)) { msg("ضع درجة لكل سؤال (ينقص س" + ar(i + 1) + ")"); ins[i].focus(); return; }
        if (v < 0 || v > pts) { msg("درجة س" + ar(i + 1) + " بين صفر و" + ar(pts)); ins[i].focus(); return; } marks.push(Math.round(v * 2) / 2); }
      const b = e.currentTarget; busy(b, true); msg("");
      try { const r = await A.paperMark(P.id, marks, $("#pnote2").value); done(`<h2>حُفظت الدرجة: ${arD(r.mark)} من ${ar(r.max)}</h2><p class="mute">تظهر للطالب في «أوراقي» مع ملاحظتك.</p>`); }
      catch (x) { busy(b, false); msg(x.message); } };
    if ($("#pback")) $("#pback").onclick = () => { $(".pbk").hidden = false; $("#pbr").focus(); };
    if ($("#pbgo")) $("#pbgo").onclick = async (e) => { const t = $("#pbr").value.trim(); if (!t) { msg("اكتب السبب للطالب، مثل: الصورة غير واضحة"); return; }
      const b = e.currentTarget; busy(b, true); try { await A.paperBack(P.id, t); done(`<h2>أُعيدت الورقة إلى الطالب</h2><p class="mute">يرى السبب ويصوّرها ثانية، فتعود إلى قائمة «تنتظر التصحيح».</p>`); } catch (x) { busy(b, false); msg(x.message); } };
  }

  /* ------------------------- حسابي ------------------------- */
  /* ===================== تحديث نسخة الصف ===================== */
  // نسخة الصف تُفتح من ملف على الحاسوب أو الفلاش. زر «تحديث» في أعلى كل شاشة يقارن نسختها (classroom-ver.js) بقائمة الملفات
  // على GitHub (classroom/files.json، تبنيها tools/build_classroom.py --repo)، فإن وُجد جديد فتح الرابط kanz-update:<مسار المجلد>
  // الذي يسجّله update.vbs على الحاسوب، فيشغّل update.ps1 فينزّل الملفات المتغيرة فقط ويبقي roster.js. بلا إنترنت تبقى النسخة كما هي.
  const UPD_URL = "https://raw.githubusercontent.com/hasanaldahar-ux/sharh/main/physics/classroom/files.json";
  const hexPath = (s) => [...s].map((c) => c.charCodeAt(0).toString(16).padStart(4, "0")).join("");
  function localDir() { // file:///G:/الملزمة/كنز%20الفيزياء/ملفات/منصة/index.html ← G:\الملزمة\كنز الفيزياء\ملفات\منصة
    if (location.protocol !== "file:") return "";
    const p = decodeURIComponent(location.pathname).replace(/^\/(?=[A-Za-z]:)/, "").replace(/\/[^/]*$/, "");
    return /^[A-Za-z]:\//.test(p) ? p.replace(/\//g, "\\") : "";
  }
  // التحديث الصامت لنسخة الصف: حين تُفتح والإنترنت متصل وعلى الموقع نسخة أحدث، أول لمسة على الشاشة تشغّل التحديث بلا رسالة
  // (kanz-update:q…؛ المتصفح لا يفتح تطبيقاً إلا بعد لمسة)، ثم تراقب الصفحة classroom-ver.js وتعيد تحميل نفسها حين يكتمل.
  // التحديث نفسه يجري أيضاً وحده عند تشغيل الحاسوب (update.vbs يسجّله)، فتلتقطه هذه المراقبة كذلك.
  async function autoUpdate() {
    if (A.mode !== "classroom" || location.protocol !== "file:" || navigator.onLine === false) return;
    let r = null; try { const res = await fetch(UPD_URL + "?t=" + Date.now(), { cache: "no-store" }); if (res.ok) r = await res.json(); } catch (e) {}
    if (!r || !r.v || r.v === window.KANZ_CLASS_V) return;
    const dir = localDir(), k = "kanz-auto-" + r.v;
    if (dir && !sessionStorage.getItem(k)) {
      const go1 = () => { document.removeEventListener("pointerdown", go1, true); sessionStorage.setItem(k, "1"); location.href = "kanz-update:q" + hexPath(dir); };
      document.addEventListener("pointerdown", go1, true);
    }
    let n = 0; const poll = () => { if (++n > 60) return; const sc = document.createElement("script"); sc.src = "classroom-ver.js?t=" + Date.now();
      sc.onload = sc.onerror = () => { sc.remove(); if (window.KANZ_CLASS_V === r.v) location.reload(); else setTimeout(poll, 5000); }; document.head.appendChild(sc); };
    setTimeout(poll, 5000);
  }
  autoUpdate();
  async function pageUpdate() { const my$ = RSEQ;
    const mine = window.KANZ_CLASS_V || "", dir = localDir();
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/home">→ الرئيسية</a></p><h1>تحديث نسخة الصف</h1><div class="card" id="updc"><p class="mute" style="margin:0">أتحقق من وجود نسخة أحدث…</p></div>`;
    let r = null; try { const res = await fetch(UPD_URL + "?t=" + Date.now(), { cache: "no-store" }); if (res.ok) r = await res.json(); } catch (e) {}
    const box = $("#updc"); if (!box) return;
    if (!r || !r.v) { box.innerHTML = `<p style="margin-top:0"><b>لا يوجد اتصال بالإنترنت الآن.</b></p><p class="mute" style="margin-bottom:0">النسخة الحالية تعمل كما هي. جرّب التحديث حين تتصل الشاشة بالإنترنت.</p>`; return; }
    const isNew = r.v !== mine, link = dir ? "kanz-update:" + hexPath(dir) : "";
    box.innerHTML = (isNew ? `<p style="margin-top:0"><b>يوجد تحديث جديد لكنز الفيزياء.</b></p>` : `<p style="margin-top:0"><b>لديك آخر نسخة ✓</b></p>`)
      + (link ? `<a class="btn ${isNew ? "gold" : "ghost"} block" id="updgo" href="${link}">${isNew ? "حدّث الآن" : "تحقق من الملفات وأصلحها"}</a>
        <p class="small mute" id="updn">يُنزّل الملفات المتغيرة فقط، ولا يمسّ أسماء الطلاب. إن ظهرت رسالة من المتصفح تسأل عن فتح التطبيق فاختر «فتح». تظهر رسالة حين ينتهي التحديث، ثم أغلق المنصة وافتحها من جديد.</p>
        <div class="tnote">إن لم يحدث شيء بعد الضغط: افتح مجلد المنصة (${esc(dir)}) وانقر مرتين على الملف <b>update</b> مرة واحدة على هذا الحاسوب، فيعمل هذا الزر بعدها دائماً.</div>`
        : `<p class="mute">افتح مجلد «منصة» في نسخة الصف على الحاسوب، وانقر مرتين على الملف <b>update</b>.</p>`);
  }

  /* ===================== أين وصلت ===================== */
  // كل طالب يحدد الدرس الذي وصل إليه في الصف (الفصل ثم الدرس بترتيب الملزمة)، فتظهر له أيقونات الدرس: الشرح، المسائل
  // (صفحات ملزمة الواجبات للدرس: القوانين، أمثلة الكتاب المحلولة، حل مسائل الكتاب؛ من content/hwmap.json)، اختبر نفسك،
  // ووزاريات الدرس (الكلاميات الوزارية من بنك الملزمة، والمسائل الوزارية المحلولة من صفحات الدرس). الموضع في تقدم الطالب p.at
  // (يُحفظ على الخادم مع التقدم، فيراه الأستاذ في لوحة الشعبة). طالب الأمراء بلا موضع يأخذ موضع شعبته («أين وصلنا»).
  // فحوصه: tools/tests/reach.test.js
  const tOrd = (t) => parseInt(t, 10) || 0; // رقم الدرس في فصله: 5-2 ← 5
  const atCmp = (a, b) => a.ch - b.ch || tOrd(a.t) - tOrd(b.t);
  let HWM = null; const hwmap = () => HWM || (HWM = A.hwmap ? A.hwmap().catch(() => ({})) : Promise.resolve({}));
  async function myAt(cm) {
    const p = prog(); if (p.at && p.at.ch) return { ch: +p.at.ch, t: String(p.at.t), own: true };
    if (cm === undefined) cm = await myClass(); const r = cm && cm.reach; return r && r.t ? { ch: r.ch, t: r.t, sec: true } : null;
  }
  const topicOf = async (ch, t) => (await bankOf(ch)).topics.find((x) => x.num === t) || null;
  function setAt(ch, t) { const p = prog(); p.at = { ch, t }; saveP(p); }
  async function nextTopic(at) {
    const b = await bankOf(at.ch), i = b.topics.findIndex((x) => x.num === at.t); if (i >= 0 && i + 1 < b.topics.length) return { ch: at.ch, tp: b.topics[i + 1] };
    if (at.ch < 9) { const n = await bankOf(at.ch + 1).catch(() => null); if (n && n.topics.length) return { ch: at.ch + 1, tp: n.topics[0] }; } return null;
  }
  async function pageReach(sub, arg) { const my$ = RSEQ;
    if (sub === "pr") return pageReachPr(); if (sub === "wz") return pageReachWz(arg); if (sub === "en") return pageReachEn(arg);
    const [idx, open] = await Promise.all([index(), A.chapters()]);
    const at = sub === "set" ? null : await myAt();
    const tp = at && (await topicOf(at.ch, at.t));
    if (!at || !tp) { // الاختيار: الفصل ثم الدرس
      const ch = sub === "set" ? +arg || 0 : 0, c = idx.find((x) => x.ch === ch);
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="${ch ? "#/reach/set" : "#/home"}">→ ${ch ? "الفصول" : "الرئيسية"}</a></p><h1>أين وصلت؟</h1>
        <p class="mute">${ch ? "اختر الدرس الذي وصلتم إليه في الصف (أو الذي تدرسه الآن)." : "اختر الفصل الذي تدرسه الآن، ثم الدرس."}</p>
        ${ch && c ? `<h2>${chN(ch)}: ${esc(c.title)}</h2><div class="rtps">${(await bankOf(ch)).topics.map((t, i) => `<button type="button" data-t="${esc(t.num)}"><span class="qn">${ar(i + 1)}</span><span>${esc(t.title)}</span></button>`).join("")}</div>`
          : `<div class="rchs">${idx.map((c) => { const lock = !open.includes(c.ch); return `<a class="ch${lock ? " lock" : ""}" data-ch="${c.ch}" href="${lock ? "#/activate" : "#/reach/set/" + c.ch}"><span class="n">${chN(c.ch)}</span><b>${esc(c.title)}</b></a>`; }).join("")}</div>`}`;
      view.querySelectorAll(".rtps button").forEach((b) => (b.onclick = () => { setAt(ch, b.dataset.t); go("#/reach"); }));
      return;
    }
    const c = idx.find((x) => x.ch === at.ch), p = prog(), lv = topicLv(p, await bankOf(at.ch), at.t), cm = await myClass(), rc = cm && cm.reach, nx = lv.lv >= 3 ? await nextTopic(at) : null;
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/home">→ الرئيسية</a></p><h1>أين وصلت</h1>
      <div class="card rnow"><small>${chN(at.ch)}: ${esc(c ? c.title : "")}</small><b>${esc(tp.title)}</b><p style="margin:6px 0 0">الإتقان: <b>${LVN[lv.lv]}</b> ${lvDots(lv.lv)}</p>
        ${at.sec ? `<p class="small mute">حسب شعبتك («أين وصلنا» في الصف). إن كنت متأخراً عنها أو متقدماً فحدد درسك.</p>` : rc && rc.t && atCmp(at, rc) ? `<p class="small mute">شعبتك وصلت إلى: ${esc(reachTxt(rc))}</p>` : ""}
        <a class="btn ghost" id="rchg" href="#/reach/set/${at.ch}">غيّر درسي</a></div>
      ${nx ? `<div class="card rnext"><p style="margin-top:0">أتقنت هذا الدرس 👏 هل انتقلتم إلى الدرس التالي: <b>${esc(nx.tp.title)}</b>؟</p><button class="btn gold" id="rnext" type="button">نعم، انتقلت إليه</button></div>` : ""}
      <div class="ricons">
        <a id="rk-book" data-book="${c ? c.part : 1}" href="${bookUrl(at.ch, c ? c.part : 1)}">${IC.book}<b>الشرح</b><small>الملزمة التفاعلية</small></a>
        <a id="rk-pr" href="#/reach/pr">${IC.calc}<b>المسائل</b><small>أمثلة الكتاب ومسائله</small></a>
        <a id="rk-test" href="#/practice/${at.ch}/${encodeURIComponent(at.t)}">${IC.qmark}<b>اختبر نفسك</b><small>أسئلة هذا الدرس فقط</small></a>
        <a id="rk-wz" href="#/reach/wz">${IC.star}<b>وزاريات الدرس</b><small>كلاميات ومسائل</small></a>
        <a id="rk-en" class="wide" href="#/reach/en">${IC.target}<b>إثرائي</b><small>أسئلة ومسائل أصعب من المعتاد في هذا الدرس</small></a></div>
      <p class="center small"><a href="#/topic/${at.ch}/${encodeURIComponent(at.t)}">كل ما في هذا الدرس (المحاكاة وغيرها)</a></p>`;
    if ($("#rnext")) $("#rnext").onclick = () => { setAt(nx.ch, nx.tp.num); route(true); };
    if (c) bookFresh(c.part);
  }
  async function pageReachPr() { const my$ = RSEQ;
    const at = await myAt(); if (!at) return go("#/reach");
    const [M, tp, pb] = await Promise.all([hwmap(), topicOf(at.ch, at.t), probsOf(at.ch)]);
    const ns = (((M[at.ch] || {}).topics || {})[at.t]) || [], pages = ((M[at.ch] || {}).pages || []).filter((x) => ns.includes(x[1])), np = pb.items.filter((x) => x.t === at.t).length;
    const G = [["law", "القوانين وطريقة الحل"], ["ex", "أمثلة الكتاب (المسائل المحلولة)"], ["hw", "مسائل الكتاب (حل الواجبات)"]];
    const link = (x) => { const u = hwPage(at.ch, x[0]); return u ? `<a class="act" href="${u}" target="_blank" rel="noopener">${IC.pen}<span><b>${esc(x[3])}</b><span>صفحة ${ar(x[0])} من شرح ملزمة الواجبات، مع الشرح الصوتي</span></span></a>` : ""; };
    const bk = pages.length ? hwBook(at.ch, pages[0][0]) : null;
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/reach">→ ${esc(tp ? tp.title : "أين وصلت")}</a></p><h1>المسائل</h1>
      ${bk ? `<a class="act hwb" href="${bk}">${IC.book}<span><b>افتح الدرس في ملزمة الواجبات</b><span>صفحة ${ar(pages[0][0])} من الفصل، واكتب عليها بالقلم</span></span></a>` : ""}
      ${pages.length && hwPage(at.ch, 1) ? `<div class="rpages">${G.map(([k, h]) => { const l = pages.filter((x) => x[2] === k); return l.length ? `<h2>${h}</h2>${l.map(link).join("")}` : ""; }).join("")}</div>`
        : `<div class="card"><p class="mute" style="margin:0">${pages.length ? "صفحات شرح المسائل تُفتح من النسخة الإلكترونية." : "هذا الدرس نظري، لا مسائل له في ملزمة الواجبات."}</p></div>`}
      ${np ? `<h2>تدرّب بنفسك</h2><a class="btn block" href="#/prob/${at.ch}/${encodeURIComponent(at.t)}">${np === 1 ? "مسألة واحدة" : np === 2 ? "مسألتان" : ar(np) + " مسائل"} بمعطيات تتغير وتصحيح فوري</a>` : ""}`;
  }
  async function pageReachWz(mode) { const my$ = RSEQ;
    const at = await myAt(); if (!at) return go("#/reach");
    const [bk, wz, M, tp] = await Promise.all([bankOf(at.ch), wzOf(at.ch), hwmap(), topicOf(at.ch, at.t)]);
    const ns = (((M[at.ch] || {}).topics || {})[at.t]) || [], pgs = new Set(((M[at.ch] || {}).pages || []).filter((x) => ns.includes(x[1])).map((x) => x[0]));
    const th = bk.qs.filter((q) => q.src && q.t === at.t), pr = wz.items.filter((w) => pgs.has(w.pg)), name = tp ? tp.title : "";
    if (mode === "th" && th.length) return live$(typeof my$ === "undefined" ? undefined : my$) && runCards(th.map((q) => ({ q, ch: at.ch })), "الكلاميات الوزارية · " + name, "#/reach/wz", { backT: "وزاريات الدرس" });
    if (mode === "pr" && pr.length) return live$(typeof my$ === "undefined" ? undefined : my$) && runCards(pr.map((w) => ({ w, ch: at.ch })), "المسائل الوزارية · " + name, "#/reach/wz", { backT: "وزاريات الدرس" });
    const btn = (id, m, n, b, s) => (n ? `<a class="act exa" id="${id}" href="#/reach/wz/${m}">${IC.star}<span><b>${b} · ${ar(n)}</b><span>${s}</span></span></a>` : `<div class="act off" id="${id}">${IC.star}<span><b>${b}</b><span>لا شيء منها في هذا الدرس</span></span></div>`);
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/reach">→ ${esc(name || "أين وصلت")}</a></p><h1>وزاريات الدرس</h1><p class="mute">${esc(name)}</p>
      ${btn("rwth", "th", th.length, "الكلاميات الوزارية", "أسئلة الشرح التي جاءت في الامتحانات الوزارية، مع دوراتها")}
      ${btn("rwpr", "pr", pr.length, "المسائل الوزارية", "مسائل وزارية محلولة خطوة بخطوة")}`;
  }

  // إثرائي: أسئلة ومسائل للدرس أصعب من النمط المعتاد وبأفكار غير الوزارية (content/enrich/chN.json، تبنيها tools/build_enrich.js
  // من tools/enrich/chN.txt). يقيّم الطالب نفسه كالبطاقات، ويُحفظ تقييمه في p.en فقط: لا يدخل دفتر الأخطاء ولا إتقان الدرس.
  const ENP = {}; const enOf = (ch) => ENP[ch] || (ENP[ch] = (A.enrich ? A.enrich(ch) : Promise.resolve({ items: [] })).catch(() => { delete ENP[ch]; return { items: [] }; }));
  function rateEn(q, s) { const p = prog(); p.en = p.en || {}; p.en[q.id] = s; p.days[day()] = (p.days[day()] || 0) + 1; saveP(p); }
  async function pageReachEn(mode) { const my$ = RSEQ;
    const at = await myAt(); if (!at) return go("#/reach");
    const [E, tp] = await Promise.all([enOf(at.ch), topicOf(at.ch, at.t)]), name = tp ? tp.title : "", en = prog().en || {};
    const card = (x) => ({ q: { id: x.id, tag: x.k === "pr" ? "مسألة إثرائية" : "إثرائي", q: x.q, a: x.a, html: true }, ch: at.ch });
    const th = E.items.filter((x) => x.t === at.t && x.k === "th"), pr = E.items.filter((x) => x.t === at.t && x.k === "pr");
    const go2 = (l, h) => live$(typeof my$ === "undefined" ? undefined : my$) && runCards(l.map(card), h + " · " + name, "#/reach/en", { backT: "إثرائي", rate: rateEn });
    if (mode === "th" && th.length) return go2(th, "أسئلة إثرائية"); if (mode === "pr" && pr.length) return go2(pr, "مسائل إثرائية");
    const done = (l) => l.filter((x) => en[x.id] != null).length;
    const btn = (id, m, l, b, s) => (l.length ? `<a class="act exa" id="${id}" href="#/reach/en/${m}">${IC.target}<span><b>${b} · ${ar(l.length)}</b><span>${s}${done(l) ? " · أجبت عن " + ar(done(l)) : ""}</span></span></a>` : `<div class="act off" id="${id}">${IC.target}<span><b>${b}</b><span>لا شيء منها في هذا الدرس بعد</span></span></div>`);
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/reach">→ ${esc(name || "أين وصلت")}</a></p><h1>إثرائي</h1><p class="mute">${esc(name)}</p>
      <div class="tnote">أسئلة ومسائل أصعب من المعتاد، بأفكار غير التي في الأسئلة الوزارية: حالات خاصة، ومقارنات، وربط هذا الدرس بغيره. فكّر فيها قبل أن تنظر إلى الجواب.</div>
      ${th.length || pr.length ? btn("reth", "th", th, "أسئلة إثرائية", "تفكير وتفسير في تفاصيل الدرس") + btn("repr", "pr", pr, "مسائل إثرائية", "مسائل بأفكار جديدة، مع الحل خطوة بخطوة")
        : `<div class="card" id="reth"><p class="mute" style="margin:0">أسئلة هذا الفصل الإثرائية قيد الإعداد، وتصل قريباً.</p></div>`}`;
  }

  /* ===================== صفّي: خانة طلاب الأمراء ===================== */
  // الشعبة تأتي تلقائياً من دخول الطالب من نظام الأمراء (المدرسة والشعبة)، فلا يجمع الأستاذ طلابه يدوياً، ويستطيع نقل طالب عند الحاجة.
  // الأستاذ يرسل إلى شعبة أو أكثر: واجباً يومياً (شرح ومسائل بلا وقت)، أو أسئلة يومية (اختيار من متعدد)، أو امتحاناً يومياً بوقت؛
  // ويحدد «أين وصلنا» لكل شعبة، ويتابع في لوحة كل شعبة من سلّم ومن فاته. الأسئلة مراجع إلى أسئلة المنصة (كما في ورقة الامتحان):
  // يحلّها الطالب في شاشة الامتحان نفسها، فالمسائل تُصحَّح آلياً والشرح يقيّمه الطالب بالجواب النموذجي، والأستاذ يرى جوابه.
  // الخادم: class_* و task_* و sec_* في server/api.php. فحوصه: tools/tests/class.test.js
  const TSK = {
    prep: { name: "تحضير", ic: "book", th: 3, pr: 0, mc: 0, min: 0, sub: "يقرأ الطالب شرح الموضوع القادم ثم يجيب أسئلة قصيرة عليه" },
    hw: { name: "واجب يومي", ic: "pen", th: 4, pr: 2, mc: 0, min: 0, sub: "شرح ومسائل بلا وقت" },
    quiz: { name: "أسئلة يومية", ic: "qmark", th: 0, pr: 0, mc: 10, min: 0, sub: "اختيار من متعدد يُصحَّح فوراً، من الفصل كله" },
    exam: { name: "امتحان يومي", ic: "exam", th: 3, pr: 2, mc: 0, min: 20, sub: "شرح ومسائل بوقت محدد" },
    monthly: { name: "امتحان شهري", ic: "exam", th: 5, pr: 2, mc: 0, min: 60, sub: "فصل كامل أو مواضيع منه، ساعة" },
    mid: { name: "امتحان نصف السنة", ic: "star", th: 7, pr: 3, mc: 0, min: 120, sub: "الفصول التي تختارها، ساعتان" },
    wz: { name: "وزاري تجريبي", ic: "star", th: 6, pr: 3, mc: 0, min: 180, sub: "أسئلة الوزاري ومسائله المحلولة من الفصول التي تختارها، ثلاث ساعات" } };
  const EXK = ["exam", "monthly", "mid", "wz"]; // أنواع الامتحان (بوقت)
  const MC_PTS = 5;
  const isSchool = () => (A.user() || {}).kind === "school";
  const canClass = () => A.mode !== "classroom" && !!A.classMe && (isSchool() || (A.user() || {}).kind === "teacher");
  const myClass = () => (isSchool() && A.classMe && A.mode !== "classroom" ? A.classMe().catch(() => null) : Promise.resolve(null));
  const reachTxt = (r) => chN(r.ch) + (r.title ? ": " + r.title : "");
  const reachHref = (r) => (r.t ? "#/practice/" + r.ch + "/" + encodeURIComponent(r.t) : "#/ch/" + r.ch);
  const tm = (s) => String(s || "").match(/(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d)/);
  const fmtT = (s) => { const m = tm(s); if (!m) return "—"; const h = +m[4]; return ar(+m[3]) + "/" + ar(+m[2]) + " الساعة " + ar(h % 12 || 12) + ":" + ar(m[5]) + (h < 12 ? " ص" : " م"); };
  const fmtD = (s) => { const m = tm(s); return m ? ar(+m[3]) + "/" + ar(+m[2]) : "—"; };
  const pctOf = (x) => Math.round((100 * x.score) / x.total);
  async function pageClass(sub, arg) { const my$ = RSEQ;
    const u = A.user(); if (!canClass()) return go("#/home");
    if (u.kind === "teacher") return sub === "new" ? pageTaskNew() : sub === "reach" ? pageSecReach() : sub === "s" ? pageSecView(arg) : sub === "t" ? pageTaskT(+arg) : pageClassT();
    return sub === "t" ? pageTaskS(+arg) : pageClassS();
  }
  async function pageClassT() { const my$ = RSEQ;
    const [secs, tasks] = await Promise.all([A.classSecs(), A.taskList()]);
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/home">→ الرئيسية</a></p><h1>صفوفي · طلاب الأمراء</h1>
      <p class="small mute">تتكوّن الشعب تلقائياً من دخول الطلاب من نظام الأمراء (المدرسة والشعبة)، فلا حاجة إلى جمعهم يدوياً. وإن ظهر طالب في غير شعبته فانقله من لوحة الشعبة.</p>
      <div class="row"><a class="btn gold" href="#/class/new">واجب جديد</a><a class="btn ghost" href="#/class/reach">أين وصلنا</a></div>
      <h2>الشعب</h2>${secs.length ? `<div class="secs">${secs.map((x) => `<a class="sec" href="#/class/s/${encodeURIComponent(x.sec)}"><b>${esc(x.label)}</b><span>${ar(x.n)} طالب · نشط هذا الأسبوع ${ar(x.active)}</span>
        <small>${x.reach ? "وصلنا: " + esc(reachTxt(x.reach)) : "لم تحدد أين وصلتم"}${x.open ? " · واجبات مفتوحة " + ar(x.open) : ""}</small></a>`).join("")}</div>`
        : `<div class="card"><p class="mute" style="margin:0">لم يدخل أحد من طلاب الأمراء بعد. حين يفتح الطالب المنصة من زر «كنز الفيزياء» في حسابه بنظام الأمراء تظهر شعبته هنا.</p></div>`}
      <h2>الواجبات المرسلة</h2>${tasks.length ? tasks.map((t) => `<a class="act" href="#/class/t/${t.id}">${IC[TSK[t.kind].ic]}<span><b>${esc(t.title)}</b><span>${TSK[t.kind].name} · ${esc(t.labels.join("، "))} · سلّم ${ar(t.done)} من ${ar(t.assigned)}${t.pct != null ? " · المعدل " + ar(t.pct) + "٪" : ""}</span></span></a>`).join("")
        : `<p class="mute">لا واجبات بعد. اضغط «واجب جديد».</p>`}`;
  }
  // «أين وصلنا»: لعدة شعب مرة واحدة (حين تصل الشعب إلى المستوى نفسه)
  async function pageSecReach() { const my$ = RSEQ;
    const [secs, idx] = await Promise.all([A.classSecs(), index()]);
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/class">→ صفوفي</a></p><h1>أين وصلنا</h1>
      <p class="small mute">اختر الشعب التي وصلت إلى المستوى نفسه. يظهر للطالب في رئيسيته «وصلنا في الصف» ويتدرّب عليه، ويبدأ منه اختبار تحديد المستوى ومهمة اليوم.</p>
      <div class="card"><h3 style="margin-top:0">١. الشعب</h3>${secPick(secs, "rsecs", (x) => (x.reach ? "(الآن: " + esc(reachTxt(x.reach)) + ")" : ""))}
        <h3>٢. الفصل الذي تدرسونه الآن</h3><select id="rch"><option value="">اختر الفصل</option>${idx.map((c) => `<option value="${c.ch}">${chN(c.ch)}: ${esc(c.title)}</option>`).join("")}</select>
        <h3>٣. الموضوع الذي وصلتم إليه</h3><select id="rt"><option value="">بداية الفصل</option></select>
        <h3>٤. الفصول التي درستموها</h3><div id="rdone">${idx.map((c) => `<label class="chk"><input type="checkbox" value="${c.ch}"> ${chN(c.ch)}</label>`).join("")}</div>
        <button class="btn block" id="rsave">احفظ</button></div>`;
    const pickR = bindPick("rsecs");
    $("#rch").onchange = async () => { const ch = +$("#rch").value; $("#rt").innerHTML = '<option value="">بداية الفصل</option>'; if (!ch) return;
      view.querySelectorAll("#rdone input").forEach((x) => (x.checked = +x.value <= ch));
      const b = await bankOf(ch); $("#rt").innerHTML += b.topics.map((t) => `<option value="${esc(t.num)}">${esc(t.title)}</option>`).join(""); };
    $("#rsave").onclick = async (e) => {
      const s = pickR(), ch = +$("#rch").value;
      if (!s.length) return toast("اختر شعبة واحدة على الأقل"); if (!ch) return toast("اختر الفصل");
      const o = $("#rt").selectedOptions[0], t = $("#rt").value;
      busy(e.target, true);
      try { await A.reachPut({ secs: s, ch, t, title: t ? o.textContent : "", chs: [...view.querySelectorAll("#rdone input:checked")].map((x) => +x.value) }); toast("حُفظ ✓"); go("#/class"); }
      catch (x) { busy(e.target, false); toast(x.message); }
    };
  }
  // اختيار الشعب: البنون مجموعة والبنات مجموعة، ولكل مجموعة «كل الشعب». extra(x) نص صغير بعد اسم الشعبة
  const GRPN = { "بنين": "البنون", "بنات": "البنات" };
  function secPick(secs, id, extra) {
    const g = {}; secs.forEach((x) => (g[x.sec.split("|")[0]] = g[x.sec.split("|")[0]] || []).push(x));
    const rk = (k) => (k === "بنين" ? 0 : k === "بنات" ? 1 : 2);
    return `<div id="${id}" class="spick">${Object.keys(g).sort((a, b) => rk(a) - rk(b)).map((k) => `<div class="sgrp"><label class="chk sall"><input type="checkbox" data-g="${esc(k)}"><b>${esc(GRPN[k] || k)}: كل الشعب</b></label>
      <div class="sopts">${g[k].map((x) => `<label class="chk"><input type="checkbox" value="${esc(x.sec)}"><span>شعبة ${esc(x.sec.split("|")[1])}${extra ? ` <small class="mute">${extra(x)}</small>` : ""}</span></label>`).join("")}</div></div>`).join("") || '<p class="mute">لم يدخل أحد من طلاب الأمراء بعد.</p>'}</div>`;
  }
  function bindPick(id, onPick) {
    const box = $("#" + id), one = () => [...box.querySelectorAll("input[value]:checked")].map((x) => x.value);
    box.querySelectorAll(".sgrp").forEach((g) => { const all = g.querySelector("[data-g]"), ins = [...g.querySelectorAll("input[value]")];
      all.onchange = () => { ins.forEach((x) => (x.checked = all.checked)); if (onPick) onPick(ins); };
      ins.forEach((x) => x.addEventListener("change", () => { all.checked = ins.every((y) => y.checked); if (onPick) onPick([x]); })); });
    return one;
  }
  // واجب جديد: النوع (تحضير، واجب، أسئلة يومية، امتحان بأنواعه)، الشعب، الفصول والمواضيع، العدد، الموعد؛
  // ثم يرى الأستاذ الأسئلة قبل أن يرسلها (ويطلب أسئلة أخرى إن شاء)
  async function pageTaskNew() { const my$ = RSEQ;
    const [secs, idx] = await Promise.all([A.classSecs(), index()]);
    const tmw = new Date(Date.now() + 864e5), p2 = (n) => String(n).padStart(2, "0");
    const dueDef = tmw.getFullYear() + "-" + p2(tmw.getMonth() + 1) + "-" + p2(tmw.getDate()) + "T08:00";
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/class">→ صفوفي</a></p><h1>واجب جديد</h1>
      <div class="card"><h3 style="margin-top:0">ماذا ترسل؟</h3><div class="seg" id="tkind">${[["prep", "تحضير"], ["hw", "واجب"], ["quiz", "أسئلة يومية"], ["exam", "امتحان"]].map(([k, t], i) => `<a href="#" data-v="${k}"${i === 1 ? ' class="on"' : ""}>${t}</a>`).join("")}</div>
        <div class="seg" id="tex" hidden>${EXK.map((k, i) => `<a href="#" data-v="${k}"${i ? "" : ' class="on"'}>${{ exam: "يومي", monthly: "شهري", mid: "نصف السنة", wz: "وزاري تجريبي" }[k]}</a>`).join("")}</div><p class="small mute" id="tksub"></p>
        <h3>١. إلى أي شعبة؟</h3>${secPick(secs, "tsecs", (x) => `(${ar(x.n)} طالب${x.reach ? " · وصلنا: " + esc(reachTxt(x.reach)) : ""})`)}
        <h3>٢. الفصل <small class="mute" id="tchh"></small></h3><div id="tchs" class="tchs">${idx.map((c) => `<label class="chk"><input type="checkbox" name="tc" value="${c.ch}"><span>${chN(c.ch)}: ${esc(c.title)}</span></label>`).join("")}</div>
        <div id="ttw" hidden><h3>٣. <span id="ttl">المواضيع</span> <small class="mute" id="tth"></small></h3><div id="ttp"></div></div>
        <h3>عدد الأسئلة</h3><div class="row tnums"><label data-k="th">أسئلة الشرح<input id="nth" type="number" min="0" max="20" class="ltr"></label><label data-k="pr"><span id="nprl">المسائل</span><input id="npr" type="number" min="0" max="10" class="ltr"></label>
          <label data-k="mc">أسئلة الاختيار<input id="nmc" type="number" min="0" max="30" class="ltr"></label><label data-k="min">الوقت بالدقائق<input id="tmin" type="number" min="5" max="240" class="ltr"></label></div>
        <div class="row"><label>آخر موعد للتسليم<input id="tdue" type="datetime-local" class="ltr" value="${dueDef}"></label><label>العنوان (اختياري)<input id="ttitle" placeholder="مثلاً: واجب يوم الأحد"></label></div>
        <label>ملاحظة للطلاب (اختيارية)<textarea id="tnote" rows="2" placeholder="مثلاً: اقرأ الموضوع من الملزمة قبل الحصة"></textarea></label>
        <button class="btn block" id="tpick">اختر الأسئلة</button></div><div id="tprev"></div>`;
    let kind = "hw", items = null, topic = null;
    const chs = () => [...view.querySelectorAll("[name=tc]:checked")].map((x) => +x.value);
    const many = () => ["mid", "wz"].includes(kind); // نصف السنة والوزاري التجريبي من عدة فصول
    const showTopics = () => { const c = chs(); $("#ttw").hidden = c.length !== 1 || ["quiz", "mid", "wz"].includes(kind);
      $("#ttl").textContent = kind === "prep" ? "موضوع التحضير" : "المواضيع"; $("#tth").textContent = kind === "prep" ? "(الموضوع الذي سيقرؤه الطالب)" : "(بلا اختيار: الفصل كله)";
      $("#tchh").textContent = many() ? "(فصل أو أكثر)" : "(فصل واحد)"; };
    const setKind = (k) => { kind = k; const X = TSK[k]; $("#tksub").textContent = X.sub + ".";
      $("#tex").hidden = !EXK.includes(k); $("#nprl").textContent = k === "wz" ? "المسائل الوزارية" : "المسائل";
      $("#nth").value = X.th; $("#npr").value = X.pr; $("#nmc").value = X.mc; $("#tmin").value = X.min || 20;
      view.querySelectorAll(".tnums label").forEach((l) => (l.hidden = k === "quiz" ? l.dataset.k !== "mc" : l.dataset.k === "mc" || (l.dataset.k === "min" && !EXK.includes(k))));
      if (!many() && chs().length > 1) view.querySelectorAll("[name=tc]:checked").forEach((x, i) => { if (i) x.checked = false; });
      showTopics(); $("#tprev").innerHTML = ""; items = null; };
    view.querySelectorAll("#tkind a").forEach((a) => (a.onclick = (e) => { e.preventDefault(); view.querySelectorAll("#tkind a").forEach((x) => x.classList.toggle("on", x === a));
      setKind(a.dataset.v === "exam" ? view.querySelector("#tex a.on").dataset.v : a.dataset.v); }));
    view.querySelectorAll("#tex a").forEach((a) => (a.onclick = (e) => { e.preventDefault(); view.querySelectorAll("#tex a").forEach((x) => x.classList.toggle("on", x === a)); setKind(a.dataset.v); }));
    setKind("hw");
    const loadTopics = async (pre) => { showTopics(); const c = chs(); if (c.length !== 1) return;
      const b = await bankOf(c[0]); $("#ttp").innerHTML = b.topics.filter((t) => t.n).map((t) => `<label class="chk"><input type="checkbox" name="tt" value="${esc(t.num)}" data-title="${esc(t.title)}"${t.num === pre ? " checked" : ""}><span>${esc(t.title)}</span></label>`).join(""); };
    view.querySelectorAll("[name=tc]").forEach((x) => (x.onchange = () => { if (x.checked && !many()) view.querySelectorAll("[name=tc]").forEach((y) => { if (y !== x) y.checked = false; }); loadTopics(); }));
    // اختيار شعبة حدد لها الأستاذ «أين وصلنا»: يُقترح فصلها وموضوعها
    const pickSecs = bindPick("tsecs", (ins) => { const x = ins.find((y) => y.checked), r = x && (secs.find((s) => s.sec === x.value) || {}).reach;
      if (r && !chs().length) { const c = view.querySelector(`[name=tc][value="${r.ch}"]`); if (c) { c.checked = true; loadTopics(r.t); } } });
    $("#tpick").onclick = async (e) => {
      const cs = chs(); if (!cs.length) return toast("اختر الفصل");
      const n = (id) => Math.max(0, Math.min(40, +$(id).value || 0)), tpEl = [...view.querySelectorAll("[name=tt]:checked")], tps = cs.length === 1 && !$("#ttw").hidden ? tpEl.map((x) => x.value) : [], inT = (t) => !tps.length || tps.includes(t);
      if (kind === "prep" && !tps.length) return toast("اختر موضوع التحضير");
      topic = kind === "prep" ? { ch: cs[0], t: tps[0], title: tpEl[0].dataset.title } : null;
      const want = kind === "quiz" ? { th: 0, pr: 0, mc: n("#nmc") } : { th: n("#nth"), pr: n("#npr"), mc: 0 };
      busy(e.target, true);
      try {
        const th = {}, pr = {}, mc = {};
        for (const ch of cs) {
          const bk = await bankOf(ch);
          th[ch] = shuffle(kind === "wz" ? bk.qs.filter((q) => q.src && q.a) : qPool(bk).filter((q) => inT(q.t) && q.a)).map((q) => paperRef({ k: "th", ch, q }));
          if (kind === "wz") pr[ch] = want.pr ? shuffle((await wzOf(ch)).items).map((w) => paperRef({ k: "wz", ch, w })) : [];
          else { const pb = (await probsOf(ch)).items; pr[ch] = (want.pr ? shuffle(pb.filter((it) => inT(it.t))).concat(shuffle(pb.filter((it) => !inT(it.t)))) : []).map((it) => { const { r, v, env } = penvI(it); return paperRef({ k: "pr", ch, it, env, r, v }); }); }
          mc[ch] = want.mc ? shuffle(((await A.content(ch)).mcq || []).map((q, k) => ({ k: "mc", ch, id: String(k), pts: MC_PTS, txt: String(q.q).slice(0, 600) }))) : [];
        }
        const take = (pool, k) => { const out = []; let i = 0, guard = 0; while (out.length < k && guard++ < 500) { const l = pool[cs[i++ % cs.length]]; if (l.length) out.push(l.shift()); else if (cs.every((c) => !pool[c].length)) break; } return out; };
        const out = take(th, want.th).concat(take(pr, want.pr), take(mc, want.mc));
        busy(e.target, false);
        if (!out.length) return toast("لا توجد أسئلة لهذا الاختيار، غيّر العدد أو المواضيع");
        items = out; const its = await paperItems(items), sel = pickSecs();
        $("#tprev").innerHTML = `<h2>الأسئلة (${ar(its.length)}) · الدرجة من ${ar(its.reduce((s, o) => s + o.pts, 0))}</h2>${its.map((o, i) => itemCard(o, i)).join("")}
          <div class="row"><button class="btn ghost" id="tagain" type="button">أسئلة أخرى</button><button class="btn gold" id="tsend" type="button">أرسل إلى ${sel.length ? esc(sel.map((s) => s.replace("|", " · ")).join("، ")) : "الشعب"}</button></div>`;
        $("#tagain").onclick = () => $("#tpick").click();
        $("#tsend").onclick = async (ev) => {
          const s = pickSecs(); if (!s.length) return toast("اختر شعبة واحدة على الأقل");
          const due = $("#tdue").value; if (!due) return toast("اكتب آخر موعد للتسليم");
          busy(ev.target, true);
          try { const r = await A.taskPut({ kind, secs: s, items, due, topic, note: $("#tnote").value.trim(), min: EXK.includes(kind) ? Math.max(5, Math.min(240, +$("#tmin").value || TSK[kind].min)) : 0,
              title: $("#ttitle").value.trim() || TSK[kind].name + " · " + (topic ? topic.title : cs.length === 1 ? chN(cs[0]) : "الفصول " + cs.map((c) => ORD[c]).join("، ")) });
            toast("أُرسل ✓"); go("#/class/t/" + r.id); }
          catch (x) { busy(ev.target, false); toast(x.message); }
        };
        $("#tprev").scrollIntoView({ block: "start" });
      } catch (x) { busy(e.target, false); toast(x.message); }
    };
  }
  // نتائج واجب: كل طلاب الشعب المرسَل إليها، من سلّم (درجته، ويفتح الأستاذ أجوبته) ومن لم يسلّم
  async function pageTaskT(id) { const my$ = RSEQ;
    const r = await A.taskGet(id), T = r.task, its = await paperItems(T.items), done = r.rows.filter((x) => x.sub);
    const avg = done.length ? Math.round(done.reduce((s, x) => s + pctOf(x.sub), 0) / done.length) : null;
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/class">→ صفوفي</a></p><h1>${esc(T.title)}</h1>
      <p class="small mute">${TSK[T.kind].name} · ${esc(T.secs.map((s) => s.replace("|", " · ")).join("، "))} · ${ar(T.n)} أسئلة${T.min ? " · " + ar(T.min) + " دقيقة" : ""} · آخر موعد ${fmtT(T.due_at)}</p>${T.note ? `<div class="tnote">${esc(T.note)}</div>` : ""}
      <div class="stats"><div><b>${ar(done.length)} من ${ar(r.rows.length)}</b>سلّموا</div><div><b>${avg == null ? "—" : ar(avg) + "٪"}</b>المعدل</div><div><b>${ar(r.rows.length - done.length)}</b>لم يسلّموا</div></div>
      <div id="trows">${r.rows.map((x, i) => `<button class="trow ${x.sub ? "ok" : "no"}" type="button" data-i="${i}"><b>${esc(x.name)}</b><small>${esc(x.label)}</small>
        <span dir="rtl">${x.sub ? "<bdi>" + ar(pctOf(x.sub)) + "٪</bdi> (<bdi>" + ar(x.sub.score) + " من " + ar(x.sub.total) + "</bdi>)" + (x.sub.late ? "، متأخر" : "") : "لم يسلّم"}</span></button><div class="tans" hidden></div>`).join("") || '<p class="mute">لا طلاب في هذه الشعب بعد.</p>'}</div>
      <button class="btn ghost block" id="tdel" type="button">احذف هذا الواجب</button>`;
    view.querySelectorAll(".trow.ok").forEach((b) => (b.onclick = () => { const box = b.nextElementSibling, x = r.rows[+b.dataset.i], ans = x.sub.answers || [];
      if (!box.innerHTML) box.innerHTML = its.map((o, i) => itemCard(o, i, `<div class="exmine"><small>جوابه · ${ar((ans[i] || {}).s || 0)} من ${ar(o.pts)}</small>${(ans[i] || {}).mine ? esc(ans[i].mine) : '<span class="mute">لم يكتب جواباً</span>'}</div>${itemA(o)}`)).join("");
      box.hidden = !box.hidden; }));
    $("#tdel").onclick = async () => { if (!confirm("هل تحذف هذا الواجب وتسليماته؟ تبقى درجات الطلاب في سجلّهم.")) return; try { await A.taskDel(T.id); go("#/class"); } catch (e) { toast(e.message); } };
  }
  // لوحة الشعبة: كل طالب، ما سلّم من واجبات شعبته ومعدلها وما فاته ونشاط أسبوعه؛ ونقل الطالب إلى شعبة أخرى عند الحاجة
  async function pageSecView(sec) { const my$ = RSEQ;
    const [v, secs] = await Promise.all([A.secView(sec), A.classSecs()]);
    const tt = {}; for (const x of v.students) if (x.at) tt[x.id] = ((await topicOf(x.at.ch, x.at.t).catch(() => null)) || {}).title || "";
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/class">→ صفوفي</a></p><h1>${esc(v.label)}</h1>
      <p class="small mute">${v.reach ? "وصلنا: " + esc(reachTxt(v.reach)) : "لم تحدد أين وصلت هذه الشعبة"} · <a href="#/class/reach">غيّر</a></p>
      <h2>الطلاب (${ar(v.students.length)})</h2>${v.students.map((x) => `<div class="srow${x.missed ? " miss" : ""}"><b>${esc(x.name)}</b>
        <span>سلّم ${ar(x.done)} من ${ar(x.tasks)}${x.task_pct != null ? " · معدل الواجبات " + ar(x.task_pct) + "٪" : ""}${x.missed ? ` · <em>فاته ${ar(x.missed)}</em>` : ""}</span>
        <small>تدرّب هذا الأسبوع ${ar(x.week_n)} مرة · آخر نشاط ${fmtD(x.last_at)}</small>
        ${x.at ? `<small>موضعه: ${chN(x.at.ch)} · ${esc(tt[x.id])}${v.reach && v.reach.t && atCmp(x.at, v.reach) < 0 ? " · <em>متأخر عن الشعبة</em>" : ""}</small>` : ""}
        <label class="small mute">الشعبة <select class="mv" data-id="${esc(x.id)}"><option value="">${x.fixed ? "أعِده إلى شعبته في نظام الأمراء" : "من نظام الأمراء"}</option>${secs.map((s) => `<option value="${esc(s.sec)}"${x.fixed && s.sec === v.sec ? " selected" : ""}>${esc(s.label)}</option>`).join("")}</select></label></div>`).join("") || '<p class="mute">لا طلاب.</p>'}
      <h2>واجبات الشعبة</h2>${v.tasks.map((t) => `<a class="act" href="#/class/t/${t.id}">${IC[TSK[t.kind].ic]}<span><b>${esc(t.title)}</b><span>${TSK[t.kind].name} · آخر موعد ${fmtT(t.due_at)} · سلّم ${ar(t.done)} من ${ar(t.assigned)}</span></span></a>`).join("") || '<p class="mute">لا واجبات بعد.</p>'}`;
    view.querySelectorAll(".mv").forEach((s) => (s.onchange = async () => { try { await A.secFix(s.dataset.id, s.value); toast("نُقل ✓"); route(true); } catch (e) { toast(e.message); } }));
  }
  // خانة الطالب: شعبته و«أين وصلنا» وواجباته: الجديدة، وما فات موعده (يُقبل متأخراً)، وما سلّمه بدرجته
  async function pageClassS() { const my$ = RSEQ;
    const c = await A.classMe(); if (!c || !c.sec) return go("#/home");
    const fresh = c.tasks.filter((t) => !t.mine && t.due_at > c.now), late = c.tasks.filter((t) => !t.mine && t.due_at <= c.now), done = c.tasks.filter((t) => t.mine);
    const li = (t, cls, right) => `<a class="act ${cls}" href="#/class/t/${t.id}">${IC[TSK[t.kind].ic]}<span><b>${esc(t.title)}</b><span>${TSK[t.kind].name} · ${ar(t.n)} أسئلة · ${right}</span></span></a>`;
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/home">→ الرئيسية</a></p><h1>صفّي</h1><p class="mute">شعبة ${esc(c.label)} · طلاب مدارس الأمراء</p>
      ${c.reach ? `<a class="task reach" href="${reachHref(c.reach)}">${IC.path}<div><small>وصلنا في الصف</small><b>${esc(reachTxt(c.reach))}</b></div><span class="go">تدرّب</span></a>` : ""}
      <div class="tlist">${fresh.length ? `<h2>واجبات جديدة</h2>${fresh.map((t) => li(t, "new", "آخر موعد " + fmtT(t.due_at))).join("")}` : ""}
        ${late.length ? `<h2>فاتك موعدها</h2><p class="small mute">ما زال تسليمها ممكناً، ويُعلَّم «متأخر».</p>${late.map((t) => li(t, "late", "انتهى " + fmtT(t.due_at))).join("")}` : ""}
        ${done.length ? `<h2>أنجزتها</h2>${done.map((t) => li(t, "done", ar(pctOf(t.mine)) + "٪" + (t.mine.late ? " · متأخر" : ""))).join("")}` : ""}</div>
      ${c.tasks.length ? "" : '<div class="card"><p class="mute" style="margin:0">لا واجبات بعد. حين يرسل الأستاذ واجباً إلى شعبتك يظهر هنا وفي رئيسيتك.</p></div>'}`;
  }
  async function pageTaskS(id) { const my$ = RSEQ;
    const r = await A.taskGet(id), T = r.task;
    if (r.mine) { // سلّمه: درجته ومراجعة الأسئلة بأجوبته والجواب النموذجي
      const its = await paperItems(T.items), ans = r.mine.answers || [];
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/class">→ صفّي</a></p><h1>${esc(T.title)}</h1><div class="card res"><div class="big">${ar(pctOf(r.mine))}٪</div><p>${ar(r.mine.score)} من ${ar(r.mine.total)}${r.mine.late ? " · سُلّم متأخراً" : ""}</p><p class="small mute">سلّمته ${fmtT(r.mine.at)}</p></div>
        <h2>راجع أجوبتك</h2>${its.map((o, i) => itemCard(o, i, `<div class="exmine"><small>جوابك · ${ar((ans[i] || {}).s || 0)} من ${ar(o.pts)}</small>${(ans[i] || {}).mine ? esc(ans[i].mine) : '<span class="mute">لم تكتب جواباً</span>'}</div>${itemA(o)}`)).join("")}`;
      return;
    }
    const over = T.due_at <= r.now;
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/class">→ صفّي</a></p><h1>${esc(T.title)}</h1>
      <div class="card"><p><b>${TSK[T.kind].name}</b> من الأستاذ · ${ar(T.n)} أسئلة · ${T.min ? "الوقت " + ar(T.min) + " دقيقة" : "بلا وقت"}</p><p>آخر موعد: <b>${fmtT(T.due_at)}</b></p>
        ${T.note ? `<div class="tnote">${esc(T.note)}</div>` : ""}
        ${T.topic ? `<a class="btn ghost block" href="#/topic/${T.topic.ch}/${encodeURIComponent(T.topic.t)}">${IC.book}اقرأ شرح الموضوع أولاً: ${esc(T.topic.title || chN(T.topic.ch))}</a>` : ""}
        ${over ? '<p class="err">انتهى الموعد، وما زال تسليمك ممكناً ويُعلَّم «متأخر».</p>' : ""}<p class="small mute">${T.kind === "quiz" ? "اختر جواب كل سؤال ثم سلّم، فتُصحَّح فوراً." : "اكتب أجوبتك ثم سلّم: المسائل تُصحَّح آلياً، وأسئلة الشرح تقيّمها بالجواب النموذجي، ويرى الأستاذ أجوبتك."} تسلّمه مرة واحدة.</p>
        <button class="btn gold block" id="tstart">ابدأ</button></div>`;
    $("#tstart").onclick = async (e) => { busy(e.target, true);
      const its = (await paperItems(T.items)).filter((o) => o.q || o.it || o.m || o.w);
      if (!its.length) { busy(e.target, false); return toast("تعذّر تحميل أسئلة هذا الواجب"); }
      live$(typeof my$ === "undefined" ? undefined : my$) && examPaper({ title: T.title, min: T.min, items: its, task: T.id, type: "daily" }); };
  }

  async function pageMe() { const my$ = RSEQ;
    const u = A.user(), cls = A.mode === "classroom";
    const [idx, open, atts] = await Promise.all([index(), A.chapters(), A.myAttempts()]); const p = prog();
    const answered = Object.values(p.days).reduce((s, n) => s + n, 0), st = streak(p);
    const pcts = await Promise.all(idx.map((c) => (open.includes(c.ch) ? chapterPct(p, c.ch) : 0)));
    const B = [["أول اختبار", atts.length > 0 || answered > 0, IC.star], ["٧ أيام متتالية", st >= 7, IC.fire.replace("<svg", '<svg style="color:var(--gold)"')], ["١٠٠ سؤال", answered >= 100, IC.target], ["إتقان فصل", pcts.some((x) => x >= 75), IC.path], ["درجة كاملة", atts.some((a) => a.score === a.total), IC.exam]];
    const theme = localStorage.getItem("plat-theme") === "dark", big = localStorage.getItem("plat-big") === "1";
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<h1>${cls ? "الإعدادات" : esc(u.kind === "teacher" ? "الأستاذ" : u.name)}</h1>
      ${A.mode === "demo" ? `<p class="demo-note">وضع تجريبي: الحسابات والدرجات محفوظة في هذا الهاتف فقط.</p>` : ""}
      ${cls ? "" : `<div class="stats"><div><b>${ar(answered)}</b>سؤالاً أجبت عنه</div><div><b>${ar(st)}</b>أيام متتالية</div><div><b>${ar(atts.length)}</b>اختباراً</div></div>
      <h2>تقدّمي في الفصول</h2><div class="card">${idx.map((c, i) => `<div class="chb"><div class="prog"><span>${ar(c.ch)}. ${esc(c.title)}</span><span>${open.includes(c.ch) ? ar(pcts[i]) + "٪" : IC.lock}</span></div><div class="bar"><i style="width:${pcts[i]}%"></i></div></div>`).join("")}</div>
      <h2>الأوسمة</h2><div class="badges">${B.map(([t, g, i]) => `<div class="badge${g ? " got" : ""}">${i}${t}</div>`).join("")}</div>`}
      ${u.kind === "public" && A.profilePut ? `<h2>مدرستي ومحافظتي</h2><form class="card" id="prof">
        <label>المحافظة<select id="pgov"><option value="">اختر محافظتك</option>${GROW.GOVS.map((g) => `<option ${g === u.gov ? "selected" : ""}>${g}</option>`).join("")}</select></label>
        <label>المدرسة<input id="pschool" value="${esc(u.school || "")}" maxlength="80"></label>
        <p class="small mute">لنعرف أين وصلت المنصة فقط. لا يراها غير الأستاذ.</p><button class="btn" id="psv">حفظ</button></form>` : ""}
      ${u.kind === "public" && !u.phone && A.claim ? `<h2>احفظ حسابك</h2><form class="card" id="clm"><p class="small mute">دخلت بالاسم فقط، فحسابك محفوظ في هذا الهاتف. أضف رقم هاتفك وكلمة مرور لتدخل من أي جهاز ولا يضيع تقدمك. (اختياري)</p>
        <label>رقم الهاتف<input id="cph" class="ltr" inputmode="tel" placeholder="07XXXXXXXXX"></label><label>كلمة المرور<input id="cpw" class="ltr" type="password" autocomplete="new-password" minlength="6"></label><button class="btn" id="csv2">حفظ الحساب</button></form>` : ""}
      ${canInstall() ? `<h2>التطبيق</h2><button type="button" class="act" id="instm">${IC.inst}<span><b>ثبّت «كنز الفيزياء» على هاتفك</b><span>أيقونة على شاشة الهاتف تفتح المنصة بنقرة</span></span></button>` : ""}
      ${u.kind !== "teacher" && u.kind !== "guest" ? GROW.inviteHtml() : ""}
      ${u.kind === "public" && open.length < 9 ? `<h2>الاشتراك</h2><a class="act" href="#/activate">${IC.card}<span><b>تفعيل كارت</b><span>الفصول المفتوحة: ${ar(open.length)} من ٩</span></span></a>` : ""}
      ${u.kind === "teacher" ? `<h2>للأستاذ</h2><a class="act" href="#/teacher">${IC.chart}<span><b>لوحة الأستاذ</b><span>الطلاب ودرجاتهم، وطباعة الكارتات</span></span></a><a class="act" href="#/today">${IC.target}<span><b>أسئلة اليوم</b><span>اختبار شفوي للشعبة</span></span></a>` : ""}
      <h2>الإعدادات</h2><div class="card">
        <label class="switch"><span>الوضع الليلي</span><input type="checkbox" id="thm" class="tg" ${theme ? "checked" : ""}></label>
        <label class="switch"><span>خط أكبر</span><input type="checkbox" id="bigf" class="tg" ${big ? "checked" : ""}></label>
        ${cls ? "" : `<label class="switch"><span>هدف اليوم (عدد الأسئلة)</span><select id="goal" style="width:auto">${[5, 10, 15, 20, 30].map((n) => `<option ${n === p.goal ? "selected" : ""} value="${n}">${ar(n)}</option>`).join("")}</select></label>`}
      </div>
      ${cls ? "" : `<button class="btn ghost block" id="out2">تسجيل الخروج</button>`}`;
    bindInst();
    $("#thm").onchange = (e) => { localStorage.setItem("plat-theme", e.target.checked ? "dark" : "light"); applyTheme(); };
    $("#bigf").onchange = (e) => { localStorage.setItem("plat-big", e.target.checked ? "1" : "0"); applyTheme(); };
    if ($("#goal")) $("#goal").onchange = (e) => { const q = prog(); q.goal = +e.target.value; saveP(q); toast("حُفظ هدف اليوم"); };
    if ($("#out2")) $("#out2").onclick = async () => { await A.signOut(); go("#/login"); };
    GROW.bindInvite(view);
    if ($("#clm")) $("#clm").onsubmit = async (e) => { e.preventDefault(); const b = $("#csv2"); busy(b, true);
      try { await A.claim({ phone: $("#cph").value, password: $("#cpw").value }); toast("حُفظ حسابك برقم هاتفك ✓"); route(true); } catch (x) { toast(x.message); } finally { busy(b, false); } };
    if ($("#prof")) $("#prof").onsubmit = async (e) => { e.preventDefault(); const b = $("#psv"); busy(b, true);
      try { if (!$("#pgov").value) throw new Error("اختر محافظتك"); await A.profilePut({ gov: $("#pgov").value, school: $("#pschool").value.trim() }); toast("حُفظت بياناتك ✓"); } catch (x) { toast(x.message); } finally { busy(b, false); } };
  }
  function applyTheme() {
    const d = !!SOLO || localStorage.getItem("plat-theme") === "dark"; // داخل منصة الفيزياء: نفس الوضع الداكن لشاشة البداية
    document.documentElement.toggleAttribute("data-theme", false); if (d) document.documentElement.setAttribute("data-theme", "dark");
    document.body.classList.toggle("big", localStorage.getItem("plat-big") === "1");
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = d ? "#1E1140" : "#FFFFFF"; // لون ترويسة المنصة (.top في app.css)
  }
  applyTheme();

  /* ------------------------- الاختبارات ------------------------- */
  async function pageQuiz(chArg, kind) { const my$ = RSEQ;
    const open = await A.chapters();
    const multi = chArg === "mix" || chArg === "all"; const ch = multi ? 0 : +chArg;
    if (!multi && !open.includes(ch)) return go("#/activate");
    let pool = [];
    if (multi) { for (const c of open) { const d = await A.content(c); (d.mcq || []).forEach((q, k) => pool.push({ ...q, _c: c, _k: c + ":" + k })); } kind = "mcq"; }
    else { const data = await A.content(ch); pool = (data[kind] || []).map((q, k) => ({ ...q, _c: ch, _k: ch + ":" + k })); }
    if (!pool.length) return go(multi ? "#/train" : "#/ch/" + ch);
    const n = chArg === "all" ? Math.min(20, pool.length) : kind === "mcq" ? Math.min(10, pool.length) : Math.min(kind === "prob" ? 3 : 8, pool.length);
    const qs = shuffle(pool).slice(0, n);
    const limit = chArg === "all" ? n * 60 : 0, t0 = Date.now(); let tick = null;
    let i = 0, score = 0; const detail = [];
    const total = kind === "mcq" ? n : n * 2;
    const title = chArg === "all" ? "الامتحان الشامل" : chArg === "mix" ? "اختبار سريع" : { mcq: "اختبار الاختيار من متعدد", theory: "أسئلة الإنشاء", prob: "المسائل" }[kind];
    const backH = multi ? (chArg === "all" ? "#/exams" : "#/train") : "#/ch/" + ch, backT = multi ? "رجوع" : chN(ch);
    const clock = () => { const left = Math.max(0, limit - Math.floor((Date.now() - t0) / 1000)); return ar(Math.floor(left / 60)) + ":" + ar(String(left % 60).padStart(2, "0")); };
    if (limit) { tick = setInterval(() => { const el = $("#clk"); if (!el) return clearInterval(tick); el.textContent = clock(); if (Date.now() - t0 >= limit * 1000) { clearInterval(tick); finish(); } }, 1000); view._cleanup = () => clearInterval(tick); }

    function shell(inner) {
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="${backH}">→ ${backT}</a></p><h1>${title}</h1>
        <div class="prog"><span>السؤال ${ar(i + 1)} من ${ar(n)}</span><span>${limit ? `<span class="timer" id="clk">${clock()}</span>` : kind === "mcq" ? "الصحيح: " + ar(score) : ""}</span></div>
        <div class="bar"><i style="width:${(100 * i) / n}%"></i></div><div class="card qc"${tcS(kind === "mcq" ? "اختر" : kind === "prob" ? "مسألة" : "سؤال")}>${inner}</div>`;
    }
    function next() { i++; i < n ? show() : finish(); }
    function show() {
      const q = qs[i];
      if (kind === "mcq") {
        const order = optOrder(q);
        shell(`<div class="q">${tagH("اختر")}${esc(q.q)}</div>${figHtml(q, "fig")}${optsH(q, order)}<div id="after"></div>`);
        view.querySelectorAll(".opts button").forEach((b) => (b.onclick = () => {
          const k = +b.dataset.k, ok = k === q.a; if (ok) score++;
          detail.push(ok ? 1 : 0);
          { const pp = prog(); pp.days[day()] = (pp.days[day()] || 0) + 1; if (!ok) pp.wrong["m" + q._k] = q._c; else delete pp.wrong["m" + q._k]; saveP(pp); }
          view.querySelectorAll(".opts button").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("ok"); });
          if (!ok) b.classList.add("no");
          $("#after").innerHTML = `${whyH(ok, q.why)}<p></p><button class="btn block" id="nx">${i + 1 < n ? "السؤال التالي" : "النتيجة"}</button>${noShare() ? "" : `<button class="btn ghost block gch" id="gch" type="button">⚔️ تحدَّ صديقك بهذا السؤال</button>`}`;
          $("#nx").onclick = next; if ($("#gch")) $("#gch").onclick = () => GROW.challenge(q, q._c, ok);
        }));
      } else {
        const body = kind === "theory"
          ? `<div class="q">${tagH("سؤال")}${esc(q.q)}${wzH(q.y)}</div>`
          : `<p class="small mute">${esc(q.kind)}</p><div class="q">${tagH("مسألة")}${esc(q.t)}</div>${q.d.map((d) => "<p>" + esc(d) + "</p>").join("")}${q.hint ? `<p class="small mute">${esc(q.hint)}</p>` : ""}`;
        const ans = kind === "theory" ? answerHtml(q.a) : q.sol.map(line).join("");
        shell(`${body}<p class="small mute">${kind === "theory" ? "أجب في ذهنك أو اكتب جوابك على الورق، ثم اضغط لإظهار الجواب." : "حلّ المسألة على الورق، ثم اضغط لإظهار الحل."}</p>
          <button class="btn ghost block" id="show">أظهر ${kind === "theory" ? "الجواب" : "الحل"}</button><div id="after"></div>`);
        $("#show").onclick = () => {
          $("#show").remove();
          $("#after").innerHTML = `<div class="ans">${ans}</div><p class="small mute" style="margin-top:10px">قيّم جوابك بصدق:</p>
            <div class="self"><button data-s="2">✓ أجبت صح</button><button data-s="1">◐ جزئياً</button><button data-s="0">✗ لم أعرف</button></div>`;
          view.querySelectorAll(".self button").forEach((b) => (b.onclick = () => { score += +b.dataset.s; detail.push(+b.dataset.s); next(); }));
        };
      }
    }
    let done = false; figWarm(qs);
    async function finish() {
      if (done) return; done = true; if (tick) clearInterval(tick);
      const pct = Math.round((100 * score) / total);
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="card res"><p class="mute">${title}${multi ? "" : " · الفصل " + ar(ch)}</p><div class="big">${ar(pct)}٪</div>
        <p>${ar(score)} من ${ar(total)}</p><p>${pct >= 90 ? "ممتاز! أنت جاهز لهذا الفصل." : pct >= 60 ? "جيد. راجع الأسئلة التي أخطأت فيها في الشرح." : "راجع شرح الفصل ثم أعد المحاولة."}</p>
        ${noShare() ? "" : `<button class="btn gold block" id="gshare" type="button">📸 شارك نتيجتك</button>`}
        <div class="row"><a class="btn" href="#" id="again">محاولة جديدة</a><a class="btn ghost" href="${backH}">رجوع</a></div><p class="small mute" id="sv">${A.mode === "classroom" || multi ? "" : "جارٍ حفظ الدرجة…"}</p></div>`;
      if ($("#gshare")) $("#gshare").onclick = () => GROW.shareCard({ title: title + (multi ? "" : " · " + chN(ch)), pct, line: pct >= 90 ? "ممتاز! جاهز لهذا الفصل" : pct >= 60 ? "جيد جداً، وأكمل التدريب" : "بداية قوية، والمرة القادمة أعلى", streak: streak(prog()) });
      if (A.mode !== "classroom" && !multi) try { await A.saveAttempt({ chapter: ch, kind, score, total, detail }); $("#sv").textContent = "حُفظت الدرجة ✓"; }
      catch (e) { $("#sv").textContent = "لم تُحفظ الدرجة: " + e.message; }
      $("#again").onclick = (e) => { e.preventDefault(); route(true); };
    }
    show();
  }

  /* ------------------------- اختبار تحديد المستوى ------------------------- */
  // يسأل الطالب أولاً: هل بدأ فيزياء السادس؟ إن نعم: إلى أي فصل وصل، والأسئلة من تلك الفصول.
  // وإن لا: أسئلة الأساسيات من المراحل السابقة (basics.js) من الأبسط: وحدات، تحويلات، مساحات، كهربائية
  const ADVICE = {
    units: "احفظ وحدات الكميات الأساسية: الطول m، الزمن s، الكتلة kg، التيار A، فرق الجهد V، المقاومة Ω.",
    conv: "راجع البادئات: كيلو 10³، سنتي 10⁻²، ميلي 10⁻³، ميكرو 10⁻⁶، نانو 10⁻⁹، بيكو 10⁻¹². ستحتاجها في كل مسألة.",
    geo: "راجع قوانين المساحة: المستطيل (الطول × العرض)، الدائرة πr²، ونصف القطر = القطر ÷ ٢. مساحة الصفيحة تدخل في قانون سعة المتسعة.",
    elec: "راجع قانون أوم V = IR وربط التوالي (التيار متساوٍ) والتوازي (الجهد متساوٍ). هي أساس الفصل الأول (ربط المتسعات).",
  };
  // الفصول التي درستها شعبة طالب الأمراء: من C.umaraaProgress في config.js (أول قاعدة تنطبق على المدرسة والشعبة)
  function schoolPreset(u) {
    if (!u || u.kind !== "school" || !Array.isArray(C.umaraaProgress)) return null;
    const txt = (u.school || "") + " " + (u.section || ""), letter = String(u.section || "").trim().split(/\s+/).pop();
    const r = C.umaraaProgress.find((x) => (!x.match || txt.includes(x.match)) && (!x.sections || x.sections.includes(letter)));
    return r ? r.chapters : null;
  }
  async function pagePlacement() { const my$ = RSEQ;
    const idx = await index();
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/home">→ الرئيسية</a></p><h1>اختبار تحديد المستوى</h1>
      <div class="card"><p class="mute small" style="margin-top:0">أول خطوة: نعرف مستواك لنبدأ معك من المكان الصحيح. دقيقتان فقط.</p><p class="q">هل بدأت دراسة فيزياء السادس العلمي هذه السنة؟</p>
      <div class="opts"><button id="pyes">نعم، أدرسها الآن في المدرسة</button><button id="pno">لا، لم أبدأ بعد</button></div></div>
      <p class="center small"><a href="#" id="pskip">تخطَّ الآن وابدأ لاحقاً</a></p>`;
    $("#pskip").onclick = (e) => { e.preventDefault(); const pp = prog(); pp.placeSkip = day(); saveP(pp); go("#/home"); };
    $("#pno").onclick = async () => { await loadJs(VQ("basics.js")); run("basics", [], window.BASICS.map((q) => ({ q: q.q, o: q.o, a: 0, why: q.why, _g: q.g, svg: q.svg }))); };
    const u = A.user(), cmP = await myClass(), preset = (cmP && cmP.reach && cmP.reach.chs) || schoolPreset(u); // ما حدده الأستاذ لشعبته («أين وصلنا»)، وإلا الإعدادات
    async function startChs(chs, btn) {
      busy(btn, true); chs = chs.slice().sort((a, b) => a - b);
      const per = {}; for (const c of chs) { try { per[c] = shuffle((await A.content(c)).mcq || []).map((q) => ({ ...q, _g: c })); } catch (e) { per[c] = []; } }
      const n = Math.min(12, Math.max(8, chs.length * 2)), out = []; let k = 0; // نوزّع الأسئلة على الفصول بالتساوي
      while (out.length < n && Object.values(per).some((l) => l.length)) { const c = chs[k++ % chs.length]; if (per[c].length) out.push(per[c].pop()); }
      run("studied", chs, out);
    }
    // طالب الأمراء: الفصول التي درستها شعبته (من الإعدادات)، يؤكدها أو يغيّرها
    if (preset) {
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/home">→ الرئيسية</a></p><h1>اختبار تحديد المستوى</h1>
        <div class="card"><p class="mute small" style="margin-top:0">أول خطوة: نعرف مستواك لنبدأ معك من المكان الصحيح.</p><p class="q">حسب شعبتك${u.section ? " (" + esc(u.section) + ")" : ""} درستم حتى الآن:</p><p><b>${preset.map(chN).join("، ")}</b></p>
        <p class="small mute">ستأتيك الأسئلة من هذه الفصول فقط.</p><div class="row"><button class="btn" id="pok">نعم، ابدأ الاختبار</button><button class="btn ghost" id="pch">لا، غيّر الفصول</button></div></div>
        <p class="center small"><a href="#" id="pskip2">تخطَّ الآن وابدأ لاحقاً</a></p>`;
      $("#pskip2").onclick = (e) => { e.preventDefault(); const pp = prog(); pp.placeSkip = day(); saveP(pp); go("#/home"); };
      $("#pok").onclick = (e) => startChs(preset, e.target);
      $("#pch").onclick = () => pickChs();
    }
    $("#pyes") && ($("#pyes").onclick = () => pickChs());
    function pickChs() {
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/placement">→ رجوع</a></p><h1>اختبار تحديد المستوى</h1><div class="card"><p class="q">ما الفصول التي درستها في المدرسة؟</p>
        <p class="small mute">اختر كل فصل أكملته أو بدأته. ستأتيك الأسئلة منها فقط.</p>
        <div class="chk">${idx.map((c) => `<label><input type="checkbox" value="${c.ch}" ${(preset || []).includes(c.ch) ? "checked" : ""}> ${chN(c.ch)}: ${esc(c.title)}</label>`).join("")}</div>
        <button class="btn block" id="pgo" style="margin-top:12px">ابدأ الاختبار</button></div>`;
      $("#pgo").onclick = (e) => { const chs = [...view.querySelectorAll(".chk input:checked")].map((x) => +x.value); if (!chs.length) return toast("اختر فصلاً واحداً على الأقل"); startChs(chs, e.target); };
    }
    function run(kind, upto, qs) {
      let i = 0; const res = {}; figWarm(qs);
      const chs = upto, last = chs.length ? Math.max(...chs) : 0;
      const title = kind === "basics" ? "أسئلة الأساسيات" : "أسئلة " + (chs.length === 1 ? chN(chs[0]) : "فصولك: " + chs.map((c) => ORD[c]).join("، "));
      function show() {
        const q = qs[i], order = optOrder(q);
        VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/placement">→ إعادة</a></p><h1>${title}</h1><div class="prog"><span>السؤال ${ar(i + 1)} من ${ar(qs.length)}</span><span>${kind === "basics" ? esc(BASICS_GROUPS[q._g]) : chN(q._g)}</span></div>
          <div class="bar"><i style="width:${(100 * i) / qs.length}%"></i></div><div class="card qc"${tcS("اختر")}><div class="q">${tagH("اختر")}${esc(q.q)}</div>${figHtml(q, "fig")}
          ${optsH(q, order)}<div id="after"></div></div>`;
        view.querySelectorAll(".opts button").forEach((b) => (b.onclick = () => {
          const ok = +b.dataset.k === q.a; const r = res[q._g] = res[q._g] || { ok: 0, n: 0 }; r.n++; if (ok) r.ok++;
          view.querySelectorAll(".opts button").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("ok"); }); if (!ok) b.classList.add("no");
          $("#after").innerHTML = `${whyH(ok, q.why)}<p></p><button class="btn block" id="nx">${i + 1 < qs.length ? "السؤال التالي" : "النتيجة"}</button>`;
          $("#nx").onclick = () => { i++; i < qs.length ? show() : finish(); };
        }));
      }
      function finish() {
        const tot = Object.values(res).reduce((a, r) => ({ ok: a.ok + r.ok, n: a.n + r.n }), { ok: 0, n: 0 }), pct = Math.round((100 * tot.ok) / Math.max(1, tot.n));
        const rows = Object.entries(res).map(([g, r]) => ({ g, pct: Math.round((100 * r.ok) / r.n), r }));
        const weak = rows.filter((x) => x.pct < 75).sort((a, b) => a.pct - b.pct);
        const pp = prog(); pp.place = { kind, upto, pct, day: day() }; pp.days[day()] = (pp.days[day()] || 0) + tot.n; saveP(pp);
        let advice, go1;
        if (kind === "basics") { advice = weak.length ? weak.map((x) => `<li><b>${esc(BASICS_GROUPS[x.g])}:</b> ${ADVICE[x.g]}</li>`).join("") : "<li>أساسك قوي. أنت جاهز لتبدأ فيزياء السادس من أولها.</li>"; go1 = `<a class="btn" href="#/ch/1">ابدأ ${chN(1)}</a>`; }
        else { const w = weak[0]; advice = w ? weak.map((x) => `<li>${chN(x.g)}: ${ar(x.pct)}٪، راجع شرحه وتدرّب على أسئلته.</li>`).join("") : `<li>ممتاز! أنت متمكن مما درسته، وتابع مع المدرسة.</li>`;
          go1 = w ? `<a class="btn" href="#/ch/${w.g}">ابدأ بمراجعة ${chN(w.g)}</a>` : `<a class="btn" href="#/ch/${last}">${chN(last)}</a>`; }
        const lvl = pct >= 85 ? "مستواك ممتاز" : pct >= 60 ? "مستواك جيد" : "نبدأ معك من الأساس";
        VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="card res"><p class="mute">${title}</p><div class="big">${ar(pct)}٪</div><p><b>${lvl}</b> · ${ar(tot.ok)} صح من ${ar(tot.n)}</p>
          <div class="pl">${rows.map((x) => `<div class="hb"><span>${kind === "basics" ? esc(BASICS_GROUPS[x.g]) : chN(x.g)}</span><i style="width:${Math.max(4, x.pct)}%"></i><b>${ar(x.pct)}٪</b></div>`).join("")}</div>
          <ul class="adv">${advice}</ul>
          ${noShare() ? "" : `<button class="btn gold block" id="gshare" type="button">📸 شارك نتيجتك</button>`}
          <div class="row">${go1}<a class="btn ghost" href="#/home">الرئيسية</a></div></div>`;
        if ($("#gshare")) $("#gshare").onclick = () => GROW.shareCard({ title: "اختبار تحديد المستوى", pct, line: lvl, streak: streak(prog()) });
      }
      show();
    }
  }

  /* ------------------------- تفعيل الكارت ------------------------- */
  async function pageActivate() { const my$ = RSEQ;
    const u = A.user();
    const pre = (new URLSearchParams(location.hash.split("?")[1] || "")).get("code") || "";
    if (u.kind !== "public") return go("#/home");
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/home">→ الفصول</a></p><h1>تفعيل كارت الاشتراك</h1>
      <div class="card"><p>اكتب الرقم المطبوع تحت الطبقة الفضية في الكارت، أو امسح رمز QR الذي عليه بكاميرا الهاتف.</p>
      <div id="err" class="err" hidden></div>
      <form id="f"><label>رقم الكارت<input class="ltr" id="code" value="${esc(pre)}" autocomplete="off" placeholder="XXXX XXXX XXXX" required></label><button class="btn block gold" id="go">تفعيل</button></form></div>
      <p class="small mute">الكارت متوفر في المكتبات المعتمدة. كارت الفصل يفتح فصلاً واحداً، وكارت السنة يفتح كل الفصول حتى نهاية السنة الدراسية.</p>`;
    $("#f").onsubmit = async (e) => {
      e.preventDefault(); const b = $("#go"); busy(b, true); $("#err").hidden = true;
      try { const r = await A.redeem($("#code").value); toast(r.plan === "year" ? "تم! فُتحت كل الفصول" : "تم! فُتح الفصل " + ar(r.chapter)); go("#/home"); }
      catch (x) { $("#err").textContent = x.message; $("#err").hidden = false; } finally { busy(b, false); }
    };
  }

  /* ------------------------- لوحة الأستاذ ------------------------- */
  async function pageTeacher() { const my$ = RSEQ;
    const u = A.user(); if (u.kind !== "teacher") return go("#/home");
    const idx = await index();
    let rows = []; try { rows = await A.teacherOverview(); } catch (e) { toast(e.message); }
    const school = rows.filter((r) => r.kind === "school"), pub = rows.filter((r) => r.kind === "public");
    const active = rows.filter((r) => r.last_at && Date.now() - new Date(r.last_at) < 7 * 864e5).length;
    const dt = (x) => (x ? new Date(String(x).replace(" ", "T") + "Z").toLocaleDateString("ar-IQ") : "—");
    const tr = (r) => `<tr><td><b>${esc(r.name)}</b>${r.invited ? `<br><span class="small" style="color:var(--gold)">دعا ${ar(r.invited)}</span>` : ""}</td><td>${esc(r.school || "—")}</td><td>${esc(r.gov || "—")}${r.area ? `<br><span class="small mute">${esc(r.area)}</span>` : ""}</td><td>${esc(r.ref_name || "")}</td><td class="ltr">${esc(r.kind === "school" ? (r.student_no || "") + (r.section ? " · " + r.section : "") : r.phone || "")}</td><td>${ar(r.attempts)}</td><td>${r.avg_pct != null ? ar(r.avg_pct) + "٪" : "—"}</td><td>${dt(r.created_at)}</td><td>${dt(r.last_at)}</td></tr>`;
    const table = (list) => list.length ? `<div class="tw"><table><tr><th>الطالب</th><th>المدرسة</th><th>المحافظة</th><th>دعاه</th><th>الهاتف</th><th>اختبارات</th><th>المعدل</th><th>سجّل</th><th>آخر نشاط</th></tr>${list.map(tr).join("")}</table></div>` : `<p class="mute">لا يوجد طلاب بعد.</p>`;
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<h1>لوحة التحكم</h1>${admNav("teacher")}<h2 class="admh">نظرة عامة</h2>${canClass() ? `<a class="act" href="#/class">${IC.cards}<span><b>صفوفي · طلاب الأمراء</b><span>واجبات يومية وأسئلة وامتحانات لكل شعبة، و«أين وصلنا»، ومن سلّم ومن لم يسلّم</span></span></a>` : ""}
      <div class="stats"><div><b>${ar(rows.length)}</b>طالباً مسجّلاً</div><div><b>${ar(active)}</b>نشطون هذا الأسبوع</div><div><b>${ar(rows.filter((r) => r.invited).length)}</b>طالباً دعوا أصدقاءهم</div></div>
      <div id="inbox"></div><div id="rvw"></div><div id="pushw"></div><div id="tpw"></div><div id="gvw"></div>
      <div id="spread"></div>
      <h2>كل الطلاب</h2><div class="row"><input id="tq" type="search" placeholder="ابحث باسم الطالب أو المدرسة أو المحافظة"><button class="btn ghost" id="csv" type="button" style="flex:0 0 auto">تنزيل Excel (CSV)</button></div><p class="small mute" id="tcnt"></p><div id="tall"></div>
      <h2>طباعة كارتات اشتراك</h2>
      <form id="fc" class="card"><div class="row">
        <label>النوع<select id="plan"><option value="year">كارت السنة (كل الفصول)</option><option value="chapter">كارت فصل واحد</option></select></label>
        <label id="chw" hidden>الفصل<select id="chap">${idx.map((c) => `<option value="${c.ch}">${chN(c.ch)}: ${esc(c.title)}</option>`).join("")}</select></label>
        <label>العدد<input id="cnt" type="number" min="1" max="500" value="10" class="ltr"></label></div>
        <div class="row"><label>اسم الدفعة<input id="batch" value="دفعة ${new Date().toLocaleDateString("ar-IQ")}"></label><label>المكتبة أو المندوب<input id="seller" placeholder="مثلاً: مكتبة النور، الكرادة"></label></div>
        <button class="btn" id="mk">إنشاء الكارتات وطباعتها</button></form>
      <div id="wk"></div>
      ${A.contentPut ? `<h2>رفع المحتوى إلى الخادم</h2><div class="card">
        <p class="small mute">الفصول المدفوعة تُحفظ على الخادم فقط ولا تظهر إلا لمن فعّل الكارت. اختر مجلد «content-bucket» (فيه ch2 … ch9، وفي كل واحد quiz.json و bank.json و problems.json).</p>
        <input type="file" id="cdir" webkitdirectory multiple><p class="small" id="cst"></p>
        <p class="small mute">أسماء الطلاب حسب الشعب (لأسئلة اليوم): اختر ملف roster.js من نسخة الصف. تبقى الأسماء على الخادم ولا يراها غير الأستاذ.</p>
        <input type="file" id="rfile" accept=".js,.json"><p class="small" id="rst"></p></div>` : ""}
`;
    const drawAll = () => { const q = $("#tq").value.trim(); const l = rows.filter((r) => !q || [r.name, r.school, r.gov, r.area, r.phone, r.ref_name].some((x) => (x || "").includes(q)));
      $("#tcnt").textContent = ar(l.length) + " من " + ar(rows.length) + " طالباً"; $("#tall").innerHTML = table(l.slice(0, 500)); };
    $("#tq").oninput = drawAll; drawAll();
    if (A.guestVisits) A.guestVisits().then((v) => { if (!$("#gvw")) return; const c = { g_teacher: 0, g_parent: 0, g_student: 0 }, wk = new Date(Date.now() + 3 * 36e5 - 7 * 864e5).toISOString().slice(0, 10), cw = { ...c };
      (v || []).forEach((x) => { if (x.src in c) { c[x.src] += x.n; if (x.day > wk) cw[x.src] += x.n; } });
      $("#gvw").innerHTML = `<h2>زوار بلا تسجيل</h2><div class="card" id="guests"><div class="stats">${[["g_teacher", "مدرّس"], ["g_parent", "وليّ أمر"], ["g_student", "طالب"]].map(([k, t]) => `<div><b>${ar(c[k])}</b>${t}<br><span class="small mute">هذا الأسبوع ${ar(cw[k])}</span></div>`).join("")}</div>
        <p class="small mute">آخر ١٤ يوماً، مرة لكل جهاز في اليوم، بلا أسماء.</p></div>`; }).catch(() => {});
    if (A.msgInbox) A.msgInbox().then((l) => { // رسائل الطلاب: الأحدث أولاً، وغير المقروء مميز؛ النقر يفتح المحادثة والرد
      if (!$("#inbox")) return; const un = l.reduce((s2, r) => s2 + r.unread, 0);
      $("#inbox").innerHTML = `<h2>رسائل الطلاب${un ? ` <span class="nb">${ar(un)}</span>` : ""}</h2><div class="card" id="ibl">${l.length ? l.map((r) => `<button class="ibx${r.unread ? " un" : ""}" data-u="${r.user}" type="button"><b>${esc(r.name)}</b>${r.unread ? ` <span class="nb">${ar(r.unread)}</span>` : ""}<span class="small mute"> ${esc([r.school, r.gov].filter(Boolean).join("، "))}</span><br><span class="small">${r.mine ? "أنت: " : ""}${esc(r.last)}</span></button>`).join("") : '<p class="small mute">لا رسائل بعد. يراسلك الطلاب من صفحة «عن الأستاذ».</p>'}</div><div id="thrw"></div>`;
      $("#inbox").querySelectorAll(".ibx").forEach((b) => (b.onclick = async () => { const th = await A.msgThread(+b.dataset.u).catch((x) => toast(x.message)); if (!th) return; b.classList.remove("un"); b.querySelectorAll(".nb").forEach((x) => x.remove());
        const draw = (ms) => { $("#thr").innerHTML = ms.map((m) => `<div class="m ${m.mine ? "s" : "t"}"><p>${esc(m.body)}</p><small>${m.mine ? "أنت" : esc(th.user.name)}، ${esc(String(m.at).slice(0, 16))}</small></div>`).join(""); };
        $("#thrw").innerHTML = `<div class="card"><h3 style="margin-top:0">${esc(th.user.name)}</h3><div id="thr" class="thr"></div><label>ردّك<textarea id="rplT" rows="2" maxlength="1000"></textarea></label><button class="btn gold" id="rplGo">أرسل الرد</button></div>`;
        draw(th.msgs); $("#thrw").scrollIntoView({ block: "nearest" });
        $("#rplGo").onclick = async (e) => { const t = $("#rplT").value.trim(); if (!t) return toast("اكتب ردك"); busy(e.currentTarget, true);
          try { await A.msgReply(th.user.id, t); th.msgs.push({ mine: true, body: t, at: new Date().toISOString().replace("T", " ") }); draw(th.msgs); $("#rplT").value = ""; toast("أُرسل ✓"); } catch (x) { toast(x.message); } finally { busy(e.currentTarget, false); } }; }));
    }).catch(() => {});
    if (A.pushStats) Promise.all([A.pushStats(), A.classSecs ? A.classSecs().catch(() => []) : []]).then(([st, secs]) => {
      if (!$("#pushw")) return; const sl = (Array.isArray(secs) ? secs : (secs && secs.secs) || []).map((x) => x.sec || x.key || x).filter((x) => typeof x === "string");
      $("#pushw").innerHTML = `<h2>إرسال إشعار</h2><div class="card" id="pshc"><p class="small mute">فعّل الإشعارات ${ar(st.users)} من الطلاب (${ar(st.subs)} جهاز). يصلهم الإشعار على شاشة الهاتف ولو كان التطبيق مغلقاً.</p>
        <label>العنوان<input id="pshT" maxlength="60" placeholder="مثلاً: تذكير"></label><label>النص<textarea id="pshB" maxlength="200" rows="2" placeholder="مثلاً: امتحان الفصل الثالث غداً"></textarea></label>
        <label>إلى<select id="pshTo"><option value="all">كل الطلاب</option>${sl.map((x) => `<option value="${esc(x)}">${esc(x.replace("|", " "))}</option>`).join("")}</select></label>
        <button class="btn gold" id="pshGo">أرسل الإشعار</button><p class="small" id="pshR" aria-live="polite"></p></div>`;
      $("#pshGo").onclick = async () => { const t = $("#pshT").value.trim(), b = $("#pshB").value.trim(); if (!t && !b) return toast("اكتب نص الإشعار");
        $("#pshGo").disabled = true; try { const r = await A.pushSend({ title: t, body: b, to: $("#pshTo").value }); $("#pshR").textContent = `وصل إلى ${ar(r.sent)} جهاز` + (r.failed ? `، ولم يصل إلى ${ar(r.failed)}` : ""); $("#pshB").value = ""; }
        catch (x) { toast(x.message); } finally { $("#pshGo").disabled = false; } };
    }).catch(() => {});
    if (A.review) A.review().then((l) => {
      if (!$("#rvw") || !l || !l.length) return;
      $("#rvw").innerHTML = `<h2>حسابات للمراجعة</h2><div class="card" id="rvlist"><p class="small mute">حسابات بمدرسة جديدة أو من جهاز سجّل منه حساب آخر. اقبلها أو احذفها.</p>${l.map((r) => `<div class="rvi" data-id="${r.id}"><div><b>${esc(r.name)}</b><br><span class="small mute">${esc(r.school || "")}، ${esc(r.gov || "")}</span><br><span class="small why">${esc(r.why || "")}</span></div><div class="rvb"><button class="btn ghost rvok">قبول</button><button class="btn ghost rvdel">حذف</button></div></div>`).join("")}</div>`;
      $("#rvw").querySelectorAll(".rvi").forEach((d) => {
        const id = +d.dataset.id, gone = () => { d.remove(); if (!$("#rvw .rvi")) $("#rvw").innerHTML = ""; };
        d.querySelector(".rvok").onclick = async () => { try { await A.reviewOk(id); gone(); toast("قُبل ✓"); } catch (x) { toast(x.message); } };
        d.querySelector(".rvdel").onclick = async () => { if (!confirm("هل تحذف حساب " + d.querySelector("b").textContent + "؟")) return; try { await A.reviewDel(id); gone(); toast("حُذف"); } catch (x) { toast(x.message); } };
      });
    }).catch(() => {});
    if (A.paperList) Promise.all([A.paperList("sent"), A.papersFrom ? A.papersFrom() : "school"]).then(([r, from]) => {
      if (!$("#tpw")) return;
      $("#tpw").innerHTML = `<h2>أوراق الامتحانات</h2><div class="card" id="tpapers"><p><b>${ar(r.waiting)} ورقة تنتظر التصحيح</b></p><a class="btn${r.waiting ? " gold" : " ghost"}" href="#/marking">${r.waiting ? "صحّح الأوراق" : "الأوراق المصحّحة"}</a>
        <label>من يرسل ورقة امتحانه إليك لتصحّحها؟<select id="pfrom">${[["school", "طلاب الأمراء فقط"], ["all", "كل الطلاب"], ["off", "لا أحد (أوقف الإرسال)"]].map(([v, t]) => `<option value="${v}"${v === from ? " selected" : ""}>${t}</option>`).join("")}</select></label>
        <p class="small mute">تُحذف صور الأوراق من الخادم بعد ستين يوماً من تصحيحها، وتبقى الدرجة والملاحظة.</p></div>`;
      $("#pfrom").onchange = async (ev) => { try { await A.papersPut(ev.target.value); toast("حُفظ ✓"); } catch (x) { toast(x.message); } };
    }).catch(() => {});
    $("#csv").onclick = () => { const H = ["الاسم", "المدرسة", "المحافظة", "القضاء أو الناحية", "دعاه", "دعا", "الهاتف", "اختبارات", "المعدل", "سجّل", "آخر نشاط"];
      const L = rows.map((r) => [r.name, r.school, r.gov, r.area, r.ref_name, r.invited, r.phone || r.student_no, r.attempts, r.avg_pct, r.created_at, r.last_at].map((x) => '"' + String(x == null ? "" : x).replace(/"/g, '""') + '"').join(","));
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + [H.join(","), ...L].join("\r\n")], { type: "text/csv" })); a.download = "طلاب-كنز-الفيزياء.csv"; a.click(); };
    if (A.stats) A.stats().then((s) => {
      const SRC = { umaraa: "طالب الأمراء من نظام المدرسة", direct: "دخل مباشرة", card: "من بطاقة نتيجة", challenge: "من رابط تحدٍّ", room: "من رابط مسابقة مباشرة", invite: "من رابط دعوة", qr: "من رمز QR في الملزمة" };
      const bars = (list, lab, val) => { const mx = Math.max(1, ...list.map(val)); return list.map((x) => `<div class="hb"><span>${lab(x)}</span><i style="width:${(100 * val(x)) / mx}%"></i><b>${ar(val(x))}</b></div>`).join(""); };
      const vd = {}; s.visits.forEach((v) => (vd[v.day] = (vd[v.day] || 0) + v.n)); const sd = {}; s.signups.forEach((x) => (sd[x.day] = x.n));
      const days = []; for (let i = 13; i >= 0; i--) { const d = new Date(Date.now() + 3 * 36e5 - i * 864e5).toISOString().slice(0, 10); days.push(d); }
      const mx = Math.max(1, ...days.map((d) => vd[d] || 0), ...days.map((d) => sd[d] || 0));
      $("#spread").innerHTML = `<h2>انتشار المنصة</h2>
        <div class="stats"><div><b>${ar(s.visits_today)}</b>فتحوا المنصة اليوم</div><div><b>${ar(s.visits_week)}</b>فتحوها هذا الأسبوع</div><div><b>${ar(s.new_week)}</b>سجّلوا هذا الأسبوع</div></div>
        ${s.rooms ? `<div class="stats" id="rstats"><div><b>${ar(s.rooms.n)}</b>مسابقة مباشرة</div><div><b>${ar(s.rooms.week)}</b>مسابقة هذا الأسبوع</div><div><b>${ar(s.rooms.players)}</b>طالباً لعبوا فيها</div></div>` : ""}
        <div class="card"><h3 style="margin-top:0">آخر ١٤ يوماً</h3><div class="vbars">${days.map((d) => `<div title="${d}: فتح ${vd[d] || 0}، سجّل ${sd[d] || 0}"><i class="v" style="height:${(100 * (vd[d] || 0)) / mx}%"></i><i class="s" style="height:${(100 * (sd[d] || 0)) / mx}%"></i><small>${ar(+d.slice(8))}</small></div>`).join("")}</div>
          <p class="small mute"><span class="lg v"></span> فتحوا المنصة (بلا أسماء، مرة لكل جهاز في اليوم) · <span class="lg s"></span> سجّلوا حساباً</p></div>
        <div class="row" style="align-items:flex-start"><div class="card"><h3 style="margin-top:0">حسب المحافظة</h3>${s.by_gov.length ? bars(s.by_gov, (x) => esc(x.gov || "لم يحدّد"), (x) => x.n) : `<p class="mute">لا أحد بعد.</p>`}</div>
          <div class="card"><h3 style="margin-top:0">كيف وصلوا</h3>${s.by_src.length ? bars(s.by_src, (x) => SRC[x.src] || esc(x.src), (x) => x.n) : `<p class="mute">لا أحد بعد.</p>`}</div></div>
        ${s.by_area && s.by_area.length ? `<div class="card"><h3 style="margin-top:0">حسب القضاء أو الناحية</h3>${bars(s.by_area, (x) => esc(x.area) + ` <span class="small mute">(${esc(x.gov || "")})</span>`, (x) => x.n)}</div>` : ""}
        <div class="row" style="align-items:flex-start"><div class="card"><h3 style="margin-top:0">أكثر المدارس</h3>${s.by_school.length ? `<div class="tw"><table><tr><th>المدرسة</th><th>المحافظة</th><th>الطلاب</th></tr>${s.by_school.map((x) => `<tr><td>${esc(x.school)}</td><td>${esc(x.gov || "—")}</td><td>${ar(x.n)}</td></tr>`).join("")}</table></div>` : `<p class="mute">لا أحد بعد.</p>`}</div>
          <div class="card"><h3 style="margin-top:0">🏆 أكثر من دعا أصدقاءه</h3>${s.inviters.length ? `<div class="tw"><table><tr><th>الطالب</th><th>المدرسة</th><th>سجّلوا من رابطه</th></tr>${s.inviters.map((x) => `<tr><td>${esc(x.name)}</td><td>${esc(x.school || "—")}</td><td>${ar(x.n)}</td></tr>`).join("")}</table></div>` : `<p class="mute">لم يسجّل أحد من رابط دعوة بعد.</p>`}</div></div>`;
    }).catch(() => {});
    $("#plan").onchange = () => ($("#chw").hidden = $("#plan").value !== "chapter");
    if (A.weekly) A.weekly().then((w) => {
      const pc = (x) => (x == null ? "—" : ar(x) + "٪");
      $("#wk").innerHTML = `<h2>تقرير الأسبوع</h2><div class="card"><p>نشط هذا الأسبوع <b>${ar(w.active)}</b> من ${ar(w.students)} طالباً. الكارتات: ${ar(w.cards.used || 0)} مفعّل من ${ar(w.cards.made || 0)}، منها ${ar(w.cards.week || 0)} هذا الأسبوع.</p>
        ${w.by_chapter.length ? `<div class="tw"><table><tr><th>الفصل</th><th>اختبارات</th><th>المعدل</th></tr>${w.by_chapter.map((r) => `<tr><td>${chN(r.chapter)}</td><td>${ar(r.n)}</td><td${r.pct < 50 ? ' style="color:var(--no);font-weight:700"' : ""}>${pc(r.pct)}</td></tr>`).join("")}</table></div>` : `<p class="mute">لا اختبارات هذا الأسبوع.</p>`}
        ${w.inactive.length ? `<p class="small"><b>انقطعوا أكثر من أسبوع:</b> ${w.inactive.map((r) => esc(r.name) + (r.section ? " (" + esc(r.section) + ")" : "")).join("، ")}</p>` : ""}</div>`;
    }).catch(() => {});
    if ($("#cdir")) $("#cdir").onchange = async (e) => {
      const fs = [...e.target.files].filter((f) => /ch([1-9])[\/](quiz|bank|problems)\.json$/.test(f.webkitRelativePath || f.name)); let ok = 0;
      if (!fs.length) { $("#cst").textContent = "لم أجد ملفات بالشكل ch2/quiz.json"; return; }
      for (const f of fs) { const m = /ch([1-9])[\/](quiz|bank|problems)\.json$/.exec(f.webkitRelativePath || f.name);
        $("#cst").textContent = "جارٍ رفع " + m[0] + " …";
        try { await A.contentPut(+m[1], m[2], JSON.parse(await f.text())); ok++; } catch (x) { toast(m[0] + ": " + x.message); } }
      $("#cst").textContent = "رُفع " + ar(ok) + " من " + ar(fs.length) + " ملفاً ✓";
    };
    if ($("#rfile")) $("#rfile").onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { const t = await f.text(), j = JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1));
        const r = await A.rosterPut(j.sections || []); SRV = null; $("#rst").textContent = "حُفظت أسماء " + ar(r.count) + " طالباً ✓"; }
      catch (x) { $("#rst").textContent = "تعذّر: " + x.message; }
    };
    $("#fc").onsubmit = async (e) => {
      e.preventDefault(); const b = $("#mk"); busy(b, true);
      try {
        const plan = $("#plan").value, ch = +$("#chap").value, n = Math.max(1, Math.min(500, +$("#cnt").value || 1));
        const codes = await A.makeCards(n, plan, plan === "chapter" ? ch : null, $("#batch").value, $("#seller").value);
        await printCards(codes, plan, plan === "chapter" ? idx.find((c) => c.ch === ch) : null);
      } catch (x) { toast(x.message); } finally { busy(b, false); }
    };
  }

  const loadLib = (src, name) => window[name] ? Promise.resolve() : new Promise((r, j) => { const s = document.createElement("script"); s.src = src; s.onload = r; s.onerror = () => j(new Error("تعذّر تحميل المكتبة")); document.head.appendChild(s); });
  async function printCards(codes, plan, chap) {
    await loadLib(VQ("lib/qrcode.js"), "qrcode");
    const base = location.href.split("#")[0];
    const qrImg = (text) => { const q = window.qrcode(0, "M"); q.addData(text); q.make(); return q.createDataURL(4, 2); };
    const fmt = (c) => c.replace(/(.{4})(?=.)/g, "$1 ");
    const what = plan === "year" ? "اشتراك سنة كاملة · كل الفصول" : "اشتراك الفصل " + ar(chap.ch) + ": " + chap.title;
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="noprint"><p><a href="#/teacher">→ لوحة الأستاذ</a></p><h1>${ar(codes.length)} كارت جاهز للطباعة</h1>
      <p class="mute">كل كارت يُستعمل مرة واحدة. اطبعها، وقصّها، وغطِّ الرقم بملصق فضي قبل البيع.</p>
      <button class="btn" onclick="print()">🖨️ طباعة</button><p></p></div>
      <div class="sheet">${codes.map((c) => `<div class="kart"><img class="q" src="${qrImg(base + "#/activate?code=" + c)}" alt=""><div><b>كنز الفيزياء · أ. عبد الحسن الدهر</b><small>${esc(what)}</small><code>${fmt(c)}</code><small>امسح الرمز أو اكتب الرقم في «تفعيل الكارت»</small></div></div>`).join("")}</div>`;
  }

  /* ------------------------- أسئلة اليوم (اختبار شفوي في الصف) ------------------------- */
  // الأستاذ يختار الفصل والمواضيع والشعبة، ثم يختار طالباً فتظهر له أسئلة عشوائية مختلفة يجيب عنها شفوياً، والأستاذ يضع صح أو خطأ
  const RK = "plat-roster", TK = "plat-today";
  // الزائر: ما يخصه (plat-…:guest) في ذاكرة الجلسة فقط، فيزول بإغلاق المنصة ولا يبقى في الجهاز
  const KS = (k) => (/:guest$/.test(k) ? sessionStorage : localStorage);
  const loadJ = (k, d) => { try { return JSON.parse(KS(k).getItem(k)) || d; } catch (e) { return d; } };
  const saveJ = (k, v) => KS(k).setItem(k, JSON.stringify(v));
  // المصدر: تعديل الأستاذ على هذا الجهاز، ثم قاعدة البيانات المحمية (للأستاذ فقط)، ثم ملف roster.js في نسخة الصف
  let SRV = null;
  const roster = () => loadJ(RK, null) || SRV || window.ROSTER || { sections: [] };
  async function loadSrvRoster() {
    if (SRV || !A.roster || (A.user() || {}).kind !== "teacher") return;
    try { const r = await A.roster(); if (r && r.sections.length) SRV = r; } catch (e) { toast(e.message); }
  }
  const today = () => loadJ(TK, null);
  // سجل الأيام السابقة لكل شعبة: { "أ": { "اسم": ["تاريخ", ...] } } (أيام سُئل فيها الطالب فعلاً)
  const HK = "plat-today-hist", DAY = () => new Date().toDateString();
  const hist = () => loadJ(HK, {});
  // يحفظ من أُجيب عنه اليوم في السجل (لا يتكرر اليوم نفسه)، ويبقي آخر ٩٠ يوماً لكل طالب
  function archive(T) {
    if (!T || !T.res || !T.section) return; const H = hist(), S = (H[T.section] = H[T.section] || {}); let ch = false;
    for (const [n, r] of Object.entries(T.res)) if (r && !r.absent && r.marks && Object.keys(r.marks).length) { const d = (S[n] = S[n] || []); if (!d.includes(T.date)) { d.push(T.date); if (d.length > 90) d.splice(0, d.length - 90); ch = true; } }
    if (ch) saveJ(HK, H);
  }
  // يوم جديد: تبقى الإعدادات (الفصل والمواضيع والشعبة) ويبدأ سؤال الطلاب من جديد
  function newDay(T) { archive(T); Object.assign(T, { date: DAY(), used: [], res: {}, duels: [], ladders: [] }); saveJ(TK, T); return T; }
  // كم يوماً سابقاً سُئل الطالب، ومتى آخر مرة (ما عدا اليوم)
  const pastOf = (sec, n) => { const d = ((hist()[sec.name] || {})[n] || []).filter((x) => x !== DAY()); return { n: d.length, last: d.length ? Date.parse(d[d.length - 1]) : 0 }; };
  // الأولوية: من لم يُسأل سابقاً، ثم الأقل سؤالاً، وبين المتساوين من مضى على سؤاله وقت أطول
  function prio(sec, idx) {
    if (!idx.length) return idx; const P = idx.map((i) => [i, pastOf(sec, sec.students[i])]);
    const mn = Math.min(...P.map((x) => x[1].n)), a = P.filter((x) => x[1].n === mn), old = Math.min(...a.map((x) => x[1].last));
    return a.filter((x) => mn === 0 || x[1].last === old).map((x) => x[0]);
  }
  const canToday = () => A.mode === "classroom" || (A.user() || {}).kind === "teacher";
  const SKIP = ["اشتق", "نشاط"];
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  async function pageToday(sub, arg) { const my$ = RSEQ;
    tdStop(); if (sub !== "ladder") document.body.classList.remove("stagebg");
    if (!canToday()) return go("#/home");
    await loadSrvRoster();
    if (sub === "roster") return pageRoster();
    let T = today();
    if (T && T.date !== DAY()) T = newDay(T);
    if (!T || sub === "setup") return pageTodaySetup(T);
    const bank = await A.bank(T.ch);
    const pool = bank.qs.filter((q) => T.topics.includes(q.t) && (T.all || !SKIP.includes(q.tag)));
    const sec = (roster().sections || []).find((s) => s.name === T.section) || { name: T.section, students: [] };
    if (sub === "s") return live$(typeof my$ === "undefined" ? undefined : my$) && pageTodayStudent(T, bank, pool, sec, +arg);
    if (sub === "results") return live$(typeof my$ === "undefined" ? undefined : my$) && pageTodayResults(T, bank, sec);
    if (sub === "duel") return live$(typeof my$ === "undefined" ? undefined : my$) && pageTodayDuel(T, bank, pool, sec);
    if (sub === "ladder") return live$(typeof my$ === "undefined" ? undefined : my$) && pageTodayLadder(T, bank, pool, sec);
    return live$(typeof my$ === "undefined" ? undefined : my$) && pageTodayBoard(T, bank, pool, sec);
  }

  async function pageTodaySetup(prev) { const my$ = RSEQ;
    const idx = await index(), R = roster();
    let ch = prev ? prev.ch : idx[0].ch, sel = new Set(prev ? prev.topics : []);
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `${SOLO ? "" : `<p><a href="#/home">→ الرئيسية</a></p>`}<h1>🎯 أسئلة اليوم</h1>
      <p class="mute">اختر الفصل ثم موضوعاً أو موضوعين، ثم الشعبة. بعدها تختار طالباً فتظهر له أسئلة عشوائية من المواضيع المحددة، ولكل طالب أسئلة مختلفة.</p>
      <h2>أولاً: الفصل</h2><div class="chips" id="chs">${idx.map((c) => `<button data-ch="${c.ch}">${chN(c.ch)}<small>${esc(c.title)}</small></button>`).join("")}</div>
      <h2>ثانياً: المواضيع</h2><div id="tps" class="tps"><p class="mute">…</p></div>
      <h2>ثالثاً: الشعبة</h2>
      ${R.sections.length ? `<div class="chips" id="secs">${R.sections.map((s) => `<button data-s="${esc(s.name)}">الشعبة ${esc(s.name)}<small>${ar(s.students.length)} طالباً</small></button>`).join("")}</div>` : `<p class="err">لم تُضف أسماء الطلاب بعد.</p>`}
      <p><a href="#/today/roster">✏️ أسماء الطلاب حسب الشعب</a> <button class="btn ghost small" id="hclr" type="button">🗑️ تصفير سجل الأيام السابقة</button></p>
      <p class="small mute">كل يوم يبدأ سؤال الشعبة من جديد، والنرد يقدّم من لم يُسأل في الأيام السابقة ثم الأقل سؤالاً.</p>
      <h2>رابعاً: عدد الأسئلة لكل طالب</h2><div class="chips" id="per">${[1, 2, 3, 4, 5].map((n) => `<button data-n="${n}">${ar(n)}</button>`).join("")}</div>
      <h2>خامساً: وقت التفكير لكل سؤال</h2><div class="chips" id="tmc">${[0, 20, 30, 45, 60].map((n) => `<button data-n="${n}">${n ? ar(n) + " ثانية" : "بلا عدّاد"}</button>`).join("")}</div>
      <label class="chk"><input type="checkbox" id="all"> تضمين الاشتقاقات والأنشطة</label>
      <p class="row0"><button class="btn ghost" id="fxt" type="button">🔊 تجربة الصوت (تصفيق)</button> <span class="small mute">إن لم تسمعه فارفع صوت الشاشة أو تأكد أن السماعة غير مكتومة</span></p>
      <p id="msg"></p><button class="btn block gold" id="go">ابدأ أسئلة اليوم</button>`;
    $("#fxt").onclick = () => { if (!FX.on()) FX.toggle(); FX.test(); };
    $("#hclr").onclick = () => { if (!confirm("تصفير سجل من سُئل في الأيام السابقة لكل الشعب؟ (مثلاً في بداية فصل دراسي جديد)")) return; KS(HK).removeItem(HK); toast("صُفِّر السجل، والنرد يبدأ الدور من جديد"); };
    let section = prev && R.sections.some((s) => s.name === prev.section) ? prev.section : R.sections[0] && R.sections[0].name, per = prev ? prev.per : 3;
    let tm = prev && prev.tm != null ? prev.tm : 30;
    $("#all").checked = !!(prev && prev.all);
    const mark = () => {
      view.querySelectorAll("#chs button").forEach((b) => b.classList.toggle("on", +b.dataset.ch === ch));
      view.querySelectorAll("#secs button").forEach((b) => b.classList.toggle("on", b.dataset.s === section));
      view.querySelectorAll("#per button").forEach((b) => b.classList.toggle("on", +b.dataset.n === per));
      view.querySelectorAll("#tmc button").forEach((b) => b.classList.toggle("on", +b.dataset.n === tm));
    };
    async function topics() {
      const bank = await A.bank(ch), all = $("#all").checked;
      $("#tps").innerHTML = bank.topics.map((t) => { const n = bank.qs.filter((q) => q.t === t.num && (all || !SKIP.includes(q.tag))).length;
        return `<label class="tp${sel.has(t.num) ? " on" : ""}"><input type="checkbox" value="${t.num}" ${sel.has(t.num) ? "checked" : ""} ${n ? "" : "disabled"}><b>${`<bdi dir="ltr">${ar(t.num)}</bdi>`}</b> ${esc(t.title)} <small>${ar(n)} سؤالاً</small></label>`; }).join("");
      $("#tps").onchange = (e) => { const v = e.target.value; e.target.checked ? sel.add(v) : sel.delete(v); e.target.closest(".tp").classList.toggle("on", e.target.checked); };
    }
    $("#chs").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; if (+b.dataset.ch !== ch) sel.clear(); ch = +b.dataset.ch; mark(); topics(); };
    if ($("#secs")) $("#secs").onclick = (e) => { const b = e.target.closest("button"); if (b) { section = b.dataset.s; mark(); } };
    $("#per").onclick = (e) => { const b = e.target.closest("button"); if (b) { per = +b.dataset.n; mark(); } };
    $("#tmc").onclick = (e) => { const b = e.target.closest("button"); if (b) { tm = +b.dataset.n; mark(); } };
    $("#all").onchange = topics;
    mark(); await topics();
    $("#go").onclick = () => {
      if (!sel.size) return ($("#msg").innerHTML = '<span class="err">اختر موضوعاً واحداً على الأقل.</span>');
      if (!section) return ($("#msg").innerHTML = '<span class="err">أضف أسماء الطلاب أولاً.</span>');
      if (prev) archive(prev);
      const keep = prev && prev.ch === ch && prev.section === section && prev.date === new Date().toDateString();
      saveJ(TK, { date: new Date().toDateString(), ch, topics: [...sel], section, per, tm, all: $("#all").checked, used: keep ? prev.used : [], res: keep ? prev.res : {}, duels: keep ? prev.duels || [] : [], ladders: keep ? prev.ladders || [] : [], duelPrev: prev && prev.duelPrev });
      go("#/today");
    };
  }

  function pageRoster() {
    const R = roster();
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/today/setup">→ أسئلة اليوم</a></p><h1>أسماء الطلاب حسب الشعب</h1>
      <p class="mute">اكتب اسم كل طالب في سطر. الأسماء تُحفظ في هذا الحاسوب فقط.</p>
      <div id="secs"></div><button class="btn ghost" id="add">➕ شعبة جديدة</button> <button class="btn" id="save">حفظ</button>`;
    const box = $("#secs");
    const row = (s) => { const d = document.createElement("div"); d.className = "card"; d.innerHTML = `<label>الشعبة <input class="sn" value="${esc(s.name)}" placeholder="أ"></label><label>الطلاب <textarea class="st" rows="8" placeholder="اسم في كل سطر">${esc(s.students.join("\n"))}</textarea></label><button class="btn ghost del">حذف الشعبة</button>`; d.querySelector(".del").onclick = () => d.remove(); box.appendChild(d); };
    (R.sections.length ? R.sections : [{ name: "", students: [] }]).forEach(row);
    $("#add").onclick = () => row({ name: "", students: [] });
    $("#save").onclick = () => {
      const sections = [...box.children].map((d) => ({ name: d.querySelector(".sn").value.trim(), students: d.querySelector(".st").value.split("\n").map((x) => x.trim()).filter(Boolean) })).filter((s) => s.name && s.students.length);
      saveJ(RK, { sections }); toast("حُفظت الأسماء"); go("#/today/setup");
    };
  }

  /* ---------- مؤثرات «أسئلة اليوم»: أصوات وموسيقى تُولَّد في المتصفح (Web Audio) فتعمل بلا إنترنت ولا ملفات ---------- */
  // كلها من تأليف المنصة: تصفيق (نقرات ضجيج مرشَّحة لعشرين مصفقاً)، نغمات قصيرة، ولحن حماسي للسُّلَّم يتصاعد مع الدرجة.
  const FX = (() => {
    let ac = null, out = null, nb = null, loop = null, sus = null; const GAIN = 6;
    const on = () => localStorage.getItem("plat-fx") !== "off";
    const ctx = () => {
      if (!on()) return null;
      if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ac = new C();
        // تكبير عالٍ ثم محدِّد: سماعات شاشة الصف ضعيفة، فالصوت يخرج قريباً من أعلى مستوى دون تشويه
        const lim = ac.createDynamicsCompressor(); lim.threshold.value = -6; lim.knee.value = 4; lim.ratio.value = 12; lim.attack.value = 0.002; lim.release.value = 0.15; lim.connect(ac.destination);
        out = ac.createGain(); out.gain.value = GAIN; out.connect(lim); }
      if (ac.state === "suspended") ac.resume(); loadSnd(); return ac;
    };
    const noise = () => { if (!nb) { const n = ac.sampleRate * 2; nb = ac.createBuffer(1, n, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; } return nb; };
    function env(t, a, peak, d, dest) { const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); g.connect(dest || out); return g; }
    function tone(f, t, d, o = {}) {
      const s = ac.createOscillator(); s.type = o.type || "sine"; s.frequency.setValueAtTime(f, t); if (o.f2) s.frequency.exponentialRampToValueAtTime(o.f2, t + d);
      let dest = env(t, o.a || 0.01, o.vol || 0.2, d, o.dest);
      if (o.lp) { const fl = ac.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = o.lp; fl.connect(dest); dest = fl; }
      s.connect(dest); s.start(t); s.stop(t + d + 0.05);
    }
    function burst(t, d, vol, type, f, q, dest) { const s = ac.createBufferSource(); s.buffer = noise(); const fl = ac.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q || 1; s.connect(fl); fl.connect(env(t, 0.002, vol, d, dest)); s.start(t, Math.random() * 1.5); s.stop(t + d + 0.05); }
    // تسجيلات حقيقية (snd.js: تصفيق جمهور ونرد على خشب، CC0) تُحمَّل عند أول صوت؛ وإلى أن تجهز يُستعمل الصوت المولَّد
    const SB = {}, SBP = {}; let sndJs = false;
    function decode() { const S = window.KANZ_SND; if (!S || !ac) return; Object.keys(S).forEach((k) => { if (SBP[k]) return;
      SBP[k] = new Promise((res) => { try { const bin = atob(S[k].split(",")[1]), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
        ac.decodeAudioData(u.buffer, (x) => { SB[k] = x; res(x); }, () => res(null)); } catch (e) { res(null); } }); }); }
    function loadSnd() { // يُحمَّل الملف مبكراً عند فتح «أسئلة اليوم»، ويُفك عند أول صوت
      if (window.KANZ_SND) return decode(); if (sndJs) return; sndJs = true;
      const s = document.createElement("script"); s.src = VQ("snd.js"); s.onload = decode; s.onerror = () => {}; document.head.appendChild(s);
    }
    if (/^#\/today/.test(location.hash) || /solo=today/.test(location.search)) loadSnd();
    let rec = null; // التسجيل الذي يعمل الآن (يُوقف عند لمس الشاشة لتخطي النرد)
    function play(k, sec, vol) {
      const c = ac, s = c.createBufferSource(), g = c.createGain(), t = c.currentTime, d = Math.min(sec, SB[k].duration), f = Math.min(0.8, d * 0.35);
      s.buffer = SB[k]; g.gain.setValueAtTime(vol, t); g.gain.setValueAtTime(vol, t + d - f); g.gain.linearRampToValueAtTime(0.0001, t + d);
      s.connect(g); g.connect(c.destination); s.start(t); s.stop(t + d + 0.05); rec = { s, g };
    }
    function sample(k, sec, vol) { // يشغّل التسجيل k مدة sec ثم يخفت؛ إن كان يُفك الآن ينتظره قليلاً؛ يعيد false إن لم يتوفر فيُستعمل الصوت المولَّد
      const c = ctx(); if (!c) return false;
      if (SB[k]) { play(k, sec, vol); return true; }
      if (!SBP[k]) return false;
      const t0 = Date.now(); SBP[k].then((x) => { if (x && Date.now() - t0 < 1500) play(k, sec, vol); }); return true;
    }
    function bell(t, n, d, vol) { const f = NOTE(n); tone(f, t, d, { vol }); tone(f * 2, t, d * 0.6, { vol: vol * 0.35 }); tone(f * 3.01, t, d * 0.3, { vol: vol * 0.12 }); }
    function applause(sec, vol) { // عشرون مصفقاً، لكلٍّ إيقاعه، مع هدير خفيف يعلو ثم يخفت
      const c = ctx(); if (!c) return; const t0 = c.currentTime + 0.02, people = sec > 3 ? 26 : 18;
      for (let p = 0; p < people; p++) { const rate = 3.6 + Math.random() * 2.2, f = 900 + Math.random() * 1700; let t = t0 + Math.random() * 0.25;
        while (t < t0 + sec) { const k = t - t0, shape = Math.min(1, k / 0.25) * Math.min(1, (t0 + sec - t) / (sec * 0.45)); if (shape > 0.02) burst(t, 0.035 + Math.random() * 0.03, vol * shape * (0.5 + Math.random() * 0.5) * 0.5, "bandpass", f, 1.2); t += (1 / rate) * (0.85 + Math.random() * 0.3); } }
      burst(t0, sec, vol * 0.12, "bandpass", 1400, 0.6);
    }
    const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12);
    function fanfare(big) { const c = ctx(); if (!c) return; const t = c.currentTime + 0.02, seq = big ? [60, 64, 67, 72, 67, 72, 76] : [67, 72, 76], st = big ? 0.13 : 0.1;
      seq.forEach((n, i) => { tone(NOTE(n), t + i * st, 0.22, { type: "sawtooth", vol: 0.09, lp: 2600 }); tone(NOTE(n + 12), t + i * st, 0.2, { type: "triangle", vol: 0.05 }); });
      const e = t + seq.length * st; [72, 76, 79, 84].forEach((n) => tone(NOTE(n), e, big ? 1.4 : 0.7, { type: "sawtooth", vol: 0.06, lp: 3000, a: 0.03 }));
    }
    function kick(t, vol) { tone(150, t, 0.28, { f2: 42, vol: vol || 0.5 }); }
    // اللحن الحماسي: أربعة أوتار صغيرة (i–VI–iv–V) بنبض جهير وأرپيج سريع وصنج؛ يزداد سرعة وانفتاحاً مع درجة السلم
    const CH = [[57, 60, 64], [53, 57, 60], [50, 53, 57], [52, 56, 59]];
    function music(level) {
      stop(); const c = ctx(); if (!c) return; const g = c.createGain(); g.gain.value = 0.0001; g.gain.exponentialRampToValueAtTime(0.9, c.currentTime + 0.8); g.connect(out);
      const bpm = 104 + (level || 0) * 4, beat = 60 / bpm, lp = 900 + (level || 0) * 260; let next = c.currentTime + 0.05, step = 0;
      const tick = () => { while (next < c.currentTime + 0.25) { const bar = Math.floor(step / 16) % 4, s16 = step % 16, chd = CH[bar];
          if (s16 % 4 === 0) { kick(next, 0.32); tone(NOTE(chd[0] - 24), next, beat * 0.9, { type: "sawtooth", vol: 0.07, lp: 300, dest: g }); }
          if (s16 === 0) chd.forEach((n) => tone(NOTE(n), next, beat * 3.9, { type: "sawtooth", vol: 0.025, lp, a: 0.15, dest: g }));
          tone(NOTE(chd[s16 % 3] + 12 + (s16 > 11 ? 12 : 0)), next, beat * 0.22, { type: "triangle", vol: 0.035, dest: g });
          if (s16 % 2 === 1) burst(next, 0.03, 0.05, "highpass", 7000, 0.7, g);
          next += beat / 4; step++; } };
      tick(); loop = { iv: setInterval(tick, 90), g };
    }
    function suspense() { // «جوابي نهائي»: نبض قلب ونغمة صاعدة حتى يُكشف الجواب
      stop(); const c = ctx(); if (!c) return; const g = c.createGain(); g.gain.value = 1; g.connect(out); let t = c.currentTime + 0.05;
      const s = c.createOscillator(); s.type = "sawtooth"; s.frequency.setValueAtTime(110, t); s.frequency.exponentialRampToValueAtTime(330, t + 6); const fl = c.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = 700; const sg = c.createGain(); sg.gain.setValueAtTime(0.0001, t); sg.gain.exponentialRampToValueAtTime(0.05, t + 1); s.connect(fl); fl.connect(sg); sg.connect(g); s.start(t);
      let n = t; const beat = () => { while (n < c.currentTime + 0.4) { kick(n, 0.55); kick(n + 0.18, 0.35); n += 0.75; } }; beat();
      sus = { iv: setInterval(beat, 150), s, g };
    }
    function stop() {
      [loop, sus].forEach((x) => { if (!x) return; clearInterval(x.iv); try { const t = ac.currentTime; x.g.gain.cancelScheduledValues(t); x.g.gain.setValueAtTime(x.g.gain.value, t); x.g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25); if (x.s) x.s.stop(t + 0.3); } catch (e) {} });
      loop = sus = null;
    }
    const API = {
      on, stop, music, suspense,
      unlock() { const c = ctx(); if (c && !c._u) { c._u = 1; const b = c.createBuffer(1, 1, 22050), src = c.createBufferSource(); src.buffer = b; src.connect(c.destination); src.start(0); } },
      test() { sample("clap", 2.2, 1) || applause(1.6, 0.55); },
      toggle() { const v = !on(); localStorage.setItem("plat-fx", v ? "on" : "off"); if (!v) stop(); return v; },
      clap() { sample("clap", 3, 1) || applause(2.4, 0.55); },
      half() { sample("clap", 1.6, 0.55) || applause(1.1, 0.3); },
      bigClap() { sample("bigclap", 6.5, 1) || applause(4.2, 0.7); fanfare(true); },
      win() { fanfare(false); sample("clap", 3.5, 1) || applause(2.8, 0.6); },
      help() { const c = ctx(); if (c) { const t = c.currentTime; tone(NOTE(76), t, 0.25, { type: "triangle", vol: 0.12 }); tone(NOTE(81), t + 0.12, 0.35, { type: "triangle", vol: 0.12 }); } },
      wrong() { const c = ctx(); if (c) { const t = c.currentTime; tone(NOTE(64), t, 0.22, { type: "triangle", vol: 0.13 }); tone(NOTE(60), t + 0.2, 0.4, { type: "triangle", vol: 0.13 }); } },
      lose() { const c = ctx(); if (c) { const t = c.currentTime; [62, 61, 60, 59].forEach((n, i) => tone(NOTE(n), t + i * 0.32, i === 3 ? 0.9 : 0.3, { type: "sawtooth", vol: 0.08, lp: 900 })); } },
      tick(last) { const c = ctx(); if (c) tone(last ? 1320 : 990, c.currentTime, 0.08, { type: "square", vol: 0.12, lp: 3000 }); },
      timeUp() { const c = ctx(); if (c) { const t = c.currentTime; tone(220, t, 0.5, { type: "square", vol: 0.05, lp: 900 }); } },
      dice() { return sample("dice", 2.5, 1); }, // صوت النرد الحقيقي طوال دحرجته
      roll(n) { const c = ctx(); if (c) tone(1700 + Math.random() * 300, c.currentTime, 0.025, { vol: SB.dice ? 0.035 : 0.09 }); }, // نقرة خفيفة مع كل اسم يمر
      cut() { if (rec && ac) { try { rec.g.gain.cancelScheduledValues(ac.currentTime); rec.g.gain.setTargetAtTime(0.0001, ac.currentTime, 0.05); } catch (e) {} } },
      pickd() { const c = ctx(); if (c) { const t = c.currentTime; tone(NOTE(48), t, 0.5, { vol: 0.35, f2: NOTE(36) }); burst(t + 0.02, 0.9, 0.05, "highpass", 6000, 0.7);
        [72, 76, 79, 84].forEach((n, i) => bell(t + 0.04 + i * 0.075, n, 1.3 - i * 0.15, 0.11)); } }, // ظهور الاسم: ضربة ناعمة ثم أجراس صاعدة
      sting() { const c = ctx(); if (c) { const t = c.currentTime; burst(t, 0.45, 0.12, "bandpass", 800, 0.5); tone(NOTE(57), t, 0.5, { type: "sawtooth", vol: 0.06, lp: 1400 }); tone(NOTE(64), t + 0.08, 0.5, { type: "sawtooth", vol: 0.05, lp: 1400 }); } },
      up() { const c = ctx(); if (c) { const t = c.currentTime; [60, 64, 67, 72, 76].forEach((n, i) => tone(NOTE(n), t + i * 0.06, 0.18, { type: "triangle", vol: 0.1 })); } },
    };
    return API;
  })();
  ["pointerdown", "keydown"].forEach((ev) => addEventListener(ev, () => { if (/^#\/today/.test(location.hash)) FX.unlock(); }, { capture: true, passive: true }));
  const fxBtn = () => `<button class="btn ghost fxm" id="fxm" title="الأصوات">${FX.on() ? "🔊" : "🔇"}</button>`;
  function fxWire() { const b = $("#fxm"); if (b) b.onclick = () => { b.textContent = FX.toggle() ? "🔊" : "🔇"; }; }
  // كل ما يعمل في الخلفية (عدّاد، موسيقى) يتوقف عند مغادرة الشاشة
  let tdTimers = [];
  function tdStop() { tdTimers.forEach((h) => clearInterval(h)); tdTimers = []; FX.stop(); }
  addEventListener("hashchange", tdStop);

  function confetti(n) {
    const box = document.createElement("div"); box.className = "fxconf"; const C = ["#F5A623", "#7C3AED", "#15803D", "#E11D48", "#0E7490", "#FFD06B", "#fff"];
    for (let i = 0; i < (n || 140); i++) { const p = document.createElement("i"); p.style.cssText = `left:${Math.random() * 100}%;background:${C[i % C.length]};animation-delay:${Math.random() * 0.7}s;animation-duration:${2.2 + Math.random() * 1.8}s;--dx:${(Math.random() - 0.5) * 260}px;--r:${Math.random() * 720}deg;width:${6 + Math.random() * 8}px;height:${8 + Math.random() * 10}px`; box.appendChild(p); }
    document.body.appendChild(box); setTimeout(() => box.remove(), 4800);
  }
  // النرد: مكعب يتدحرج وأسماء الطلاب تمر أمامه وتتباطأ حتى تقف على المختار. لمسة على الشاشة تختصر الحركة
  const PIPS = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  const FACE_ROT = { 1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180] };
  function rollDice(names, chosen, title) {
    return new Promise((res) => {
      const face = (k) => `<div class="df f${k}">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((p) => `<span${PIPS[k].includes(p) ? ' class="on"' : ""}></span>`).join("")}</div>`;
      const ov = document.createElement("div"); ov.className = "diceov" + (String(chosen).length > 22 ? " multi" : "");
      ov.innerHTML = `<div class="dicebox"><p class="dtitle">${esc(title || "🎲 من سيُجيب؟")}</p><div class="dscene"><div class="cube">${[1, 2, 3, 4, 5, 6].map(face).join("")}</div></div><div class="dname"><b>…</b></div><p class="small dskip">المس الشاشة لإظهار الاسم فوراً</p></div>`;
      document.body.appendChild(ov);
      const cube = ov.querySelector(".cube"), nm = ov.querySelector(".dname b"), end = 1 + Math.floor(Math.random() * 6), [ex, ey] = FACE_ROT[end];
      const tx = ex + 360 * (3 + Math.floor(Math.random() * 2)), ty = ey + 360 * (4 + Math.floor(Math.random() * 2)), T0 = performance.now(), DUR = 2600;
      let last = 0, done = false, raf = 0;
      const finish = () => {
        if (done) return; done = true; cancelAnimationFrame(raf); cube.style.transform = `rotateX(${tx}deg) rotateY(${ty}deg)`;
        nm.textContent = chosen; ov.classList.add("got"); FX.pickd();
        setTimeout(() => { ov.classList.add("out"); setTimeout(() => { ov.remove(); res(); }, 350); }, 1300);
      };
      const frame = (now) => {
        const k = Math.min(1, (now - T0) / DUR), e = 1 - Math.pow(1 - k, 3);
        cube.style.transform = `translateY(${-Math.abs(Math.sin(k * Math.PI * 3)) * 40 * (1 - k)}px) rotateX(${tx * e}deg) rotateY(${ty * e}deg)`;
        const gap = 60 + 380 * k * k; if (now - last > gap && k < 0.97) { last = now; nm.textContent = names.length ? pick(names) : chosen; FX.roll(); }
        if (k < 1) raf = requestAnimationFrame(frame); else finish();
      };
      FX.dice(); raf = requestAnimationFrame(frame); ov.onclick = () => { FX.cut(); finish(); };
    });
  }
  // عدّاد التفكير: حلقة تنقص، دقات في آخر عشر ثوانٍ، ثم يواصل العدّ بالأحمر (+ث) فيُعرف كم تأخر الطالب
  function thinkTimer(el, secs, onT) {
    if (!el || !secs) return { el: () => 0, stop() {} };
    const R = 26, L = 2 * Math.PI * R; let t0 = Date.now(), run = true, beeped = -1, up = false;
    el.innerHTML = `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="${R}" class="tb"/><circle cx="32" cy="32" r="${R}" class="tf" stroke-dasharray="${L}"/></svg><b></b>`;
    const f = el.querySelector(".tf"), b = el.querySelector("b");
    const draw = () => { if (!run) return; const s = (Date.now() - t0) / 1000, left = secs - s;
      if (left > 0) { f.style.strokeDashoffset = String(L * (1 - left / secs)); b.textContent = ar(Math.ceil(left)); el.classList.toggle("warn", left <= 10); const w = Math.ceil(left); if (left <= 10 && w !== beeped) { beeped = w; FX.tick(w <= 3); } }
      else { if (!up) { up = true; el.classList.add("over"); FX.timeUp(); if (onT) onT(); } f.style.strokeDashoffset = "0"; b.textContent = "+" + ar(Math.floor(-left)); } };
    draw(); const h = setInterval(draw, 200); tdTimers.push(h);
    el.title = "المس لإعادة العدّ"; el.onclick = () => { t0 = Date.now(); up = false; beeped = -1; el.classList.remove("over", "warn"); run = true; draw(); };
    return { el: () => Math.round((Date.now() - t0) / 1000), stop() { run = false; clearInterval(h); el.classList.add("paused"); } };
  }
  // درجات التقييم: كامل، نصف جواب، بمساعدة (تلميح من الأستاذ)، لم يعرف
  const GR = [{ v: 1, k: "full", t: "✓ كامل" }, { v: 0.5, k: "half", t: "½ نصف جواب" }, { v: 0.25, k: "help", t: "💡 بمساعدة" }, { v: 0, k: "none", t: "✗ لم يعرف" }];
  const grSym = (m) => (m === 1 ? "✓" : m === 0.5 ? "½" : m === 0.25 ? "💡" : m === 0 ? "✗" : "•");
  const fr = (x) => ar(String(Math.round(x * 100) / 100).replace(".", "٫"));
  const isM = (v) => typeof v === "number" && v >= 0 && v <= 1;
  const stat = (r) => { if (!r || r.absent) return null; const m = r.set.map((id) => r.marks[id]).filter(isM); return { done: m.length, ok: m.reduce((a, v) => a + v, 0), total: r.set.length }; };
  const leftOf = (T, sec) => sec.students.map((n, i) => i).filter((i) => { const r = T.res[sec.students[i]]; return !r || (!r.absent && !Object.keys(r.marks).length); });
  async function diceTo(T, sec, title) { const left = leftOf(T, sec); if (!left.length) return go("#/today/results"); const pr = prio(sec, left), i = pick(pr); await rollDice((pr.length > 1 ? pr : left).map((k) => sec.students[k]), sec.students[i], title); go("#/today/s/" + i); }
  const qCard = (q, bank, show) => { const t = q && bank.topics.find((x) => x.num === q.t);
    return `<div class="tq qc"${tcS(q.tag)}><div class="tmeta">${tagH(q.tag)}${t ? `<span class="small mute"><bdi dir="ltr">${ar(t.num)}</bdi> ${esc(t.title)}</span>` : ""}${wzH(q.src)}</div>
      <div class="qq">${esc(q.q)}</div>${figHtml(q, "fig")}${q.o ? `<div class="mz qo">${q.o}</div>` : ""}<div class="mz ansz"${show ? "" : " hidden"}>${q.a}${figHtml(q, "afig")}</div></div>`; };

  function pageTodayBoard(T, bank, pool, sec) {
    const tl = T.topics.map((n) => { const t = bank.topics.find((x) => x.num === n); return t ? `<bdi dir="ltr">${ar(t.num)}</bdi> ` + esc(t.title) : esc(n); }).join(" ، ");
    const left = leftOf(T, sec), pr = prio(sec, left), fresh = left.filter((i) => !pastOf(sec, sec.students[i]).n).length;
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="tbar"><div><h1>🎯 أسئلة اليوم · الشعبة ${esc(sec.name)}</h1><p class="mute">${chN(T.ch)}: ${tl} · ${ar(T.per)} أسئلة لكل طالب · ${ar(pool.length)} سؤالاً في البنك${T.tm ? " · ⏱ " + ar(T.tm) + " ثانية للتفكير" : ""}</p></div>
      <div class="row0"><a class="btn ghost" href="#/today/results">📊 النتائج</a><a class="btn ghost" href="#/today/setup">⚙️ تغيير</a>${fxBtn()}</div></div>
      <div class="tmodes"><button class="tmode m1" id="rnd" ${left.length ? "" : "disabled"}><b>🎲</b><span>طالب عشوائي<small>${left.length ? `النرد يختار من لم يُسأل اليوم (${ar(left.length)})، ${fresh ? `والأولوية لمن لم يُسأل سابقاً (${ar(fresh)})` : `والأولوية للأقل سؤالاً في الأيام السابقة (${ar(pr.length)})`}` : "سُئلت الشعبة كلها اليوم، وغداً يبدأ الدور من جديد"}</small></span></button>
        <a class="tmode m2" href="#/today/duel"><b>⚔️</b><span>تحدي فريقين<small>طالبان أو مجموعتان، سؤال السرعة أو بالتناوب</small></span></a>
        <a class="tmode m3" href="#/today/ladder"><b>🏆</b><span>سُلَّم التحدي<small>عشر درجات تصعب، ومساعدات وموسيقى</small></span></a></div>
      ${sec.students.length ? `<div class="studs">${sec.students.map((n, i) => { const s = stat(T.res[n]), ab = T.res[n] && T.res[n].absent;
        return `<a href="#/today/s/${i}" class="stud${ab ? " ab" : s && s.done ? (s.done === s.total ? (s.ok * 2 >= s.total ? " good" : " bad") : " part") : ""}"><b>${esc(n)}</b><small>${ab ? "غائب" : s && s.done ? fr(s.ok) + " / " + ar(s.total) : ((p) => (!p ? "لم يُسأل" : "سُئل " + (p === 1 ? "مرة" : p === 2 ? "مرتين" : ar(p) + (p <= 10 ? " مرات" : " مرة")) + " سابقاً"))(pastOf(sec, n).n)}</small></a>`; }).join("")}</div>` : `<p class="err">لا أسماء في هذه الشعبة. <a href="#/today/roster">أضف الأسماء</a></p>`}`;
    fxWire();
    $("#rnd").onclick = () => diceTo(T, sec);
  }

  function pageTodayStudent(T, bank, pool, sec, i) {
    const name = sec.students[i]; if (name == null) return go("#/today");
    const byId = Object.fromEntries(bank.qs.map((q) => [q.id, q]));
    const draw = (exclude) => { const fresh = pool.filter((q) => !T.used.includes(q.id) && !exclude.includes(q.id)); const from = fresh.length ? fresh : pool.filter((q) => !exclude.includes(q.id)); if (!from.length) return null; const q = pick(from); T.used.push(q.id); return q.id; };
    let r = T.res[name];
    if (!r || !r.set.length) { r = T.res[name] = { set: [], marks: {} }; for (let k = 0; k < T.per; k++) { const id = draw(r.set); if (id) r.set.push(id); } saveJ(TK, T); }
    r.tm = r.tm || {};
    let cur = r.set.findIndex((id) => r.marks[id] == null); if (cur < 0) cur = 0;
    let show = false, clock = null;
    function draw1(celebrate) {
      tdStop();
      const s = stat(r), id = r.set[cur], q = byId[id], m = r.marks[id];
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="tbar"><div><h1 class="sname">👤 ${esc(name)}</h1><p class="mute">الشعبة ${esc(sec.name)} · السؤال ${ar(cur + 1)} من ${ar(r.set.length)} · الدرجة ${fr(s.ok)} / ${ar(s.total)}</p></div>
        <div class="row0"><a class="btn ghost" href="#/today">→ الطلاب</a>${fxBtn()}</div></div>
        <div class="dotsrow"><div class="dots">${r.set.map((x, k) => { const v = r.marks[x]; return `<button data-k="${k}" class="${v === 1 ? "ok" : v === 0 ? "no" : isM(v) ? "hf" : ""}${k === cur ? " cur" : ""}">${isM(v) ? grSym(v) : ar(k + 1)}</button>`; }).join("")}</div>${q && T.tm && m == null ? '<div class="tmr" id="tmr"></div>' : ""}</div>
        ${q ? `${qCard(q, bank, show)}
        <div class="judge j4">${GR.map((g) => `<button class="${g.k}${m === g.v ? " on" : ""}" data-v="${g.v}">${g.t}</button>`).join("")}</div>
        <div class="row0 mid"><button class="btn ghost" id="sh">${show ? "إخفاء الجواب" : "👁 إظهار الجواب"}</button><button class="btn ghost" id="sw">🔁 سؤال آخر</button><button class="btn ghost" id="ab">🚫 غائب</button></div>` : `<p class="err">لا توجد أسئلة كافية في المواضيع المختارة.</p>`}
        ${s.done === s.total ? `<div class="card res"><div class="big">${fr(s.ok)} / ${ar(s.total)}</div><p>${s.ok === s.total ? "ممتاز 👏" : s.ok * 2 >= s.total ? "جيد" : "يحتاج مراجعة"}</p><button class="btn gold" id="nx">🎲 الطالب التالي</button> <a class="btn ghost" href="#/today">الطلاب</a></div>` : ""}`;
      fxWire();
      view.querySelector(".dots").onclick = (e) => { const b = e.target.closest("button"); if (b) { cur = +b.dataset.k; show = false; draw1(); } };
      if (celebrate) { if (celebrate === "all") { FX.bigClap(); confetti(); } else if (celebrate === 1) FX.clap(); else if (celebrate === 0.5) FX.half(); else if (celebrate === 0.25) FX.help(); else FX.wrong(); }
      const nx = $("#nx"); if (nx) nx.onclick = () => diceTo(T, sec, "🎲 الطالب التالي");
      if (!q) return;
      clock = thinkTimer($("#tmr"), m == null ? T.tm : 0);
      const markIt = (v) => { if (r.marks[id] == null) r.tm[id] = clock.el(); r.marks[id] = v; delete r.absent; saveJ(TK, T); archive(T); const nxt = r.set.findIndex((x) => r.marks[x] == null); if (nxt >= 0) { cur = nxt; show = false; }
        const st = stat(r); draw1(st.done === st.total && st.ok === st.total ? "all" : v); };
      view.querySelectorAll(".judge button").forEach((b) => (b.onclick = () => markIt(+b.dataset.v)));
      $("#sh").onclick = () => { show = !show; const a = view.querySelector(".ansz"); a.hidden = !show; $("#sh").textContent = show ? "إخفاء الجواب" : "👁 إظهار الجواب"; };
      $("#sw").onclick = () => { const nid = draw(r.set); if (!nid) return toast("لا يوجد سؤال آخر في هذه المواضيع"); delete r.marks[id]; delete r.tm[id]; r.set[cur] = nid; show = false; saveJ(TK, T); draw1(); };
      $("#ab").onclick = () => { T.res[name] = { set: [], marks: {}, absent: true }; saveJ(TK, T); go("#/today"); };
    }
    draw1();
  }

  /* ---------- تحدي فريقين: طالبان أو مجموعتان، سؤال السرعة (من يرفع يده أولاً) أو بالتناوب، والسؤال الأخير بنقطتين ---------- */
  function pageTodayDuel(T, bank, pool, sec) {
    tdStop();
    // كل فريق من أي شعبة: مجموعة (اسم وأعضاء يختارهم النرد بعدد محدد أو باليد) أو طالب واحد
    const R = roster().sections || [], secOf = (n) => (R.find((x) => x.name === n) || sec).students, P = T.duelPrev || {};
    let kind = P.kind || "groups", style = P.style || "fast", n = P.n || 7;
    const side = (k, d) => Object.assign({ sec: sec.name, name: d, mem: [], stu: "", cnt: 3, named: false }, (P[k] && typeof P[k] === "object") ? P[k] : {});
    const S = { a: side("a", "الفريق البنفسجي"), b: side("b", "الفريق الذهبي") };
    const taken = (k) => { const o = S[k === "a" ? "b" : "a"]; return o.sec === S[k].sec ? (kind === "two" ? [o.stu] : o.mem) : []; };
    const autoName = (k) => { if (S[k].named) return; const diff = S.a.sec !== S.b.sec; S[k].name = diff ? "فريق الشعبة " + S[k].sec : k === "a" ? "الفريق البنفسجي" : "الفريق الذهبي"; };
    function sideH(k) {
      const x = S[k], st = secOf(x.sec), tk = taken(k), lab = k === "a" ? "الأول" : "الثاني";
      const secSel = R.length > 1 ? `<div class="dsec">الشعبة <select data-k="${k}" class="dsecs">${R.map((s) => `<option${s.name === x.sec ? " selected" : ""}>${esc(s.name)}</option>`).join("")}</select></div>` : "";
      if (kind === "two") return `<div class="dside t${k.toUpperCase()}"><b>الطالب ${lab}</b>${secSel}<div class="drow"><select data-k="${k}" class="dstu"><option value="">— اختر —</option>${st.map((m) => `<option${m === x.stu ? " selected" : ""}${tk.includes(m) ? " disabled" : ""}>${esc(m)}</option>`).join("")}</select><button class="btn ghost drnd" data-k="${k}" type="button">🎲</button></div></div>`;
      return `<div class="dside t${k.toUpperCase()}"><b>الفريق ${lab}</b>${secSel}<label>اسم الفريق<input data-k="${k}" class="dname" value="${esc(x.name)}"></label>
        <div class="drow"><span>الأعضاء بالنرد:</span>${[2, 3, 4, 5, 6].map((c) => `<button type="button" class="dcnt${c === x.cnt ? " on" : ""}" data-k="${k}" data-c="${c}">${ar(c)}</button>`).join("")}<button class="btn ghost drnd" data-k="${k}" type="button">🎲 اختر</button></div>
        <p class="small mute">أو المس الأسماء لتختارها بيدك (${ar(x.mem.length)} مختارون):</p>
        <div class="dmem">${st.map((m) => `<button type="button" data-k="${k}" class="${x.mem.includes(m) ? "on" : ""}"${tk.includes(m) ? " disabled" : ""}>${esc(m)}</button>`).join("")}</div></div>`;
    }
    function form() {
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="tbar"><div><h1>⚔️ تحدي فريقين</h1><p class="mute">${chN(T.ch)} · أسئلة من المواضيع المختارة · يمكن أن يكون كل فريق من شعبة</p></div><div class="row0"><a class="btn ghost" href="#/today">→ الطلاب</a>${fxBtn()}</div></div>
        <div class="card"><h2>من يتنافس؟</h2><div class="seg" id="dk"><a href="#" data-v="groups">👥 مجموعتان</a><a href="#" data-v="two">🧑‍🤝‍🧑 طالبان</a></div>
          <div class="dteams">${sideH("a")}${sideH("b")}</div>
          <h2>طريقة اللعب</h2><div class="seg" id="ds"><a href="#" data-v="fast">⚡ سؤال السرعة: من يرفع يده أولاً</a><a href="#" data-v="turn">🔁 بالتناوب</a></div>
          <h2>عدد الأسئلة</h2><div class="chips" id="dn">${[5, 7, 10].map((x) => `<button data-n="${x}">${ar(x)}</button>`).join("")}</div>
          <p class="small mute">الجواب الكامل نقطة، ونصف الجواب نصف نقطة، والسؤال الأخير بنقطتين. إن أخطأ فريق انتقل السؤال إلى الآخر.${kind === "groups" ? " وفي المجموعة يختار النرد من يجيب من أعضائها في كل سؤال." : ""}</p>
          <p id="msg"></p><button class="btn gold block" id="go">ابدأ التحدي</button></div>`;
      fxWire();
      view.querySelectorAll("#dk a").forEach((a) => a.classList.toggle("on", a.dataset.v === kind));
      view.querySelectorAll("#ds a").forEach((a) => a.classList.toggle("on", a.dataset.v === style));
      view.querySelectorAll("#dn button").forEach((b) => b.classList.toggle("on", +b.dataset.n === n));
      $("#dk").onclick = (e) => { const a = e.target.closest("a"); if (!a) return; e.preventDefault(); kind = a.dataset.v; form(); };
      $("#ds").onclick = (e) => { const a = e.target.closest("a"); if (!a) return; e.preventDefault(); style = a.dataset.v; view.querySelectorAll("#ds a").forEach((x) => x.classList.toggle("on", x === a)); };
      $("#dn").onclick = (e) => { const b = e.target.closest("button"); if (b) { n = +b.dataset.n; view.querySelectorAll("#dn button").forEach((x) => x.classList.toggle("on", x === b)); } };
      view.querySelectorAll(".dsecs").forEach((el) => (el.onchange = () => { const k = el.dataset.k; S[k].sec = el.value; S[k].mem = []; S[k].stu = ""; autoName("a"); autoName("b"); form(); }));
      view.querySelectorAll(".dname").forEach((el) => (el.oninput = () => { S[el.dataset.k].name = el.value; S[el.dataset.k].named = true; }));
      view.querySelectorAll(".dstu").forEach((el) => (el.onchange = () => { S[el.dataset.k].stu = el.value; form(); }));
      view.querySelectorAll(".dcnt").forEach((b) => (b.onclick = () => { S[b.dataset.k].cnt = +b.dataset.c; form(); }));
      view.querySelectorAll(".dmem button").forEach((b) => (b.onclick = () => { const x = S[b.dataset.k], m = b.textContent; x.mem = x.mem.includes(m) ? x.mem.filter((y) => y !== m) : x.mem.concat(m); form(); }));
      view.querySelectorAll(".drnd").forEach((b) => (b.onclick = async () => {
        const k = b.dataset.k, x = S[k], from = secOf(x.sec).filter((m) => !taken(k).includes(m)); if (!from.length) return;
        if (kind === "two") { const c = pick(from); await rollDice(from, c, "🎲 من يدخل التحدي؟"); x.stu = c; return form(); }
        const got = shuffle(from).slice(0, Math.min(x.cnt, from.length)); await rollDice(from, got.join("، "), "🎲 أعضاء " + (x.name || "الفريق")); x.mem = got; form();
      }));
      $("#go").onclick = () => {
        const nm = (k) => (kind === "two" ? S[k].stu : (S[k].name || "").trim()), a = nm("a"), b = nm("b");
        if (!a || !b || a === b) return ($("#msg").innerHTML = `<span class="err">${kind === "two" ? "اختر طالبين مختلفين." : "اكتب اسمين مختلفين للفريقين."}</span>`);
        if (!pool.length) return ($("#msg").innerHTML = '<span class="err">لا أسئلة في المواضيع المختارة.</span>');
        T.duelPrev = { kind, style, n, a: S.a, b: S.b }; saveJ(TK, T);
        const lbl = (k) => (R.length > 1 && S.a.sec !== S.b.sec ? "الشعبة " + S[k].sec : "");
        play({ a, b, la: lbl("a"), lb: lbl("b"), ma: kind === "groups" ? S.a.mem.slice() : [], mb: kind === "groups" ? S.b.mem.slice() : [], style, n, sa: 0, sb: 0, k: 0, used: [] });
      };
    }
    function play(G) {
      const byId = Object.fromEntries(bank.qs.map((q) => [q.id, q]));
      const nextQ = () => { const fresh = pool.filter((q) => !G.used.includes(q.id) && !T.used.includes(q.id)); const from = fresh.length ? fresh : pool.filter((q) => !G.used.includes(q.id)); const q = pick(from.length ? from : pool); G.used.push(q.id); T.used.push(q.id); return q.id; };
      let qid = nextQ(), turn = null, tried = [], show = false, clock = null, done = false;
      // في المجموعة: من يجيب من أعضائها؟ دورٌ على الأعضاء بترتيب عشوائي حتى يأخذ كلٌّ دوره
      const ord = { a: shuffle(G.ma || []), b: shuffle(G.mb || []) }, cnt = { a: 0, b: 0 }, who = {};
      const setTurn = (t) => { turn = t; if (t && ord[t].length && !who[t]) who[t] = ord[t][cnt[t]++ % ord[t].length]; };
      if (G.style === "turn") setTurn(G.k % 2 ? "b" : "a");
      FX.sting();
      function draw() {
        tdStop();
        const q = byId[qid], last = G.k === G.n - 1, pts = last ? 2 : 1, tot = G.sa + G.sb, pa = tot ? (100 * G.sa) / tot : 50, other = turn === "a" ? "b" : "a";
        const memH = (k) => `${G["l" + k] ? `<small class="dlab">${esc(G["l" + k])}</small>` : ""}${(G["m" + k] || []).length ? `<small class="dms">${G["m" + k].map((m) => `<i${who[k] === m && turn === k ? ' class="on"' : ""}>${esc(m)}</i>`).join("")}</small>` : ""}`;
        VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="duel"><div class="dbar"><div class="dt tA${turn === "a" ? " now" : ""}"><b>${esc(G.a)}</b>${memH("a")}<span>${fr(G.sa)}</span></div>
            <div class="dmid"><small>السؤال ${ar(G.k + 1)} من ${ar(G.n)}${last ? " · ⭐ بنقطتين" : ""}</small><div class="tug"><i style="width:${pa}%"></i></div>${T.tm && !done ? '<div class="tmr" id="tmr"></div>' : ""}</div>
            <div class="dt tB${turn === "b" ? " now" : ""}"><b>${esc(G.b)}</b>${memH("b")}<span>${fr(G.sb)}</span></div></div>
          ${qCard(q, bank, show)}
          <div id="dctl" class="dctl">${done ? `<button class="btn gold" id="nxq">${G.k + 1 >= G.n ? "🏁 النتيجة" : "▶ السؤال التالي"}</button>`
            : !turn ? `<p class="dask">من رفع يده أولاً؟</p><div class="dpick"><button class="tA" data-t="a">✋ ${esc(G.a)}</button><button class="tB" data-t="b">✋ ${esc(G.b)}</button></div><p class="center"><button class="btn ghost" id="nobody">لم يعرفها أحد</button></p>`
            : `<p class="dask">${tried.length ? "فرصة لـ" : "الجواب عند "}<b class="t${turn.toUpperCase()}">${esc(G[turn])}</b>${who[turn] ? ` · يجيب <b class="t${turn.toUpperCase()}">${esc(who[turn])}</b>` : ""}</p><div class="judge j3"><button class="full" data-v="1">✓ كامل (+${ar(pts)})</button><button class="half" data-v="0.5">½ نصف (+${fr(pts / 2)})</button><button class="none" data-v="0">✗ خطأ${tried.length ? "" : " (ينتقل السؤال)"}</button></div>`}</div>
          <div class="row0 mid"><button class="btn ghost" id="sh">${show ? "إخفاء الجواب" : "👁 إظهار الجواب"}</button>${done ? "" : '<button class="btn ghost" id="sw">🔁 سؤال آخر</button>'}<button class="btn ghost" id="qt">⏹ إنهاء التحدي</button>${fxBtn()}</div></div>`;
        fxWire();
        clock = thinkTimer($("#tmr"), T.tm);
        const finishQ = () => { done = true; show = true; draw(); };
        view.querySelectorAll(".dpick button").forEach((b) => (b.onclick = () => { setTurn(b.dataset.t); FX.help(); draw(); }));
        if ($("#nobody")) $("#nobody").onclick = () => { FX.wrong(); finishQ(); };
        view.querySelectorAll("#dctl .judge button").forEach((b) => (b.onclick = () => { const v = +b.dataset.v;
          if (v > 0) { G["s" + turn] += v * pts; v === 1 ? FX.clap() : FX.half(); finishQ(); }
          else { tried.push(turn); FX.wrong(); if (tried.length >= 2) finishQ(); else { setTurn(other); draw(); } } }));
        $("#sh").onclick = () => { show = !show; draw(); };
        if ($("#sw")) $("#sw").onclick = () => { qid = nextQ(); show = false; draw(); };
        $("#qt").onclick = () => end();
        if ($("#nxq")) $("#nxq").onclick = () => { G.k++; if (G.k >= G.n) return end(); qid = nextQ(); tried = []; show = false; done = false; for (const k in who) delete who[k]; turn = null; setTurn(G.style === "turn" ? (G.k % 2 ? "b" : "a") : null); FX.sting(); draw(); };
      }
      function end() {
        tdStop(); scrollTo(0, 0);
        (T.duels = T.duels || []).push({ a: G.a + (G.la ? " (" + G.la + ")" : ""), b: G.b + (G.lb ? " (" + G.lb + ")" : ""), sa: G.sa, sb: G.sb, n: G.k + (done ? 1 : 0), at: Date.now() }); saveJ(TK, T);
        const w = G.sa === G.sb ? null : G.sa > G.sb ? "a" : "b";
        VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="duel dend"><div class="card res"><div class="trophy">${w ? "🏆" : "🤝"}</div><h1 class="dwin">${w ? "الفائز: " + esc(G[w]) : "تعادل!"}</h1>
          <div class="dbar"><div class="dt tA${w === "a" ? " now" : ""}"><b>${esc(G.a)}</b><span>${fr(G.sa)}</span></div><div class="dmid"><small>النتيجة النهائية</small></div><div class="dt tB${w === "b" ? " now" : ""}"><b>${esc(G.b)}</b><span>${fr(G.sb)}</span></div></div>
          <p><button class="btn gold" id="again">🔁 تحدٍّ جديد</button> <a class="btn ghost" href="#/today">الطلاب</a> <a class="btn ghost" href="#/today/results">📊 النتائج</a></p></div></div>`;
        FX.bigClap(); confetti(180);
        $("#again").onclick = () => form();
      }
      draw();
    }
    form();
  }

  /* ---------- سُلَّم التحدي: عشر درجات تصعب، محطتا أمان، ثلاث مساعدات، موسيقى تتصاعد، و«جوابي نهائي» بتشويق قبل الكشف ---------- */
  // نقاط كل طول للسلم، ومحطتا الأمان عند ثلثه وثلثيه
  const LADS = { 5: [20, 50, 100, 250, 1000], 7: [10, 30, 60, 100, 250, 500, 1000], 10: [10, 20, 30, 50, 100, 150, 250, 400, 600, 1000], 15: [10, 20, 30, 50, 75, 100, 150, 200, 300, 400, 500, 600, 750, 850, 1000] };
  let LADDER = LADS[10], SAFE = [2, 5];
  const setLadder = (n) => { LADDER = LADS[n] || LADS[10]; const N = LADDER.length; SAFE = [Math.floor(N / 3) - 1, Math.floor((2 * N) / 3) - 1].filter((x, i, a) => x >= 0 && a.indexOf(x) === i); };
  const HARD = { "صح/خطأ": 0, "اختر": 0, "تعريف": 1, "ما الفائدة": 1, "علام يعتمد": 1, "ماذا يحصل": 2, "علل": 2, "قارن": 2, "وضّح": 2, "سؤال": 2, "ارسم": 3, "فكّر": 3, "نشاط": 3, "اشتق": 4 };
  function ladderSet(pool, used) { // الأسئلة مرتبة بالصعوبة (نوع السؤال وطول جوابه) ومقسومة عشرة أقسام: سؤال من كل قسم
    const txt = (h) => String(h || "").replace(/<[^>]+>/g, "").length;
    const s = pool.map((q) => ({ q, d: (HARD[q.tag] == null ? 2 : HARD[q.tag]) + Math.min(3, txt(q.a) / 350) + Math.random() * 0.6 })).sort((x, y) => x.d - y.d);
    const N = LADDER.length, bins = Array.from({ length: N }, (_, i) => s.slice(Math.floor((i * s.length) / N), Math.max(Math.floor(((i + 1) * s.length) / N), Math.floor((i * s.length) / N) + 1)).map((x) => x.q));
    return bins.map((b) => { const f = b.filter((q) => !used.includes(q.id)); return (f.length ? f : b.length ? b : pool).map((q) => q.id); });
  }
  function pageTodayLadder(T, bank, pool, sec) {
    tdStop();
    if (!pool.length) { VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p class="err">لا أسئلة في المواضيع المختارة.</p><a class="btn" href="#/today/setup">⚙️ تغيير</a>`; return; }
    const byId = Object.fromEntries(bank.qs.map((q) => [q.id, q]));
    let nL = T.ladN || 10; setLadder(nL);
    const safeTxt = () => SAFE.map((x) => "الدرجة " + ar(x + 1)).join(" و");
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="tbar"><div><h1>🏆 سُلَّم التحدي</h1><p class="mute">درجات تصعب كلما صعد الطالب، ومحطتا أمان لا ينزل تحتهما.</p></div><div class="row0"><a class="btn ghost" href="#/today">→ الطلاب</a>${fxBtn()}</div></div>
      <div class="card"><h2>عدد أسئلة السُّلَّم</h2><div class="chips" id="ln">${Object.keys(LADS).map((k) => `<button data-n="${k}">${ar(k)} ${+k > 10 ? "سؤالاً" : "أسئلة"}</button>`).join("")}</div><p class="small mute" id="lsafe"></p>
      <h2>من يصعد السُّلَّم؟</h2><div class="chips" id="lp">${sec.students.map((x) => `<button>${esc(x)}</button>`).join("")}</div>
      <p><button class="btn gold" id="lr">🎲 اختر بالنرد</button></p><p class="small mute">الجوائز نقاط، ولمن يبلغ القمة ما تحدده أنت. المساعدات: بدّل السؤال، اسأل صديقاً، رأي الصف (مرة واحدة لكل منها).</p></div>`;
    fxWire();
    const markN = () => { view.querySelectorAll("#ln button").forEach((b) => b.classList.toggle("on", +b.dataset.n === nL)); $("#lsafe").textContent = "محطتا الأمان: " + safeTxt() + "، والقمة " + ar(LADDER[LADDER.length - 1]) + " نقطة."; };
    markN(); $("#ln").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; nL = +b.dataset.n; setLadder(nL); T.ladN = nL; saveJ(TK, T); markN(); };
    const start = (who) => { const G = { who, k: 0, ids: ladderSet(pool, T.used), life: { sw: 1, fr: 1, cl: 1 } }; G.q = pick(G.ids[0]); T.used.push(G.q); saveJ(TK, T); play(G); };
    $("#lp").onclick = (e) => { const b = e.target.closest("button"); if (b) start(b.textContent); };
    $("#lr").onclick = async () => { if (!sec.students.length) return; const c = pick(sec.students); await rollDice(sec.students, c, "🎲 من يصعد السُّلَّم؟"); start(c); };
    function play(G) {
      let phase = "ask", show = false, extra = "", clock = null; // ask ← lock (تشويق) ← reveal ← (up | out)
      document.body.classList.add("stagebg");
      const offStage = () => { document.body.classList.remove("stagebg"); removeEventListener("hashchange", offStage); }; addEventListener("hashchange", offStage);
      function draw(fx) {
        tdStop(); scrollTo(0, 0);
        const q = byId[G.q], safeNow = SAFE.filter((s) => s < G.k).pop();
        VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="stage"><div class="lights"><i></i><i></i><i></i></div>
          <div class="lhead"><div><small>على السُّلَّم</small><b>${esc(G.who)}</b></div><div class="lpts"><small>رصيده</small><b>${ar(G.k ? LADDER[G.k - 1] : 0)}</b></div>${fxBtn()}<a class="btn ghost" href="#/today">→ الطلاب</a></div>
          <div class="lgrid"><ol class="ladder">${LADDER.map((p, i) => `<li class="${i === G.k ? "cur" : i < G.k ? "done" : ""}${SAFE.includes(i) ? " safe" : ""}"><span>${ar(i + 1)}</span><b>${ar(p)}</b>${SAFE.includes(i) ? "<em>🛡</em>" : ""}</li>`).reverse().join("")}</ol>
          <div class="lmain"><div class="lqhd"><span>${phase === "up" ? "✓ أحسنت! صعد إلى رصيد " + ar(LADDER[G.k - 1]) + " نقطة" : "سؤال الدرجة " + ar(G.k + 1) + " · " + ar(LADDER[G.k]) + " نقطة"}</span>${phase === "ask" && T.tm ? '<div class="tmr" id="tmr"></div>' : ""}</div>
            ${qCard(q, bank, show)}${extra}
            <div class="lctl">${phase === "ask" ? `<div class="lifes"><button id="l-sw" ${G.life.sw ? "" : "disabled"}><b>🔄</b>بدّل السؤال</button><button id="l-fr" ${G.life.fr ? "" : "disabled"}><b>📞</b>اسأل صديقاً</button><button id="l-cl" ${G.life.cl ? "" : "disabled"}><b>👥</b>رأي الصف</button></div>
                <button class="btn gold block lock" id="lock">🔒 جوابي نهائي</button><p class="center"><button class="btn ghost" id="quit">🏳 ينسحب ويأخذ ${ar(G.k ? LADDER[G.k - 1] : 0)} نقطة</button></p>`
              : phase === "lock" ? `<p class="lsus">… لحظة الحقيقة …</p>`
              : phase === "reveal" ? `<div class="judge"><button class="full" id="ok">✓ جوابه صحيح</button><button class="none" id="bad">✗ جوابه خطأ</button></div>`
              : `<button class="btn gold block" id="nxq">▶ إلى الدرجة ${ar(G.k + 1)}</button>`}</div></div></div></div>`;
        fxWire(); const fb = $("#fxm"); if (fb) fb.addEventListener("click", () => { if (FX.on() && phase === "ask") FX.music(G.k); });
        if (fx) fx();
        if (phase === "ask") {
          FX.music(G.k); clock = thinkTimer($("#tmr"), T.tm);
          $("#lock").onclick = () => { phase = "lock"; extra = ""; draw(() => FX.suspense()); setTimeout(() => { if (!/^#\/today\/ladder/.test(location.hash)) return; phase = "reveal"; show = true; draw(() => FX.stop()); }, 2600); };
          $("#quit").onclick = () => over(G.k ? LADDER[G.k - 1] : 0, "انسحب وأخذ رصيده");
          $("#l-sw").onclick = () => { G.life.sw = 0; const f = G.ids[G.k].filter((id) => id !== G.q); G.q = f.length ? pick(f) : pick(pool).id; T.used.push(G.q); saveJ(TK, T); extra = ""; draw(); };
          $("#l-fr").onclick = async () => { G.life.fr = 0; const from = sec.students.filter((x) => x !== G.who); if (!from.length) return draw(); const c = pick(from); FX.stop(); await rollDice(from, c, "📞 من يساعد " + G.who + "؟");
            extra = `<div class="lhelp">📞 صديقه <b>${esc(c)}</b> يساعده: <span class="tmr sm" id="ftm"></span></div>`; draw(); thinkTimer($("#ftm"), 20); };
          $("#l-cl").onclick = () => { G.life.cl = 0; extra = `<div class="lhelp lvote"><p>👥 ارفعوا أيديكم إن كنتم توافقون على جوابه، ثم اختر النسبة:</p><div class="vbtn">${[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((v) => `<button data-v="${v}">${ar(v)}٪</button>`).join("")}</div><div class="vbar"><i></i><b></b></div></div>`; draw();
            view.querySelector(".vbtn").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; const v = +b.dataset.v; view.querySelector(".vbar i").style.width = v + "%"; view.querySelector(".vbar b").textContent = ar(v) + "٪ يوافقون"; FX.up(); }; };
        }
        if (phase === "reveal") {
          $("#ok").onclick = () => { G.k++; if (G.k >= LADDER.length) return over(LADDER[LADDER.length - 1], "بلغ القمة! بطل السُّلَّم", true); phase = "up"; draw(() => { FX.win(); confetti(70); }); };
          $("#bad").onclick = () => { const s = SAFE.filter((x) => x < G.k).pop(); FX.lose(); setTimeout(() => over(s == null ? 0 : LADDER[s], s == null ? "توقف قبل أول محطة أمان" : "نزل إلى محطة الأمان"), 1200); };
        }
        if (phase === "up") $("#nxq").onclick = () => { G.q = pick(G.ids[G.k]); T.used.push(G.q); saveJ(TK, T); phase = "ask"; show = false; extra = ""; draw(() => FX.up()); };
      }
      function over(pts, why, top) {
        tdStop(); scrollTo(0, 0); (T.ladders = T.ladders || []).push({ who: G.who, step: G.k, of: LADDER.length, pts, at: Date.now() }); saveJ(TK, T);
        VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="stage"><div class="lights"><i></i><i></i><i></i></div><div class="card res lover"><div class="trophy">${top ? "👑" : pts ? "🏅" : "🌱"}</div><h1>${esc(G.who)}</h1><p class="lwhy">${esc(why)}</p><div class="big">${ar(pts)} نقطة</div><p class="mute">وصل إلى الدرجة ${ar(G.k)} من ${ar(LADDER.length)}</p>
          <p><button class="btn gold" id="again">🏆 متسابق جديد</button> <a class="btn ghost" href="#/today">الطلاب</a> <a class="btn ghost" href="#/today/results">📊 النتائج</a></p></div></div>`;
        if (top) { FX.bigClap(); confetti(220); } else if (pts) { FX.win(); confetti(60); } else FX.half();
        $("#again").onclick = () => { offStage(); live$(typeof my$ === "undefined" ? undefined : my$) && pageTodayLadder(T, bank, pool, sec); };
      }
      draw();
    }
  }

  function pageTodayResults(T, bank, sec) {
    const rows = sec.students.map((n) => ({ n, s: stat(T.res[n]), ab: T.res[n] && T.res[n].absent }));
    const asked = rows.filter((x) => x.s && x.s.done);
    const D = T.duels || [], L = T.ladders || [];
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="noprint"><p><a href="#/today">→ الطلاب</a></p></div><h1>نتائج أسئلة اليوم · الشعبة ${esc(sec.name)}</h1>
      <p class="mute">${new Date().toLocaleDateString("ar-IQ")} · ${chN(T.ch)} · سُئل ${ar(asked.length)} من ${ar(sec.students.length)} طالباً · ✓ كامل، ½ نصف جواب، 💡 بمساعدة، ✗ لم يعرف</p>
      <div class="tw"><table><tr><th>#</th><th>الطالب</th><th>الدرجة</th><th>الأسئلة</th></tr>${rows.map((x, i) => `<tr><td>${ar(i + 1)}</td><td>${esc(x.n)}</td><td>${x.ab ? "غائب" : x.s && x.s.done ? fr(x.s.ok) + " / " + ar(x.s.done) : "—"}</td><td class="small">${x.s && x.s.done ? T.res[x.n].set.map((id) => { const q = bank.qs.find((y) => y.id === id), m = T.res[x.n].marks[id], tm = (T.res[x.n].tm || {})[id];
        return grSym(m) + " " + esc(q ? q.q.slice(0, 60) : id) + (tm && T.tm && tm > T.tm ? ` <span class="late">⏱ ${ar(tm)} ث</span>` : ""); }).join("<br>") : ""}</td></tr>`).join("")}</table></div>
      ${D.length ? `<h2>⚔️ تحديات الفريقين</h2><div class="tw"><table><tr><th>المتنافسان</th><th>النتيجة</th><th>الفائز</th></tr>${D.map((d) => `<tr><td>${esc(d.a)} × ${esc(d.b)}</td><td>${fr(d.sa)} – ${fr(d.sb)}</td><td>${d.sa === d.sb ? "تعادل" : esc(d.sa > d.sb ? d.a : d.b)}</td></tr>`).join("")}</table></div>` : ""}
      ${L.length ? `<h2>🏆 سُلَّم التحدي</h2><div class="tw"><table><tr><th>الطالب</th><th>الدرجة التي بلغها</th><th>النقاط</th></tr>${L.map((d) => `<tr><td>${esc(d.who)}</td><td>${ar(d.step)} من ${ar(d.of || 10)}</td><td>${ar(d.pts)}</td></tr>`).join("")}</table></div>` : ""}
      <p class="noprint"><button class="btn" onclick="print()">🖨️ طباعة</button> <button class="btn ghost" id="clr">🗑️ مسح نتائج اليوم</button></p>`;
    $("#clr").onclick = () => { if (confirm("مسح نتائج هذه الشعبة لليوم؟")) { T.res = {}; T.used = []; T.duels = []; T.ladders = []; saveJ(TK, T); go("#/today"); } };
  }

  /* ------------------------- المسابقة المباشرة: غرفة حتى عشرة طلاب، كلٌّ من جهازه ------------------------- */
  // الخادم يملك الساعة والأسئلة والجواب (server/api.php room_*): الصفحة تسأله كل ثانية تقريباً عن حال الغرفة وتعرضها.
  // الدخول إلى الغرفة يحتاج حساباً (الاسم الثلاثي والمحافظة والمدرسة)، ومن يدخل من الرابط يُحسب لصاحبه (ref + src=room).
  const roomLink = (code) => GROW.link("room", "#/room/" + code);
  const roomChs = (chs) => (chs || []).length >= 9 ? "كل الفصول" : (chs || []).map((c) => chN(c)).join("، ");
  async function pageRoomNew() { const my$ = RSEQ;
    if (!A.room) { VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="card"><p>المسابقة المباشرة تعمل على المنصة في الإنترنت فقط.</p><a class="btn" href="#/train">التدريب</a></div>`; return; }
    const [idx, open] = await Promise.all([index(), A.chapters()]); const sel = new Set([open[0] || 1]); let n = 5, secs = 20;
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/train">→ التدريب</a></p><h1>مسابقة مباشرة ⚔️</h1>
      <p class="mute">أنشئ غرفة وأرسل رابطها لأصدقائك (حتى عشرة). تجيبون الأسئلة نفسها في الوقت نفسه، كلٌّ من مكانه، والأسرع يأخذ نقاطاً أكثر.</p>
      <h2>الفصل</h2><div class="chips" id="rch">${idx.filter((c) => open.includes(c.ch) && c.mcq).map((c) => `<button type="button" data-c="${c.ch}">${chN(c.ch)}<small>${esc(c.title)}</small></button>`).join("")}</div>
      <h2>عدد الأسئلة</h2><div class="chips" id="rn">${[5, 10].map((x) => `<button type="button" data-n="${x}">${ar(x)} أسئلة</button>`).join("")}</div>
      <h2>وقت كل سؤال</h2><div class="chips" id="rs">${[15, 20, 30].map((x) => `<button type="button" data-s="${x}">${ar(x)} ثانية</button>`).join("")}</div>
      <div id="rerr" class="err" hidden></div><button class="btn gold block" id="rnew" type="button" style="margin-top:14px">أنشئ الغرفة</button>`;
    const paint = () => { view.querySelectorAll("#rch button").forEach((b) => b.classList.toggle("on", sel.has(+b.dataset.c)));
      view.querySelectorAll("#rn button").forEach((b) => b.classList.toggle("on", +b.dataset.n === n)); view.querySelectorAll("#rs button").forEach((b) => b.classList.toggle("on", +b.dataset.s === secs)); };
    $("#rch").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; const c = +b.dataset.c; sel.has(c) ? sel.delete(c) : sel.add(c); paint(); };
    $("#rn").onclick = (e) => { const b = e.target.closest("button"); if (b) { n = +b.dataset.n; paint(); } };
    $("#rs").onclick = (e) => { const b = e.target.closest("button"); if (b) { secs = +b.dataset.s; paint(); } };
    paint();
    $("#rnew").onclick = async () => { const er = $("#rerr"); er.hidden = true; if (!sel.size) { er.textContent = "اختر فصلاً واحداً على الأقل"; er.hidden = false; return; }
      busy($("#rnew"), true); try { const v = await A.room.create({ chs: [...sel], n, secs }); go("#/room/" + v.code); } catch (x) { er.textContent = x.message; er.hidden = false; } finally { busy($("#rnew"), false); } };
  }
  async function pageRoom(code) { const my$ = RSEQ;
    const u = A.user();
    if (!A.room) return pageRoomNew();
    if (!u || u.kind === "guest") { // المسابقة لمن له حساب: يملأ الدخول السريع ثم يعود إلى الغرفة نفسها
      sessionStorage.setItem("afterLogin", "#/room/" + code); if (u) await A.signOut(); return go("#/login");
    }
    let V = null, key = "", stop = false, timer = 0, tick = 0, gotAt = 0, sending = false;
    const pollMs = () => (V && (V.phase === "q" || V.phase === "count") ? 1000 : 1500);
    const poll = async () => { if (stop) return; try { show(await A.room.get(code)); } catch (e) { if (e.status === 404) { stop = true; return fail(e.message); } } if (!stop) timer = setTimeout(poll, pollMs()); };
    const fail = (m) => { VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="card"><p>${esc(m)}</p><a class="btn" href="#/room">أنشئ غرفة جديدة</a> <a class="btn ghost" href="#/home">المنصة</a></div>`; };
    view._cleanup = () => { stop = true; clearTimeout(timer); clearInterval(tick); };
    const left = () => Math.max(0, V.left - (Date.now() - gotAt) / 1000);
    const board = (pts) => `<ol class="rboard">${V.players.map((p) => `<li class="${p.me ? "me" : ""}"><b>${esc(p.name)}</b><span class="small mute">${esc(p.school)}${p.late ? " · لعب لاحقاً" : ""}</span><span class="rsc">${pts && p.pts ? `<i>+${ar(p.pts)}</i> ` : ""}${ar(p.score)}</span></li>`).join("")}</ol>`;
    function show(v) {
      V = v; gotAt = Date.now();
      if (!v.joined) return drawJoin();
      if (v.next && v.phase === "done" && !show.moved) { show.moved = true; toast("بدأت مسابقة جديدة"); return go("#/room/" + v.next); }
      const k = v.phase + ":" + v.i; if (k !== key) { key = k; draw(); } else live();
    }
    function drawJoin() {
      if (key === "join") return; key = "join";
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="chl"><div class="lgos"><img class="lgo" src="dahr-256.png" alt="الدهر"><img class="lgo" src="umaraa-256.png" alt="مدارس الأمراء"></div>
        <h1>${esc(V.owner_name || "صديقك")} يدعوك لمسابقة فيزياء ⚔️</h1><p class="mute">${roomChs(V.chs)}، ${ar(V.n)} أسئلة، ${ar(V.secs)} ثانية لكل سؤال</p></div>
        <div class="card center">${V.full ? `<p class="err">الغرفة ممتلئة (عشرة طلاب).</p><a class="btn" href="#/room">أنشئ غرفتك</a>`
          : `<p>${V.state === "wait" ? "في الغرفة الآن " + ar(V.players) + (V.players === 1 ? " طالب" : " طلاب") : "بدأت المسابقة. ستجيب الأسئلة نفسها وحدك، وتدخل ترتيب الغرفة."}</p><button class="btn gold block" id="rjoin" type="button">ادخل المسابقة</button>`}</div>`;
      const j = $("#rjoin"); if (j) j.onclick = async () => { busy(j, true); try { key = ""; show(await A.room.join(code)); } catch (x) { toast(x.message); busy(j, false); } };
    }
    const head = () => `<div class="rhead"><span>${roomChs(V.chs)}</span><span>غرفة <b class="ltr">${ar(V.code)}</b></span></div>`;
    function draw() {
      clearInterval(tick);
      if (V.phase === "wait") {
        window.__roomLink = roomLink(V.code);
        VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `${head()}<div class="card center rwait"><p class="mute">رمز الغرفة</p><div class="rcode" id="rcode">${ar(V.code)}</div>
          <p class="small mute">${roomChs(V.chs)}، ${ar(V.n)} أسئلة، ${ar(V.secs)} ثانية لكل سؤال</p>
          <button class="btn gold block" id="rshare" type="button">أرسل رابط الغرفة لأصدقائك</button></div>
          <h2>في الغرفة <span id="rcnt"></span></h2><ul class="rpl" id="rpl"></ul>
          ${V.owner ? `<button class="btn block" id="rstart" type="button">ابدأ المسابقة</button><p class="small mute center" id="rhint"></p>` : `<p class="center mute">ينتظر الجميع أن يبدأ ${esc(V.owner_name)} المسابقة…</p>`}`;
        $("#rshare").onclick = () => GROW.shareRoom(V, roomLink(V.code));
        if ($("#rstart")) $("#rstart").onclick = async () => { const b = $("#rstart"); busy(b, true); try { key = ""; show(await A.room.start(code)); } catch (x) { toast(x.message); busy(b, false); } };
        return live();
      }
      if (V.phase === "count") { VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `${head()}<div class="card center rcount"><p>تبدأ المسابقة بعد</p><div class="rcode" id="rleft"></div><p class="small mute">${ar(V.n)} أسئلة، ${ar(V.secs)} ثانية لكل سؤال</p></div>`;
        tick = setInterval(live, 200); return live(); }
      if (V.phase === "q" || V.phase === "r") {
        const q = V.q, rev = V.phase === "r", my = V.my, order = q.o.map((t, k) => ({ t, k }));
        VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `${head()}<div class="rq"><div class="prog"><span>السؤال ${ar(V.i + 1)} من ${ar(V.n)}</span><span class="timer" id="rleft"></span></div>
          <div class="rbar"><i id="rbar"></i></div>
          <div class="card qc"${tcS("اختر")}><div class="q">${tagH("اختر")}${esc(q.q)}</div>${figHtml(q, "fig")}${optsH(q, order)}<div id="rafter"></div></div></div><div id="rbd"></div>`;
        const bs = view.querySelectorAll(".rq .opts button");
        bs.forEach((b) => { const k = +b.dataset.k; if (my && my.k === k) b.classList.add("pick");
          if (rev) { b.disabled = true; if (k === q.a) b.classList.add("ok"); else if (my && my.k === k) b.classList.add("no"); }
          else if (my) b.disabled = true;
          else b.onclick = async () => { if (sending) return; sending = true; bs.forEach((x) => (x.disabled = true)); b.classList.add("pick");
            try { const v = await A.room.answer(code, V.i, k); key = ""; show(v); } catch (x) { toast(x.message); } finally { sending = false; } }; });
        if (rev) { $("#rafter").innerHTML = `${my ? whyH(my.ok, q.why) : `<p class="vs">لم تُجب في الوقت ⏱</p>${whyH(false, q.why)}`}${my && my.ok ? `<p class="vs">+${ar(my.pts)} نقطة</p>` : ""}`;
          $("#rbd").innerHTML = `<h2>الترتيب</h2>${board(true)}`; }
        else $("#rbd").innerHTML = `<p class="small mute center" id="rdid"></p>`;
        tick = setInterval(live, 200); return live();
      }
      if (V.phase === "done") {
        const P = V.players, me = P.findIndex((p) => p.me), med = ["🥇", "🥈", "🥉"];
        VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `${head()}<div class="rpod">${[1, 0, 2].filter((k) => P[k]).map((k) => `<div class="pod p${k + 1}"><span class="md">${med[k]}</span><b>${esc(P[k].name)}</b><span class="small">${ar(P[k].score)}</span><i></i></div>`).join("")}</div>
          <p class="vs center">${me === 0 ? "أنت البطل! 🏆" : "ترتيبك " + ar(me + 1) + " من " + ar(P.length)}</p><p class="center mute">أجبت ${ar(P[me].ok)} من ${ar(V.n)} إجابة صحيحة، ومجموع نقاطك ${ar(P[me].score)}</p>
          ${board(false)}
          <button class="btn gold block" id="rshr" type="button">شارك النتيجة</button>
          <button class="btn block" id="ragain" type="button" style="margin-top:8px">إعادة المسابقة</button>
          <a class="btn ghost block" href="#/home" style="margin-top:8px">إلى المنصة</a>`;
        $("#rshr").onclick = () => GROW.shareRoomResult(V, roomLink(V.code));
        $("#ragain").onclick = async () => { const b = $("#ragain"); busy(b, true); try { const r = await A.room.again(code); show.moved = true; go("#/room/" + r.code); } catch (x) { toast(x.message); busy(b, false); } };
      }
    }
    function live() { // ما يتغير بلا إعادة رسم: العداد، وقائمة الغرفة، ومن أجاب
      if (!V) return;
      const l = $("#rleft"); if (l) l.textContent = ar(Math.ceil(left()));
      const bar = $("#rbar"); if (bar) bar.style.width = (V.phase === "q" ? (100 * left()) / V.secs : 0) + "%";
      const pl = $("#rpl"); if (pl) { pl.innerHTML = V.players.map((p) => `<li class="${p.me ? "me" : ""}"><b>${esc(p.name)}</b><span class="small mute">${esc(p.school)}</span></li>`).join(""); $("#rcnt").textContent = "(" + ar(V.players.length) + " من ١٠)";
        const h = $("#rhint"); if (h) h.textContent = V.players.length < 2 ? "تبدأ حين يدخل صديق واحد على الأقل" : ""; }
      const d = $("#rdid"); if (d) { const n = V.players.filter((p) => p.did).length; d.textContent = "أجاب " + ar(n) + " من " + ar(V.players.filter((p) => !p.late).length || 1); }
    }
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="card center"><p class="mute">لحظة…</p></div>`;
    poll();
  }

  /* ------------------------- التوجيه ------------------------- */
  /* ------------------------- «تحدَّ صديقك»: سؤال واحد يفتحه أي أحد ------------------------- */
  async function pageChallenge(data) { const my$ = RSEQ;
    let c = GROW.decode(data); const u = A.user();
    const bad = (msg) => { VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="card"><p>${msg}</p><a class="btn" href="#/home">ادخل كنز الفيزياء</a></div>`; };
    if (!c) return bad("الرابط غير مكتمل. اطلب من صديقك أن يرسله مرة أخرى.");
    if (c.short) { // رابط قصير: السؤال يُقرأ من محتوى الفصل ببصمة نصه (فإن عُدّل السؤال بعد إرسال الرابط لم يُعثر عليه)
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="card center"><p class="mute">لحظة…</p></div>`;
      let q = null; try { q = ((await A.content(c.ch)).mcq || []).find((x) => GROW.qhash(x.q) === c.h); } catch (e) {}
      if (!q) return bad("هذا السؤال تغيّر بعد إرسال التحدي. ادخل المنصة وجرّب أسئلة الفصل، ثم تحدَّ صديقك بسؤال جديد.");
      c = { q: q.q, o: q.o, a: q.a, why: q.why || "", n: c.n, r: c.r, ch: c.ch, fig: q.fig || [], _c: c.ch };
    }
    const order = optOrder(c, true); // بترتيب بطاقة التحدي: الحرف الذي رآه الصديق على البطاقة هو حرف الخيار نفسه هنا
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="chl"><div class="lgos"><img class="lgo" src="dahr-256.png" alt="الدهر"><img class="lgo" src="umaraa-256.png" alt="مدارس الأمراء"></div>
      <h1>${c.n ? esc(c.n) + " يتحداك! ⚔️" : "تحدٍّ في الفيزياء ⚔️"}</h1><p class="mute">${c.ch ? "سؤال من " + chN(c.ch) + " · " : ""}السادس العلمي</p></div>
      <div class="card qc"${tcS("اختر")}><div class="q">${tagH("اختر")}${esc(c.q)}</div>${figHtml(c, "fig")}${optsH(c, order)}<div id="after"></div></div>`;
    view.querySelectorAll(".opts button").forEach((b) => (b.onclick = () => {
      const ok = +b.dataset.k === c.a;
      view.querySelectorAll(".opts button").forEach((x) => { x.disabled = true; if (+x.dataset.k === c.a) x.classList.add("ok"); }); if (!ok) b.classList.add("no");
      const who = c.n || "صديقك", vs = ok && c.r ? "تعادل! أنت و" + esc(who) + " أجبتما صح 🤝" : ok ? "فزت عليه! " + esc(who) + " لم يعرفها 🏆" : c.r ? esc(who) + " أجاب صح هذه المرة… ردّ عليه بتحدٍّ 😉" : "ولا " + esc(who) + " عرفها! تعلّماها معاً";
      $("#after").innerHTML = `${whyH(ok, c.why)}<p class="vs">${vs}</p>
        ${u ? `<button class="btn block" id="back1" type="button">⚔️ تحدَّ صديقاً آخر بالسؤال نفسه</button><a class="btn ghost block" href="#/home" style="margin-top:8px">إلى المنصة</a>`
            : `<a class="btn gold block" href="#/login">ادخل المنصة مجاناً وتدرّب على مئات الأسئلة</a><p class="small mute center">شرح تفاعلي، مختبرات، واختبارات لكل فصول السادس العلمي · أ. عبد الحسن الدهر</p>`}`;
      if ($("#back1")) $("#back1").onclick = () => GROW.challenge({ q: c.q, o: c.o, a: c.a, why: c.why, fig: c.fig, _c: c._c }, c.ch, ok);
    }));
  }

  /* ------------------------- الحفظ في الهاتف ------------------------- */
  // sw.js يحفظ ملفات المنصة والملزمة في ذاكرة التطبيق مشفّرة بمفتاح حساب الطالب، فتفتح فوراً وبلا إنترنت (الإنترنت الضعيف).
  // هنا: تسجيل sw.js، وجلب المفتاح من الخادم مرة لكل حساب وحفظه مفتاحاً لا يُستخرج، ومسح المفتاح والملفات عند الخروج أو تغيّر الحساب.
  // الزائر ونسخة الصف بلا حفظ. الفحوص: tools/tests/offline.test.js
  const OFF = !!(A.ckey && "serviceWorker" in navigator && window.indexedDB && window.crypto && crypto.subtle && /^https?:$/.test(location.protocol));
  const offDb = () => new Promise((ok, no) => { const r = indexedDB.open("kanz-off", 1); r.onupgradeneeded = () => r.result.createObjectStore("k"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const offTx = async (fn) => { const db = await offDb(); try { return await new Promise((ok, no) => { const t = db.transaction("k", "readwrite"), q = fn(t.objectStore("k")); t.oncomplete = () => ok(q && q.result); t.onerror = () => no(t.error); }); } finally { db.close(); } };
  const offTell = () => { try { navigator.serviceWorker.controller && navigator.serviceWorker.controller.postMessage({ t: "key" }); } catch (e) {} };
  async function offClear() {
    if (!OFF) return; offUid = null;
    try { await offTx((s) => s.delete("key")); } catch (e) {} offTell();
    try { await caches.delete("kanz-enc"); await caches.delete("malzama-v7"); } catch (e) {}
  }
  let offUid = null, offBusy = false;
  async function offSync() {
    if (!OFF || offBusy) return; const u = A.user(), id = u && u.kind !== "guest" ? String(u.id) : null;
    if (id && id === offUid) return; offBusy = true;
    try {
      navigator.serviceWorker.register("sw.js", { scope: "./" }).catch(() => {});
      const cur = await offTx((s) => s.get("key")).catch(() => null);
      if (!id) { if (cur) await offClear(); return; }
      if (cur && cur.uid !== id) await offClear();
      if (!cur || cur.uid !== id) {
        const j = await A.ckey(); const raw = Uint8Array.from(atob(j.k), (ch) => ch.charCodeAt(0));
        const key = await crypto.subtle.importKey("raw", raw, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
        await offTx((s) => s.put({ uid: id, key }, "key")); offTell();
        if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
      }
      offUid = id; window.__kanzOff = "ready";
    } catch (e) {} finally { offBusy = false; }
  }
  if (OFF) { const so = A.signOut; A.signOut = async function (...a) { await offClear(); return so.apply(A, a); }; }

  /* ------------------------- التحديث التلقائي ------------------------- */
  // كل نشر يكتب بصمة جديدة في index.html وver.json (tools/stamp.js). الصفحة تسأل الخادم عن بصمته، فإن اختلفت عن بصمتها
  // (ملفات قديمة حفظها المتصفح، أو صفحة تُركت مفتوحة) تُعاد الصفحة وحدها، مرة واحدة لكل نسخة، وفي لحظة لا يضيع فيها شيء:
  // عند فتح المنصة قبل أن يلمسها الطالب، أو عند أول انتقال بين الصفحات. فلا تُقطع جولة أسئلة ولا امتحان.
  let updV = "", updAt = 0, touched = false;
  ["pointerdown", "keydown"].forEach((ev) => addEventListener(ev, () => { touched = true; }, { capture: true, passive: true }));
  async function updCheck() { // يسأل عن بصمة الخادم (مرة كل خمس دقائق على الأكثر)
    const now = Date.now(); if (!KV || !/^https?:$/.test(location.protocol) || now - updAt < 5 * 60e3) return; updAt = now;
    try { const r = await fetch("ver.json?t=" + now, { cache: "no-store" }); if (!r.ok) return; const v = String((await r.json()).v || ""); if (/^[\w.-]{1,40}$/.test(v) && v !== KV) updV = v; } catch (e) {}
  }
  function updApply() { // يعيد تحميل الصفحة إن وُجدت نسخة أحدث لم نحاول الانتقال إليها بعد (المحاولة مرة واحدة حتى لا تدور الصفحة)
    try { if (!updV || sessionStorage.getItem("kanz-upd") === updV) return false; sessionStorage.setItem("kanz-upd", updV); } catch (e) { return false; }
    location.reload(); return true;
  }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") updCheck(); });

  // دخول مباشر من نظام الأمراء: ?sso=<تصريح موقَّع>. يُحذف التصريح من العنوان فوراً
  let ssoT = (location.search.match(/[?&]sso=([^&#]+)/) || [])[1] || "";
  const viaSso = !!ssoT; // الدخول بالتصريح جارٍ: لا تُعاد الصفحة قبل أن يكتمل (التصريح يُستعمل مرة واحدة)
  if (ssoT) history.replaceState(null, "", location.pathname + location.search.replace(/([?&])sso=[^&#]*&?/, "$1").replace(/[?&]$/, "") + location.hash);
  /* ------------------------- الإشعارات ------------------------- */
  // الخطوة الثالثة بعد التثبيت والتسجيل. المتصفح يشترط أن يضغط الطالب «سماح» بنفسه مرة واحدة (بطاقة «فعّل الإشعارات» في الرئيسية)،
  // وبعدها يتجدد الاشتراك تلقائياً عند كل فتح، فتصله إشعارات الأستاذ والواجبات الجديدة لشعبته. آيفون: بعد تثبيت التطبيق فقط.
  // الخادم: push_key/push_sub (server/api.php)، والعرض في sw.js. الفحوص: tools/tests/push.test.js
  const PUSH = !!(A.pushSub && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window && window.isSecureContext);
  const pushWho = () => { const u = A.user(); return u && u.kind !== "guest" && u.kind !== "teacher" ? u : null; };
  let pushDone = null, pushKeyB = null;
  async function pushSubscribe() {
    const reg = await navigator.serviceWorker.register("sw.js", { scope: "./" }).then(() => navigator.serviceWorker.ready);
    let sub = await reg.pushManager.getSubscription();
    if (!sub) { if (!pushKeyB) { const k = (await A.pushKey()).key.replace(/-/g, "+").replace(/_/g, "/"); pushKeyB = Uint8Array.from(atob(k + "===".slice((k.length + 3) % 4)), (c) => c.charCodeAt(0)); }
      sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: pushKeyB }); }
    const j = sub.toJSON(); await A.pushSub({ endpoint: j.endpoint, keys: j.keys }); return true;
  }
  function pushAuto() { // بعد السماح: اشتراك صامت مرة لكل حساب في كل فتح
    const u = pushWho(); if (!PUSH || !u || Notification.permission !== "granted" || pushDone === String(u.id)) return;
    pushDone = String(u.id); pushSubscribe().catch(() => { pushDone = null; });
  }
  const notHome = () => { if (!PUSH || !pushWho() || Notification.permission !== "default") return "";
    const ios = isIOS() && !standalone();
    return `<div class="task notb" id="notb" role="button" tabindex="0">${IC.bell}<div><small>${ios ? "ثبّت التطبيق أولاً، ثم فعّلها من داخله" : "لتصلك الواجبات الجديدة وتنبيهات الأستاذ"}</small><b>فعّل الإشعارات</b></div><span class="go">${ios ? "ثبّت" : "فعّل"}</span></div>`; };
  async function pushOn() {
    if (isIOS() && !standalone()) return install();
    let p = Notification.permission; try { if (p === "default") p = await Notification.requestPermission(); } catch (e) {}
    if (p !== "granted") { toast(p === "denied" ? "الإشعارات مرفوضة: فعّلها من إعدادات الهاتف لهذا التطبيق" : "لم تُفعّل الإشعارات"); if (p === "denied") document.querySelectorAll("#notb").forEach((x) => x.remove()); return; }
    try { await pushSubscribe(); pushDone = String(pushWho().id); document.querySelectorAll("#notb").forEach((x) => x.remove()); toast("فُعّلت الإشعارات ✓"); }
    catch (e) { toast("تعذّر تفعيل الإشعارات، جرّب مرة أخرى"); }
  }
  function bindNot() { const b = $("#notb"); if (!b) return; b.onclick = pushOn; b.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pushOn(); } }; }

  /* ------------------------- لوحة التحكم ------------------------- */
  // أقسام لوحة الأستاذ: نظرة عامة (#/teacher)، الطلاب (#/admin/users)، الإعدادات (#/admin/site)، وروابط الصفوف والأوراق وأسئلة اليوم.
  // الخادم: site، site_put، u_info، u_admin. الفحوص: tools/tests/admin.test.js
  function admNav(cur) {
    const L = [["teacher", "#/teacher", "نظرة عامة"], ["users", "#/admin/users", "الطلاب"], ["site", "#/admin/site", "الإعدادات"]];
    if (canClass()) L.push(["class", "#/class", "صفوفي"]);
    if (A.paperList) L.push(["papers", "#/papers", "أوراق الامتحانات"]);
    L.push(["today", "#/today", "أسئلة اليوم"]);
    return `<nav class="adm">${L.map(([k, h, t]) => `<a href="${h}"${k === cur ? ' class="on" aria-current="page"' : ""}>${t}</a>`).join("")}</nav>`;
  }
  async function pageAdmin(sub, arg) { const my$ = RSEQ;
    const u = A.user(); if (u.kind !== "teacher") return go("#/home");
    if (!A.sitePut) { VW$(my$).innerHTML = `<h1>لوحة التحكم</h1>${admNav(sub)}<div class="card"><p class="mute">لوحة التحكم تعمل على الموقع (مع الخادم).</p></div>`; return; }
    if (sub === "site") return pageAdminSite(my$);
    return pageAdminUsers(my$, arg);
  }
  async function pageAdminSite(my$) {
    const s = (await siteP(true)) || {}, T = Object.assign({}, C.teacher, s.teacher || {}), L = Object.assign({}, (C.teacher || {}).links, (s.teacher || {}).links), ann = s.ann || {};
    const f = (id, lab, v, ph, ltr) => `<label>${lab}<input id="${id}" value="${esc(v || "")}"${ph ? ` placeholder="${esc(ph)}"` : ""}${ltr ? ' class="ltr" dir="ltr"' : ""}></label>`;
    VW$(my$).innerHTML = `<h1>لوحة التحكم</h1>${admNav("site")}<form id="siteF" class="admf">
      <h2>تعريفك في صفحة «عن الأستاذ»</h2><div class="card">${f("s_name", "الاسم", T.name)}${f("s_title", "الصفة", T.title)}
        <label>نبذة<textarea id="s_bio" rows="3" maxlength="600">${esc(T.bio || "")}</textarea></label></div>
      <h2>حساباتك</h2><div class="card"><p class="small mute">اكتب ما عندك فقط، والفارغ لا يظهر للطلاب. يكفي اسم الحساب (مثل @dahr) أو الرابط كاملاً، ورقم واتساب كما تكتبه.</p>
        ${SOC.map(([k, n]) => f("s_" + k, n, L[k], k === "whatsapp" ? "07xxxxxxxxx" : "@", true)).join("")}</div>
      <h2>إعلان في رئيسية الطلاب</h2><div class="card"><label>نص الإعلان<textarea id="s_ann" rows="2" maxlength="300" placeholder="مثلاً: امتحان الفصل الثالث يوم الأحد">${esc(ann.text || "")}</textarea></label>
        ${f("s_annl", "رابط عند لمسه (اختياري)", ann.link, "#/exams أو https://…", true)}<p class="small mute">اترك النص فارغاً لإزالة الإعلان.</p></div>
      <h2>الامتحان الوزاري والتسجيل</h2><div class="card"><label>موعد الامتحان الوزاري (للعدّ التنازلي في الرئيسية)<input id="s_exam" type="date" value="${esc(s.examDate || C.examDate || "")}" class="ltr"></label>
        <label class="tgl"><input type="checkbox" id="s_signup" class="tg"${s.signup === "closed" ? "" : " checked"}> التسجيل مفتوح للطلاب الجدد</label>
        <p class="small mute">إن أغلقته، يدخل من عنده حساب، ولا يُنشأ حساب جديد.</p></div>
      <button class="btn gold block" id="siteGo" type="submit">احفظ الإعدادات</button><p class="small center" id="siteR" aria-live="polite"></p></form>`;
    $("#siteF").onsubmit = async (e) => { e.preventDefault(); const b = $("#siteGo"); busy(b, true);
      const links = {}; SOC.forEach(([k]) => { links[k] = $("#s_" + k).value.trim(); });
      try { await A.sitePut({ teacher: { name: $("#s_name").value.trim(), title: $("#s_title").value.trim(), bio: $("#s_bio").value.trim(), links },
          ann: { text: $("#s_ann").value.trim(), link: $("#s_annl").value.trim() }, examDate: $("#s_exam").value, signup: $("#s_signup").checked ? "open" : "closed" });
        await siteP(true); $("#siteR").textContent = "حُفظت الإعدادات ✓ وتظهر للطلاب الآن"; toast("حُفظت ✓"); }
      catch (x) { $("#siteR").textContent = x.message; toast(x.message); } finally { busy(b, false); } };
  }
  async function pageAdminUsers(my$, open) {
    let rows = await A.teacherOverview().catch((e) => { toast(e.message); return []; });
    const dt = (x) => (x ? new Date(String(x).replace(" ", "T") + "Z").toLocaleDateString("ar-IQ") : "—");
    VW$(my$).innerHTML = `<h1>لوحة التحكم</h1>${admNav("users")}<h2 class="admh">الطلاب</h2>
      <div class="card"><input id="uq" type="search" placeholder="ابحث بالاسم أو المدرسة أو المحافظة أو الهاتف"><p class="small mute" id="ucnt"></p><div id="ul" class="ul"></div></div><div id="ud"></div>`;
    const draw = () => { const q = $("#uq").value.trim(), l = rows.filter((r) => !q || [r.name, r.school, r.gov, r.area, r.phone, r.section].some((x) => (x || "").includes(q)));
      $("#ucnt").textContent = ar(l.length) + " من " + ar(rows.length) + " طالباً";
      $("#ul").innerHTML = l.slice(0, 300).map((r) => `<button class="ur" type="button" data-id="${esc(r.id)}"><b>${esc(r.name)}</b><span class="small mute">${esc([r.school, r.gov, r.section].filter(Boolean).join("، ") || "—")}</span><span class="small">${r.attempts ? ar(r.attempts) + " اختبار، " + (r.avg_pct == null ? "" : ar(r.avg_pct) + "٪") : "لم يختبر بعد"}</span></button>`).join("") || '<p class="mute">لا طلاب بهذا البحث.</p>';
      $("#ul").querySelectorAll(".ur").forEach((b) => (b.onclick = () => openU(+b.dataset.id))); };
    const openU = async (id) => {
      let inf; try { inf = await A.uInfo(id); } catch (x) { return toast(x.message); }
      const x = inf.user, kinds = { quiz: "اختبار", exam: "امتحان", prob: "مسألة", placement: "تحديد المستوى" };
      $("#ud").innerHTML = `<div class="card ud"><h2 style="margin-top:0">${esc(x.name)}${x.blocked ? ' <span class="nb">موقوف</span>' : ""}</h2>
        <p class="small">${esc([x.school, x.gov, x.area, x.section].filter(Boolean).join("، "))}</p>
        <p class="small mute">${x.phone ? "الهاتف " + esc(x.phone) + "، " : x.student_no ? "طالب الأمراء، " : ""}سجّل ${dt(x.created_at)}، آخر ظهور ${dt(x.last_at)}، ${ar(inf.devices)} جهاز داخل الآن${x.ref_name ? "، دعاه " + esc(x.ref_name) : ""}${x.invited ? "، دعا " + ar(x.invited) : ""}</p>
        <div class="acts">${x.blocked ? '<button class="btn" data-op="unblock" type="button">أعد الحساب</button>' : '<button class="btn ghost" data-op="block" type="button">أوقف الحساب</button>'}
          ${x.phone ? '<button class="btn ghost" data-op="pin" type="button">رمز سري جديد</button>' : ""}<button class="btn ghost danger" data-op="del" type="button">احذف الحساب</button></div><p id="upin"></p>
        <h3>آخر المحاولات</h3>${inf.attempts.length ? `<div class="tw"><table><tr><th>النوع</th><th>الفصل</th><th>الدرجة</th><th>التاريخ</th></tr>${inf.attempts.map((a) => `<tr><td>${esc(kinds[a.kind] || a.kind)}</td><td>${a.chapter ? ar(a.chapter) : "—"}</td><td>${ar(a.score)} / ${ar(a.total)}</td><td>${dt(a.created_at)}</td></tr>`).join("")}</table></div>` : '<p class="mute small">لا محاولات بعد.</p>'}</div>`;
      $("#ud").scrollIntoView({ block: "nearest" });
      const ask = { block: "إيقاف الحساب يخرج الطالب من كل أجهزته ويمنعه من الدخول حتى تعيده. أتوقفه؟", del: "حذف الحساب نهائي: تُحذف درجاته ورسائله ولا تعود. أتحذفه؟", pin: "سيُنشأ رمز سري جديد ويخرج الطالب من أجهزته، فتعطيه الرمز ليدخل به. أكمل؟" };
      $("#ud").querySelectorAll("[data-op]").forEach((b) => (b.onclick = async () => { const op = b.dataset.op; if (ask[op] && !confirm(ask[op])) return; busy(b, true);
        try { const r = await A.uAdmin(id, op);
          if (op === "del") { rows = rows.filter((y) => +y.id !== id); $("#ud").innerHTML = ""; draw(); return toast("حُذف الحساب"); }
          if (op === "pin") { await openU(id); $("#upin").innerHTML = `<b class="pinok">الرمز السري الجديد: <span class="ltr">${esc(r.pin)}</span></b><br><span class="small mute">أعطه للطالب ليدخل برقم هاتفه وهذا الرمز.</span>`; return; }
          await openU(id); toast(op === "block" ? "أُوقف الحساب" : "أُعيد الحساب"); }
        catch (e2) { toast(e2.message); busy(b, false); } }));
    };
    $("#uq").oninput = draw; draw(); if (open) openU(+open);
  }

  /* ------------------------- عن الأستاذ ------------------------- */
  // تعريف الأستاذ وحساباته (config.js teacher)، وصندوق «راسل الأستاذ» (الخادم: msg_send/msg_mine). الفحوص: tools/tests/contact.test.js
  const SOC = [["whatsapp", "واتساب", (v) => "https://wa.me/" + v.replace(/\D/g, "").replace(/^00/, "").replace(/^0(7\d{9})$/, "964$1")] /* رقم عراقي 07… يصير 9647… كما يطلبه واتساب */, ["telegram", "تيليكرام", (v) => "https://t.me/" + v.replace(/^@/, "")],
    ["instagram", "إنستغرام", (v) => "https://instagram.com/" + v.replace(/^@/, "")], ["tiktok", "تيك توك", (v) => "https://www.tiktok.com/@" + v.replace(/^@/, "")],
    ["facebook", "فيسبوك", (v) => "https://facebook.com/" + v.replace(/^@/, "")], ["youtube", "يوتيوب", (v) => "https://youtube.com/" + (v.startsWith("@") ? v : "@" + v)]];
  async function pageAbout() { const my$ = RSEQ;
    await siteP();
    const T = C.teacher || {}, L = T.links || {}, u = A.user(), canMsg = !!(A.msgSend && u && u.kind !== "guest" && u.kind !== "teacher");
    const soc = SOC.filter(([k]) => (L[k] || "").trim()).map(([k, n, f]) => `<a class="soc s-${k}" href="${esc(/^https?:/.test(L[k]) ? L[k] : f(L[k].trim()))}" target="_blank" rel="noopener">${n}</a>`).join("");
    VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<p><a href="#/home">→ الرئيسية</a></p><div id="about"><div class="card abt"><img src="dahr-256.png" alt="" class="abimg"><div><h1>${esc(T.name || "أ. عبد الحسن الدهر")}</h1>
        <p class="mute">${esc(T.title || "")}</p><p>${esc(T.bio || "")}</p></div></div>
      ${soc ? `<h2>تابعني</h2><div class="soc-l" id="soc">${soc}</div>` : '<div id="soc"></div>'}
      <h2>راسل الأستاذ</h2><div class="card">${canMsg ? `<div id="msgs" class="thr"></div>
        <label>رسالتك<textarea id="msgT" rows="3" maxlength="1000" placeholder="اكتب سؤالك أو ملاحظتك"></textarea></label><button class="btn gold block" id="msgGo">أرسل</button>
        <p class="small mute">الرسائل بينك وبين الأستاذ وحده. يصلك رده هنا${PUSH ? "، وبإشعار إن فعّلت الإشعارات" : ""}.</p>`
        : `<p class="mute">${u && u.kind === "teacher" ? "رسائل الطلاب في لوحة الأستاذ." : "سجّل دخولك لتراسل الأستاذ."}</p>`}</div></div>`;
    if (!canMsg) return;
    const draw = (l) => { $("#msgs").innerHTML = l.length ? l.map((m) => `<div class="m ${m.mine ? "s" : "t"}"><p>${esc(m.body)}</p><small>${m.mine ? "أنت" : "الأستاذ"}، ${esc(String(m.at).slice(0, 16))}</small></div>`).join("") : '<p class="small mute">لا رسائل بعد.</p>'; };
    try { draw(await A.msgMine()); } catch (e) { $("#msgs").innerHTML = `<p class="err">${esc(e.message)}</p>`; }
    $("#msgGo").onclick = async (e) => { const t = $("#msgT").value.trim(); if (!t) return toast("اكتب رسالتك"); busy(e.currentTarget, true);
      try { const r = await A.msgSend(t); draw(r.msgs); $("#msgT").value = ""; toast("أُرسلت ✓"); } catch (x) { toast(x.message); } finally { busy(e.currentTarget, false); } };
  }

  async function route(force) {
    const my = ++RSEQ;
    if (ssoT && A.sso) { const t = decodeURIComponent(ssoT); ssoT = "";
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="card center"><p>جارٍ الدخول بحسابك في مدارس الأمراء…</p></div>`;
      try { if (A.user()) await A.signOut(); await A.sso(t); sessionStorage.removeItem("afterLogin"); if (!/^#\/(c|room|home|quiz|ch|topic|practice|prob|lab|path|train|exams|me)\b/.test(location.hash)) location.hash = "#/home"; }
      catch (e) { VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="card"><p class="err">${esc(e.message)}</p><a class="btn" href="#/login">الدخول برقم الهاتف</a></div>`; return; } }
    if (!force && updApply()) return; // نسخة أحدث على الخادم: هذه لحظة انتقال، فتُعاد الصفحة بها
    updCheck(); offSync(); pushAuto();
    if (view._cleanup) { view._cleanup(); view._cleanup = null; }
    document.querySelectorAll(".figbox").forEach((x) => x.click()); // الرسم المكبّر لا يبقى فوق صفحة أخرى
    const h = location.hash || "#/";
    const parts = h.slice(2).split("?")[0].split("/");
    const u = A.user();
    header();
    const pub = ["login", "school", "public", "setup", "guest", ""];
    if (parts[0] === "c") { nav(u ? "train" : null); return pageChallenge(parts[1] || ""); }
    if (!u && !pub.includes(parts[0])) { if (parts[0] === "activate" || (parts[0] === "room" && parts[1])) sessionStorage.setItem("afterLogin", h); return go("#/login"); }
    if (u && pub.includes(parts[0])) return go(SOLO ? SOLOHOME : "#/home");
    if (SOLO && u && !SOLOOK.includes(parts[0])) return go(SOLOHOME);
    if (u) await pullProg();
    if (my !== RSEQ) return; // انتقل الطالب إلى صفحة أخرى أثناء الانتظار
    window.scrollTo(0, 0);
    if (!SOLO) nav(u ? NAVOF[parts[0]] || "home" : null);
    view.style.animation = "none"; void view.offsetWidth; view.style.animation = "";
    const P1 = decodeURIComponent(parts[1] || ""), P2 = decodeURIComponent(parts[2] || "");
    try {
      switch (parts[0]) {
        case "": case "login": return pageLogin();
        case "school": return pageSchool();
        case "public": return pagePublic();
        case "setup": return pageSetup();
        case "guest": return pageGuest();
        case "home": { const pp = prog(), uu = A.user();
          if (A.mode !== "classroom" && uu.kind !== "teacher" && uu.kind !== "guest" && !pp.place && pp.placeSkip !== day()) return go("#/placement");
          return await pageHome(); }
        case "path": return await pagePath();
        case "hwpath": return await pageHwPath(+parts[1] || 0);
        case "ch": return await pageChapter(+parts[1]);
        case "topic": return await pageTopic(+parts[1], P2);
        case "practice": return await pagePractice(P1, P2);
        case "lab": return await pageLab(P1);
        case "train": return await pageTrain();
        case "wz": return await pageWz(parts[1], P2, parts[3], parts[4]);
        case "problems": return await pageProblems();
        case "prob": return await pageProb(+parts[1], P2, decodeURIComponent(parts[3] || ""));
        case "exams": return await pageExams();
        case "me": return await pageMe();
        case "quiz": return await pageQuiz(P1, parts[2]);
        case "placement": return await pagePlacement();
        case "exam": return await pageExamSetup(parts[1], parts[2]);
        case "about": return await pageAbout();
        case "paper": return await pagePaper();
        case "papers": return await pagePapers(parts[1]);
        case "marking": return await pageMarking(parts[1]);
        case "activate": return await pageActivate();
        case "teacher": return await pageTeacher();
        case "admin": return await pageAdmin(parts[1], parts[2]);
        case "today": return await pageToday(parts[1], parts[2]);
        case "class": return await pageClass(parts[1], P2);
        case "reach": return await pageReach(parts[1], P2);
        case "update": return await pageUpdate();
        case "room": return parts[1] ? await pageRoom(parts[1]) : await pageRoomNew();
        default: return go("#/home");
      }
    } catch (e) {
      if (e === STALE || my !== RSEQ) return; // صفحة قديمة تأخرت: لا تكتب فوق الصفحة الحالية
      if (/الجلسة/.test(e.message)) { await A.signOut(); return go("#/login"); }
      VW$(typeof my$ === "undefined" ? undefined : my$).innerHTML = `<div class="card"><p class="err">${esc(e.message)}</p><button class="btn" onclick="location.reload()">إعادة المحاولة</button></div>`;
    }
  }
  addEventListener("hashchange", () => route());
  updCheck().then(() => { if (!touched && !viaSso) updApply(); }); // عند الفتح: إن كانت الصفحة قديمة ولم يلمسها الطالب بعد أُعيدت فوراً
  route();
})();
