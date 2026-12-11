// واجهة منصة الفيزياء: صفحات بسيطة تتبدل بعنوان # في الرابط
(function () {
  const A = window.API, C = window.PLATFORM_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const view = $("#view");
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

  function header() {
    const u = A.user();
    $("#demo").hidden = A.mode !== "demo";
    if (A.mode === "classroom") { $("#who").innerHTML = '<span class="small">نسخة الصف · تعمل بدون إنترنت</span>'; return; }
    $("#who").innerHTML = u ? esc(u.kind === "teacher" ? "الأستاذ" : u.name.split(" ")[0]) + ' <button id="out">خروج</button>' : "";
    const o = $("#out"); if (o) o.onclick = async () => { await A.signOut(); go("#/login"); };
  }

  /* ------------------------- الدخول ------------------------- */
  function pageLogin() {
    view.innerHTML = `<div class="hero"><img src="logo.png" alt=""><h1>أهلاً بك في منصة الفيزياء</h1>
      <p class="mute">الشرح التفاعلي، والمختبرات، والامتحانات، في مكان واحد</p></div>
      <div class="gate">
        <a href="#/school"><b>🏫 طالب في مدارس الأمراء</b><span>ادخل ببطاقة المدرسة نفسها (الباركود)، مجاناً</span></a>
        <a href="#/public"><b>📱 طالب من خارج المدرسة</b><span>سجّل برقم هاتفك، والفصل الأول مجاني للتجربة</span></a>
      </div>`;
  }

  function pageSchool() {
    let stream = null, timer = null, pendingToken = null;
    view.innerHTML = `<h1>دخول طلاب مدارس الأمراء</h1>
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
      if (!det) await loadLib("lib/jsqr.js", "jsQR");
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
    view.innerHTML = `<h1>طالب من خارج المدرسة</h1>
      <div class="tabs"><button data-t="in" class="on">دخول</button><button data-t="up">حساب جديد</button></div>
      <div id="err" class="err" hidden></div>
      <form id="f" class="card">
        <label data-up hidden>الاسم الثلاثي<input id="name" autocomplete="name"></label>
        <label>رقم الهاتف<input class="ltr" id="phone" inputmode="tel" autocomplete="tel" placeholder="07XXXXXXXXX" required></label>
        <label>كلمة المرور<input class="ltr" id="pass" type="password" autocomplete="current-password" minlength="6" required></label>
        <button class="btn block" id="go">دخول</button>
      </form>
      <p class="small mute">بعد التسجيل يُفتح لك الفصل الأول مجاناً، وبقية الفصول بكارت التفعيل.</p>`;
    let mode = "in";
    const err = (m) => { const e = $("#err"); e.textContent = m || ""; e.hidden = !m; };
    view.querySelectorAll("[data-t]").forEach((b) => (b.onclick = () => {
      mode = b.dataset.t; view.querySelectorAll("[data-t]").forEach((x) => x.classList.toggle("on", x === b));
      $("[data-up]").hidden = mode !== "up"; $("#go").textContent = mode === "up" ? "إنشاء الحساب" : "دخول";
      $("#pass").autocomplete = mode === "up" ? "new-password" : "current-password"; err("");
    }));
    $("#f").onsubmit = async (e) => {
      e.preventDefault(); err(""); const b = $("#go"); busy(b, true);
      try {
        const a = { name: $("#name").value, phone: $("#phone").value, password: $("#pass").value };
        await (mode === "up" ? A.signUp(a) : A.signIn(a));
        go(sessionStorage.getItem("afterLogin") || "#/home"); sessionStorage.removeItem("afterLogin");
      } catch (x) { err(x.message); } finally { busy(b, false); }
    };
  }

  /* ------------------------- الرئيسية ------------------------- */
  async function pageHome() {
    const u = A.user();
    view.innerHTML = `<p class="mute">جارٍ التحميل…</p>`;
    const [idx, open, atts] = await Promise.all([index(), A.chapters(), A.myAttempts()]);
    const best = {}; atts.forEach((a) => { const p = Math.round((100 * a.score) / a.total); best[a.chapter] = Math.max(best[a.chapter] || 0, p); });
    const avg = atts.length ? Math.round(atts.reduce((s, a) => s + (100 * a.score) / a.total, 0) / atts.length) : 0;
    const needCard = u.kind === "public" && open.length < 9;
    const cls = A.mode === "classroom";
    view.innerHTML = `<h1>${cls ? "فيزياء السادس العلمي" : "أهلاً " + esc(u.name.split(" ")[0])}</h1>
      ${cls ? `<p class="mute">اختر الفصل: الشرح التفاعلي والمختبرات، ثم اختبار الصف.</p>` : `<div class="stats"><div><b>${ar(atts.length)}</b>اختبار أنجزته</div><div><b>${atts.length ? ar(avg) + "٪" : "—"}</b>معدل درجاتك</div><div><b>${ar(open.length)} / ٩</b>فصول مفتوحة</div></div>`}
      ${needCard ? `<a class="act" href="#/activate"><span class="i">🎟️</span><span><b>فعّل كارت الاشتراك</b><span>اشترِ الكارت من المكتبة واكتب رقمه هنا لتفتح بقية الفصول</span></span></a>` : ""}
      ${u.kind === "teacher" ? `<a class="act" href="#/teacher"><span class="i">📊</span><span><b>لوحة الأستاذ</b><span>الطلاب ودرجاتهم، وطباعة الكارتات</span></span></a>` : ""}
      ${canToday() ? `<a class="act today" href="#/today"><span class="i">🎯</span><span><b>أسئلة اليوم</b><span>اختر الفصل والمواضيع والشعبة، ثم اختر طالباً فتظهر له أسئلة عشوائية يجيب عنها شفوياً</span></span></a>` : ""}
      <h2>الفصول</h2>
      <div class="grid">${idx.map((c) => {
        const lock = !open.includes(c.ch);
        return `<a class="ch${lock ? " lock" : ""}" href="${lock ? "#/activate" : "#/ch/" + c.ch}"><span class="n">الفصل ${ar(c.ch)}</span><b>${esc(c.title)}</b>
          ${cls ? `<span class="small mute">${ar(c.mcq)} سؤال اختيار من متعدد</span>` : `<div class="bar"><i style="width:${best[c.ch] || 0}%"></i></div><span class="small mute">${lock ? "يُفتح بالكارت" : best[c.ch] != null ? "أفضل درجة " + ar(best[c.ch]) + "٪" : "لم تبدأ بعد"}</span>`}</a>`;
      }).join("")}</div>`;
  }

  async function pageChapter(ch) {
    const [idx, open, atts] = await Promise.all([index(), A.chapters(), A.myAttempts()]);
    const c = idx.find((x) => x.ch === ch); if (!c) return go("#/home");
    if (!open.includes(ch)) return go("#/activate");
    const bookPage = ch === 1 ? "N1Logo.dc.html" : "N" + ch + "P03.dc.html";
    const book = (C.bookBase || "../app/") + "part" + c.part + "/index.html#" + bookPage;
    const mine = atts.filter((a) => a.chapter === ch);
    const kinds = { mcq: "اختيار من متعدد", theory: "أسئلة الإنشاء", prob: "المسائل" };
    view.innerHTML = `<p><a href="#/home">→ الفصول</a></p><h1>الفصل ${ar(ch)}: ${esc(c.title)}</h1>
      <a class="act" href="${book}"><span class="i">📖</span><span><b>الشرح التفاعلي والمختبرات</b><span>صفحات الملزمة مع المحاكاة ثلاثية الأبعاد</span></span></a>
      ${c.mcq ? `<a class="act" href="#/quiz/${ch}/mcq"><span class="i">📝</span><span><b>اختبار الاختيار من متعدد</b><span>${ar(Math.min(10, c.mcq))} أسئلة في كل مرة، مع شرح كل جواب · يُصحَّح فوراً</span></span></a>` : ""}
      ${c.theory ? `<a class="act" href="#/quiz/${ch}/theory"><span class="i">✍️</span><span><b>أسئلة الإنشاء والتعاريف</b><span>${ar(c.theory)} سؤالاً وزارياً: أجب في ذهنك أو على الورق، ثم قارن بالجواب النموذجي</span></span></a>` : ""}
      ${c.prob ? `<a class="act" href="#/quiz/${ch}/prob"><span class="i">🧮</span><span><b>المسائل</b><span>${ar(c.prob)} مسائل بالحل الكامل: حلّ على الورق ثم قارن</span></span></a>` : ""}
      ${A.mode === "classroom" ? "" : `<h2>محاولاتك في هذا الفصل</h2>
      ${mine.length ? `<div class="tw"><table><tr><th>النوع</th><th>الدرجة</th><th>التاريخ</th></tr>${mine.slice(0, 15).map((a) => `<tr><td>${kinds[a.kind]}</td><td>${ar(a.score)} من ${ar(a.total)}</td><td>${new Date(a.created_at).toLocaleDateString("ar-IQ")}</td></tr>`).join("")}</table></div>` : `<p class="mute">لا محاولات بعد. ابدأ بالشرح ثم جرّب الاختبار.</p>`}`}`;
  }

  /* ------------------------- الاختبارات ------------------------- */
  async function pageQuiz(ch, kind) {
    const open = await A.chapters(); if (!open.includes(ch)) return go("#/activate");
    const data = await A.content(ch);
    const pool = data[kind] || []; if (!pool.length) return go("#/ch/" + ch);
    const n = kind === "mcq" ? Math.min(10, pool.length) : Math.min(kind === "prob" ? 3 : 8, pool.length);
    const qs = shuffle(pool).slice(0, n);
    let i = 0, score = 0; const detail = [];
    const total = kind === "mcq" ? n : n * 2;
    const title = { mcq: "اختبار الاختيار من متعدد", theory: "أسئلة الإنشاء", prob: "المسائل" }[kind];

    function shell(inner) {
      view.innerHTML = `<p><a href="#/ch/${ch}">→ الفصل ${ar(ch)}</a></p><h1>${title}</h1>
        <div class="prog"><span>السؤال ${ar(i + 1)} من ${ar(n)}</span><span>${kind === "mcq" ? "الصحيح: " + ar(score) : ""}</span></div>
        <div class="bar"><i style="width:${(100 * i) / n}%"></i></div><div class="card">${inner}</div>`;
    }
    function next() { i++; i < n ? show() : finish(); }
    function show() {
      const q = qs[i];
      if (kind === "mcq") {
        const order = shuffle(q.o.map((t, k) => ({ t, k })));
        shell(`<div class="q">${esc(q.q)}</div><div class="opts">${order.map((o) => `<button data-k="${o.k}">${esc(o.t)}</button>`).join("")}</div><div id="after"></div>`);
        view.querySelectorAll(".opts button").forEach((b) => (b.onclick = () => {
          const k = +b.dataset.k, ok = k === q.a; if (ok) score++;
          detail.push(ok ? 1 : 0);
          view.querySelectorAll(".opts button").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("ok"); });
          if (!ok) b.classList.add("no");
          $("#after").innerHTML = `${q.why ? `<div class="why"><b>${ok ? "✓ صحيح" : "✗ الجواب الصحيح مظلل بالأخضر"}</b><br>${esc(q.why)}</div>` : ""}<p></p><button class="btn block" id="nx">${i + 1 < n ? "السؤال التالي" : "النتيجة"}</button>`;
          $("#nx").onclick = next;
        }));
      } else {
        const body = kind === "theory"
          ? `<div class="q">${esc(q.q)}</div>${q.y ? `<p class="small mute">ورد في: ${esc(q.y)}</p>` : ""}`
          : `<p class="small mute">${esc(q.kind)}</p><p><b>${esc(q.t)}</b></p>${q.d.map((d) => "<p>" + esc(d) + "</p>").join("")}${q.hint ? `<p class="small mute">${esc(q.hint)}</p>` : ""}`;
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
    async function finish() {
      const pct = Math.round((100 * score) / total);
      view.innerHTML = `<div class="card res"><p class="mute">${title} · الفصل ${ar(ch)}</p><div class="big">${ar(pct)}٪</div>
        <p>${ar(score)} من ${ar(total)}</p><p>${pct >= 90 ? "ممتاز! أنت جاهز لهذا الفصل." : pct >= 60 ? "جيد. راجع الأسئلة التي أخطأت فيها في الشرح." : "راجع شرح الفصل ثم أعد المحاولة."}</p>
        <div class="row"><a class="btn" href="#/quiz/${ch}/${kind}" id="again">محاولة جديدة</a><a class="btn ghost" href="#/ch/${ch}">العودة للفصل</a></div><p class="small mute" id="sv">${A.mode === "classroom" ? "" : "جارٍ حفظ الدرجة…"}</p></div>`;
      if (A.mode !== "classroom") try { await A.saveAttempt({ chapter: ch, kind, score, total, detail }); $("#sv").textContent = "حُفظت الدرجة ✓"; }
      catch (e) { $("#sv").textContent = "لم تُحفظ الدرجة: " + e.message; }
      $("#again").onclick = (e) => { e.preventDefault(); route(true); };
    }
    show();
  }

  /* ------------------------- تفعيل الكارت ------------------------- */
  async function pageActivate() {
    const u = A.user();
    const pre = (new URLSearchParams(location.hash.split("?")[1] || "")).get("code") || "";
    if (u.kind !== "public") return go("#/home");
    view.innerHTML = `<p><a href="#/home">→ الفصول</a></p><h1>تفعيل كارت الاشتراك</h1>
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
  async function pageTeacher() {
    const u = A.user(); if (u.kind !== "teacher") return go("#/home");
    const idx = await index();
    let rows = []; try { rows = await A.teacherOverview(); } catch (e) { toast(e.message); }
    const school = rows.filter((r) => r.kind === "school"), pub = rows.filter((r) => r.kind === "public");
    const active = rows.filter((r) => r.last_at && Date.now() - new Date(r.last_at) < 7 * 864e5).length;
    const tr = (r) => `<tr><td>${esc(r.name)}</td><td>${esc(r.kind === "school" ? (r.student_no || "") + (r.section ? " · " + r.section : "") : r.phone || "")}</td><td>${ar(r.attempts)}</td><td>${r.avg_pct != null ? ar(r.avg_pct) + "٪" : "—"}</td><td>${r.last_at ? new Date(r.last_at).toLocaleDateString("ar-IQ") : "—"}</td></tr>`;
    const table = (list) => list.length ? `<div class="tw"><table><tr><th>الطالب</th><th>الرقم</th><th>اختبارات</th><th>المعدل</th><th>آخر نشاط</th></tr>${list.map(tr).join("")}</table></div>` : `<p class="mute">لا يوجد طلاب بعد.</p>`;
    view.innerHTML = `<h1>لوحة الأستاذ</h1>
      <div class="stats"><div><b>${ar(school.length)}</b>طلاب المدرسة</div><div><b>${ar(pub.length)}</b>طلاب من العراق</div><div><b>${ar(active)}</b>نشطون هذا الأسبوع</div></div>
      <h2>طباعة كارتات اشتراك</h2>
      <form id="fc" class="card"><div class="row">
        <label>النوع<select id="plan"><option value="year">كارت السنة (كل الفصول)</option><option value="chapter">كارت فصل واحد</option></select></label>
        <label id="chw" hidden>الفصل<select id="chap">${idx.map((c) => `<option value="${c.ch}">${ar(c.ch)}. ${esc(c.title)}</option>`).join("")}</select></label>
        <label>العدد<input id="cnt" type="number" min="1" max="500" value="10" class="ltr"></label></div>
        <div class="row"><label>اسم الدفعة<input id="batch" value="دفعة ${new Date().toLocaleDateString("ar-IQ")}"></label><label>المكتبة أو المندوب<input id="seller" placeholder="مثلاً: مكتبة النور، الكرادة"></label></div>
        <button class="btn" id="mk">إنشاء الكارتات وطباعتها</button></form>
      <h2>طلاب المدرسة</h2>${table(school)}
      <h2>طلاب من العراق</h2>${table(pub)}`;
    $("#plan").onchange = () => ($("#chw").hidden = $("#plan").value !== "chapter");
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
    await loadLib("lib/qrcode.js", "qrcode");
    const base = location.href.split("#")[0];
    const qrImg = (text) => { const q = window.qrcode(0, "M"); q.addData(text); q.make(); return q.createDataURL(4, 2); };
    const fmt = (c) => c.replace(/(.{4})(?=.)/g, "$1 ");
    const what = plan === "year" ? "اشتراك سنة كاملة · كل الفصول" : "اشتراك الفصل " + ar(chap.ch) + ": " + chap.title;
    view.innerHTML = `<div class="noprint"><p><a href="#/teacher">→ لوحة الأستاذ</a></p><h1>${ar(codes.length)} كارت جاهز للطباعة</h1>
      <p class="mute">كل كارت يُستعمل مرة واحدة. اطبعها، وقصّها، وغطِّ الرقم بملصق فضي قبل البيع.</p>
      <button class="btn" onclick="print()">🖨️ طباعة</button><p></p></div>
      <div class="sheet">${codes.map((c) => `<div class="kart"><img class="q" src="${qrImg(base + "#/activate?code=" + c)}" alt=""><div><b>منصة الفيزياء · أ. عبد الحسن الدهر</b><small>${esc(what)}</small><code>${fmt(c)}</code><small>امسح الرمز أو اكتب الرقم في «تفعيل الكارت»</small></div></div>`).join("")}</div>`;
  }

  /* ------------------------- أسئلة اليوم (اختبار شفوي في الصف) ------------------------- */
  // الأستاذ يختار الفصل والمواضيع والشعبة، ثم يختار طالباً فتظهر له أسئلة عشوائية مختلفة يجيب عنها شفوياً، والأستاذ يضع صح أو خطأ
  const RK = "plat-roster", TK = "plat-today";
  const loadJ = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const saveJ = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  // المصدر: تعديل الأستاذ على هذا الجهاز، ثم قاعدة البيانات المحمية (للأستاذ فقط)، ثم ملف roster.js في نسخة الصف
  let SRV = null;
  const roster = () => loadJ(RK, null) || SRV || window.ROSTER || { sections: [] };
  async function loadSrvRoster() {
    if (SRV || !A.roster || (A.user() || {}).kind !== "teacher") return;
    try { const r = await A.roster(); if (r && r.sections.length) SRV = r; } catch (e) { toast(e.message); }
  }
  const today = () => loadJ(TK, null);
  const canToday = () => A.mode === "classroom" || (A.user() || {}).kind === "teacher";
  const SKIP = ["اشتق", "نشاط"];
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  async function pageToday(sub, arg) {
    if (!canToday()) return go("#/home");
    await loadSrvRoster();
    if (sub === "roster") return pageRoster();
    const T = today();
    if (!T || sub === "setup") return pageTodaySetup(T);
    const bank = await A.bank(T.ch);
    const pool = bank.qs.filter((q) => T.topics.includes(q.t) && (T.all || !SKIP.includes(q.tag)));
    const sec = (roster().sections || []).find((s) => s.name === T.section) || { name: T.section, students: [] };
    if (sub === "s") return pageTodayStudent(T, bank, pool, sec, +arg);
    if (sub === "results") return pageTodayResults(T, bank, sec);
    return pageTodayBoard(T, bank, pool, sec);
  }

  async function pageTodaySetup(prev) {
    const idx = await index(), R = roster();
    let ch = prev ? prev.ch : idx[0].ch, sel = new Set(prev ? prev.topics : []);
    view.innerHTML = `<p><a href="#/home">→ الرئيسية</a></p><h1>🎯 أسئلة اليوم</h1>
      <p class="mute">اختر الفصل ثم موضوعاً أو موضوعين، ثم الشعبة. بعدها تختار طالباً فتظهر له أسئلة عشوائية من المواضيع المحددة، ولكل طالب أسئلة مختلفة.</p>
      <h2>١. الفصل</h2><div class="chips" id="chs">${idx.map((c) => `<button data-ch="${c.ch}">الفصل ${ar(c.ch)}<small>${esc(c.title)}</small></button>`).join("")}</div>
      <h2>٢. المواضيع</h2><div id="tps" class="tps"><p class="mute">…</p></div>
      <h2>٣. الشعبة</h2>
      ${R.sections.length ? `<div class="chips" id="secs">${R.sections.map((s) => `<button data-s="${esc(s.name)}">الشعبة ${esc(s.name)}<small>${ar(s.students.length)} طالباً</small></button>`).join("")}</div>` : `<p class="err">لم تُضف أسماء الطلاب بعد.</p>`}
      <p><a href="#/today/roster">✏️ أسماء الطلاب حسب الشعب</a></p>
      <h2>٤. عدد الأسئلة لكل طالب</h2><div class="chips" id="per">${[1, 2, 3, 4, 5].map((n) => `<button data-n="${n}">${ar(n)}</button>`).join("")}</div>
      <label class="chk"><input type="checkbox" id="all"> تضمين الاشتقاقات والأنشطة</label>
      <p id="msg"></p><button class="btn block gold" id="go">ابدأ أسئلة اليوم</button>`;
    let section = prev && R.sections.some((s) => s.name === prev.section) ? prev.section : R.sections[0] && R.sections[0].name, per = prev ? prev.per : 3;
    $("#all").checked = !!(prev && prev.all);
    const mark = () => {
      view.querySelectorAll("#chs button").forEach((b) => b.classList.toggle("on", +b.dataset.ch === ch));
      view.querySelectorAll("#secs button").forEach((b) => b.classList.toggle("on", b.dataset.s === section));
      view.querySelectorAll("#per button").forEach((b) => b.classList.toggle("on", +b.dataset.n === per));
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
    $("#all").onchange = topics;
    mark(); await topics();
    $("#go").onclick = () => {
      if (!sel.size) return ($("#msg").innerHTML = '<span class="err">اختر موضوعاً واحداً على الأقل.</span>');
      if (!section) return ($("#msg").innerHTML = '<span class="err">أضف أسماء الطلاب أولاً.</span>');
      const keep = prev && prev.ch === ch && prev.section === section && prev.date === new Date().toDateString();
      saveJ(TK, { date: new Date().toDateString(), ch, topics: [...sel], section, per, all: $("#all").checked, used: keep ? prev.used : [], res: keep ? prev.res : {} });
      go("#/today");
    };
  }

  function pageRoster() {
    const R = roster();
    view.innerHTML = `<p><a href="#/today/setup">→ أسئلة اليوم</a></p><h1>أسماء الطلاب حسب الشعب</h1>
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

  const stat = (r) => { if (!r || r.absent) return null; const m = r.set.map((id) => r.marks[id]).filter((v) => v === 0 || v === 1); return { done: m.length, ok: m.filter((v) => v === 1).length, total: r.set.length }; };

  function pageTodayBoard(T, bank, pool, sec) {
    const tl = T.topics.map((n) => { const t = bank.topics.find((x) => x.num === n); return t ? `<bdi dir="ltr">${ar(t.num)}</bdi> ` + esc(t.title) : esc(n); }).join(" ، ");
    const fresh = (n) => { const r = T.res[n]; return !r || (!r.absent && !Object.keys(r.marks).length); };
    const left = sec.students.map((n, i) => i).filter((i) => fresh(sec.students[i]));
    view.innerHTML = `<div class="tbar"><div><h1>🎯 أسئلة اليوم · الشعبة ${esc(sec.name)}</h1><p class="mute">الفصل ${ar(T.ch)}: ${tl} · ${ar(T.per)} أسئلة لكل طالب · ${ar(pool.length)} سؤالاً في البنك</p></div>
      <div class="row0"><button class="btn gold" id="rnd" ${left.length ? "" : "disabled"}>🎲 طالب عشوائي</button><a class="btn ghost" href="#/today/results">📊 النتائج</a><a class="btn ghost" href="#/today/setup">⚙️ تغيير</a></div></div>
      ${sec.students.length ? `<div class="studs">${sec.students.map((n, i) => { const s = stat(T.res[n]), ab = T.res[n] && T.res[n].absent;
        return `<a href="#/today/s/${i}" class="stud${ab ? " ab" : s && s.done ? (s.done === s.total ? (s.ok * 2 >= s.total ? " good" : " bad") : " part") : ""}"><b>${esc(n)}</b><small>${ab ? "غائب" : s && s.done ? ar(s.ok) + " / " + ar(s.total) : "لم يُسأل"}</small></a>`; }).join("")}</div>` : `<p class="err">لا أسماء في هذه الشعبة. <a href="#/today/roster">أضف الأسماء</a></p>`}`;
    $("#rnd").onclick = () => go("#/today/s/" + pick(left));
  }

  function pageTodayStudent(T, bank, pool, sec, i) {
    const name = sec.students[i]; if (name == null) return go("#/today");
    const byId = Object.fromEntries(bank.qs.map((q) => [q.id, q]));
    const draw = (exclude) => { const fresh = pool.filter((q) => !T.used.includes(q.id) && !exclude.includes(q.id)); const from = fresh.length ? fresh : pool.filter((q) => !exclude.includes(q.id)); if (!from.length) return null; const q = pick(from); T.used.push(q.id); return q.id; };
    let r = T.res[name];
    if (!r || !r.set.length) { r = T.res[name] = { set: [], marks: {} }; for (let k = 0; k < T.per; k++) { const id = draw(r.set); if (id) r.set.push(id); } saveJ(TK, T); }
    let cur = r.set.findIndex((id) => r.marks[id] == null); if (cur < 0) cur = 0;
    let show = false;
    function draw1() {
      const s = stat(r), id = r.set[cur], q = byId[id];
      const t = q && bank.topics.find((x) => x.num === q.t);
      view.innerHTML = `<div class="tbar"><div><h1 class="sname">👤 ${esc(name)}</h1><p class="mute">الشعبة ${esc(sec.name)} · السؤال ${ar(cur + 1)} من ${ar(r.set.length)} · الدرجة ${ar(s.ok)} / ${ar(s.total)}</p></div>
        <div class="row0"><a class="btn ghost" href="#/today">→ الطلاب</a></div></div>
        <div class="dots">${r.set.map((x, k) => `<button data-k="${k}" class="${r.marks[x] === 1 ? "ok" : r.marks[x] === 0 ? "no" : ""}${k === cur ? " cur" : ""}">${ar(k + 1)}</button>`).join("")}</div>
        ${q ? `<div class="tq"><div class="tmeta"><span class="tag">${esc(q.tag)}</span>${t ? `<span class="small mute">${`<bdi dir="ltr">${ar(t.num)}</bdi>`} ${esc(t.title)}</span>` : ""}${q.src ? `<span class="small mute">وزاري ${esc(q.src)}</span>` : ""}</div>
          <div class="qq">${esc(q.q)}</div>${q.o ? `<div class="mz">${q.o}</div>` : ""}
          <div class="mz ansz"${show ? "" : " hidden"}>${q.a}</div></div>
        <div class="judge"><button class="yes${r.marks[id] === 1 ? " on" : ""}" id="yes">✓ صح</button><button class="no${r.marks[id] === 0 ? " on" : ""}" id="no">✗ خطأ</button></div>
        <div class="row0 mid"><button class="btn ghost" id="sh">${show ? "إخفاء الجواب" : "👁 إظهار الجواب"}</button><button class="btn ghost" id="sw">🔁 سؤال آخر</button><button class="btn ghost" id="ab">🚫 غائب</button></div>` : `<p class="err">لا توجد أسئلة كافية في المواضيع المختارة.</p>`}
        ${s.done === s.total ? `<div class="card res"><div class="big">${ar(s.ok)} / ${ar(s.total)}</div><p>${s.ok === s.total ? "ممتاز 👏" : s.ok * 2 >= s.total ? "جيد" : "يحتاج مراجعة"}</p><button class="btn gold" id="nx">🎲 الطالب التالي</button> <a class="btn ghost" href="#/today">الطلاب</a></div>` : ""}`;
      view.querySelector(".dots").onclick = (e) => { const b = e.target.closest("button"); if (b) { cur = +b.dataset.k; show = false; draw1(); } };
      if (!q) return;
      const markIt = (v) => { r.marks[id] = v; delete r.absent; saveJ(TK, T); const nxt = r.set.findIndex((x) => r.marks[x] == null); if (nxt >= 0) { cur = nxt; show = false; } draw1(); };
      $("#yes").onclick = () => markIt(1); $("#no").onclick = () => markIt(0);
      $("#sh").onclick = () => { show = !show; draw1(); };
      $("#sw").onclick = () => { const nid = draw(r.set); if (!nid) return toast("لا يوجد سؤال آخر في هذه المواضيع"); delete r.marks[id]; r.set[cur] = nid; show = false; saveJ(TK, T); draw1(); };
      $("#ab").onclick = () => { T.res[name] = { set: [], marks: {}, absent: true }; saveJ(TK, T); go("#/today"); };
      const nx = $("#nx"); if (nx) nx.onclick = () => { const left = sec.students.map((n, k) => k).filter((k) => { const x = T.res[sec.students[k]]; return !x || (!x.absent && !Object.keys(x.marks).length); }); if (!left.length) return go("#/today/results"); go("#/today/s/" + pick(left)); };
    }
    draw1();
  }

  function pageTodayResults(T, bank, sec) {
    const rows = sec.students.map((n) => ({ n, s: stat(T.res[n]), ab: T.res[n] && T.res[n].absent }));
    const asked = rows.filter((x) => x.s && x.s.done);
    view.innerHTML = `<div class="noprint"><p><a href="#/today">→ الطلاب</a></p></div><h1>نتائج أسئلة اليوم · الشعبة ${esc(sec.name)}</h1>
      <p class="mute">${new Date().toLocaleDateString("ar-IQ")} · الفصل ${ar(T.ch)} · سُئل ${ar(asked.length)} من ${ar(sec.students.length)} طالباً</p>
      <div class="tw"><table><tr><th>#</th><th>الطالب</th><th>الدرجة</th><th>الأسئلة</th></tr>${rows.map((x, i) => `<tr><td>${ar(i + 1)}</td><td>${esc(x.n)}</td><td>${x.ab ? "غائب" : x.s && x.s.done ? ar(x.s.ok) + " / " + ar(x.s.done) : "—"}</td><td class="small">${x.s && x.s.done ? T.res[x.n].set.map((id) => { const q = bank.qs.find((y) => y.id === id); const m = T.res[x.n].marks[id]; return (m === 1 ? "✓ " : m === 0 ? "✗ " : "• ") + esc(q ? q.q.slice(0, 60) : id); }).join("<br>") : ""}</td></tr>`).join("")}</table></div>
      <p class="noprint"><button class="btn" onclick="print()">🖨️ طباعة</button> <button class="btn ghost" id="clr">🗑️ مسح نتائج اليوم</button></p>`;
    $("#clr").onclick = () => { if (confirm("مسح نتائج هذه الشعبة لليوم؟")) { T.res = {}; T.used = []; saveJ(TK, T); go("#/today"); } };
  }

  /* ------------------------- التوجيه ------------------------- */
  async function route(force) {
    if (view._cleanup) { view._cleanup(); view._cleanup = null; }
    const h = location.hash || "#/";
    const parts = h.slice(2).split("?")[0].split("/");
    const u = A.user();
    header();
    const pub = ["login", "school", "public", ""];
    if (!u && !pub.includes(parts[0])) { if (parts[0] === "activate") sessionStorage.setItem("afterLogin", h); return go("#/login"); }
    if (u && pub.includes(parts[0])) return go("#/home");
    window.scrollTo(0, 0);
    try {
      switch (parts[0]) {
        case "": case "login": return pageLogin();
        case "school": return pageSchool();
        case "public": return pagePublic();
        case "home": return await pageHome();
        case "ch": return await pageChapter(+parts[1]);
        case "quiz": return await pageQuiz(+parts[1], parts[2]);
        case "activate": return await pageActivate();
        case "teacher": return await pageTeacher();
        case "today": return await pageToday(parts[1], parts[2]);
        default: return go("#/home");
      }
    } catch (e) {
      if (/الجلسة/.test(e.message)) { await A.signOut(); return go("#/login"); }
      view.innerHTML = `<div class="card"><p class="err">${esc(e.message)}</p><button class="btn" onclick="location.reload()">إعادة المحاولة</button></div>`;
    }
  }
  addEventListener("hashchange", () => route());
  route();
})();
