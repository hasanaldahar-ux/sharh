// فهم — الواجهة الجديدة (طالب، مدرّس، مالك). تتصل بالخادم نفسه: ../server/api.php
// الجلسة مشتركة مع الواجهة السابقة (المفتاح fahm-session) فالدخول في إحداهما دخول في الأخرى.
(function () {
  "use strict";
  const API = "../server/api.php", OLD = "../", SK = "fahm-session";
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const app = $("#app");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ------------------------------ الجلسة والخادم ------------------------------ */
  let S = null; try { S = JSON.parse(localStorage.getItem(SK) || "null"); } catch (e) {}
  const save = (s) => { S = s; try { s ? localStorage.setItem(SK, JSON.stringify(s)) : localStorage.removeItem(SK); } catch (e) {} };
  const user = () => (S && S.user) || null;
  const role = () => { const u = user(); return !u ? null : u.role || (u.kind === "teacher" ? "owner" : "student"); };
  async function api(a, body, blob) {
    const h = { "Content-Type": "application/json" }; if (S) h.Authorization = "Bearer " + S.token;
    let r; try { r = await fetch(API + "?a=" + a, { method: "POST", headers: h, body: JSON.stringify(body || {}) }); }
    catch (e) { throw new Error("لا يوجد اتصال بالإنترنت"); }
    if (r.ok && blob) return r.blob();
    let j = null; try { j = await r.json(); } catch (e) {}
    if (r.status === 401 && S) { save(null); location.hash = "#/login"; }
    if (!r.ok) { const er = new Error((j && j.error) || "حدث خطأ في الخادم، حاول مرة أخرى"); er.status = r.status; throw er; }
    return j;
  }
  let toastT = 0;
  function toast(m) { const t = $("#toast"); t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 3500); }

  /* ------------------------------ أدوات العرض ------------------------------ */
  const ic = (d, n) => `<svg aria-hidden="true" width="${n || 22}" height="${n || 22}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const I = {
    home: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>',
    live: '<circle cx="12" cy="12" r="2.5"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 7.5a6.4 6.4 0 0 1 0 9"/>',
    user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c1.2-3.2 3.8-4.8 7-4.8s5.8 1.6 7 4.8"/>',
    up: '<path d="M12 16V5M7.5 9.5L12 5l4.500 4.500M5 19h14"/>'.replace(/\.500/g, ".5"),
    dash: '<path d="M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-3H4zM14 7h6V4h-6z"/>',
    back: '<path d="M9 6l6 6-6 6"/>', go: '<path d="M15 6l-6 6 6 6"/>',
    video: '<path d="M9 6.5v11l9-5.5z"/>', lesson: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h6"/>',
    booklet: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>', exam: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 9l1.5 1.5L13 8M9 15h6"/>',
  };
  const TYPES = [["video", "دروس الفيديو", "فيديو درس"], ["live", "البث المباشر", "بث مباشر"], ["lesson", "الدروس الإلكترونية", "درس إلكتروني"], ["booklet", "الملازم", "ملزمة"], ["exam", "الامتحانات", "امتحان"]];
  const TNAME = Object.fromEntries(TYPES.map((t) => [t[0], t[1]])), TONE = Object.fromEntries(TYPES.map((t) => [t[0], t[2]]));
  const PAL = [["#1B2580", "#E6EBFF"], ["#0B6464", "#E0F2F1"], ["#276A42", "#E3F1E6"], ["#5A3BC0", "#EEE8FB"], ["#8A2645", "#F8E6EC"], ["#1A55AA", "#E4EEFA"], ["#7A4B00", "#FBEFD9"]];
  const tile = (s) => { const p = PAL[(s.id - 1) % PAL.length]; const ch = s.name.replace(/^(اللغة|التربية)\s+/, "").replace(/^ال/, "")[0] || "م"; return `<span class="tile" aria-hidden="true" style="background:${p[1]};color:${p[0]}">${esc(ch)}</span>`; };
  // التواريخ: الخادم يحفظ بالتوقيت العالمي، ومواعيد البث تُكتب بتوقيت بغداد
  const fmt = (d, o) => new Intl.DateTimeFormat("ar-IQ-u-nu-latn", Object.assign({ timeZone: "Asia/Baghdad" }, o)).format(d);
  const utc = (s) => (s ? new Date(String(s).replace(" ", "T") + "Z") : null);
  const when = (s) => { const d = utc(s); return d && !isNaN(d) ? fmt(d, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) : "—"; };
  const liveDate = (s) => new Date(s + ":00+03:00");
  const liveWhen = (s) => { const d = liveDate(s); return isNaN(d) ? s : fmt(d, { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit" }); };
  const num = (n) => (n == null ? "—" : String(n));

  function nav(active) {
    const r = role(), a = [["home", "#/home", "الرئيسية", I.home], ["live", "#/live", "البث", I.live]];
    if (r === "owner") a.push(["owner", "#/owner", "لوحة المالك", I.dash]);
    if (r !== "student") a.push(["upload", "#/upload", "رفع محتوى", I.up]);
    a.push(["me", "#/me", "حسابي", I.user]);
    return `<nav class="nav" aria-label="التنقل"><div class="brand"><img src="logo.svg" alt="">فهم</div>${a.map((x) => `<a href="${x[1]}"${x[0] === active ? ' aria-current="page"' : ""} aria-label="${x[2]}">${ic(x[3])}<span>${x[2]}</span></a>`).join("")}</nav>`;
  }
  // صفحة داخل الهيكل: رأس كحلي، محتوى، تنقل
  function page(o) {
    document.body.className = "shell";
    document.title = o.title + " · فهم";
    app.innerHTML = `<header class="hero"><div class="in"><div class="bar">${o.back ? `<a class="back" href="${o.back}" aria-label="رجوع">${ic(I.back)}</a>` : `<span></span>`}<img src="logo.svg" alt="فهم"></div>
      <div>${o.over ? `<div class="sub">${esc(o.over)}</div>` : ""}<h1>${esc(o.title)}</h1>${o.sub ? `<div class="sub">${esc(o.sub)}</div>` : ""}</div></div></header>
      <main class="main"><div class="in" id="in">${o.html || '<p class="mute">جارٍ التحميل…</p>'}</div></main>${nav(o.nav)}`;
    window.scrollTo(0, 0);
    return $("#in");
  }
  const fail = (box, e) => { box.innerHTML = `<div class="err">${esc(e.message)}</div><button class="btn ghost sm" id="retry">إعادة المحاولة</button>`; $("#retry", box).onclick = () => route(); };
  // زر حذف بخطوتين بدل نافذة التأكيد
  function twoStep(btn, label, fn) {
    btn.addEventListener("click", async () => {
      if (btn.dataset.sure) { btn.disabled = true; try { await fn(); } catch (e) { toast(e.message); btn.disabled = false; } return; }
      btn.dataset.sure = "1"; const old = btn.textContent; btn.textContent = label; btn.classList.add("danger");
      setTimeout(() => { delete btn.dataset.sure; btn.textContent = old; btn.classList.remove("danger"); }, 4000);
    });
  }
  function submit(form, fn) {
    form.addEventListener("submit", async (ev) => {
      ev.preventDefault(); const b = $("button[type=submit]", form), er = $(".err", form); if (er) er.hidden = true;
      b.disabled = true;
      try { await fn(Object.fromEntries(new FormData(form))); }
      catch (e) { if (er) { er.textContent = e.message; er.hidden = false; } else toast(e.message); }
      b.disabled = false;
    });
  }

  /* ------------------------------ البداية والدخول ------------------------------ */
  function pageSplash() {
    document.body.className = ""; document.title = "فهم · منصة طلاب العراق";
    app.innerHTML = `<div class="splash"><img src="logo.svg" alt="شعار فهم"><div><h1>منصة طلاب العراق</h1><p>مواد السادس العلمي في مكان واحد، ومجاناً الآن.</p></div>
      <div class="acts"><a class="btn white" href="#/signup">ابدأ الآن</a><a class="link" href="#/login">عندي حساب · تسجيل الدخول</a></div></div>`;
  }
  const ART = `<svg class="art" aria-hidden="true" viewBox="0 0 390 300" preserveAspectRatio="xMidYMid slice" fill="none"><rect width="390" height="300" fill="#DDE6FF"/><circle cx="308" cy="78" r="46" fill="#F5A623" fill-opacity=".18"/><circle cx="308" cy="78" r="24" fill="#F5A623"/><ellipse cx="86" cy="86" rx="46" ry="15" fill="#fff"/><ellipse cx="118" cy="74" rx="30" ry="14" fill="#fff"/><path d="M0 210L70 150l60 50 70-70 80 75 50-40 60 50v105H0z" fill="#B7C5F6"/><path d="M0 250q100-45 200-10t190-8v88H0z" fill="#8DA1EC"/><g stroke="#1B2580" stroke-width="2.5"><ellipse cx="195" cy="150" rx="46" ry="16"/><ellipse cx="195" cy="150" rx="46" ry="16" transform="rotate(60 195 150)"/><ellipse cx="195" cy="150" rx="46" ry="16" transform="rotate(120 195 150)"/></g><circle cx="195" cy="150" r="8" fill="#F5A623"/><path d="M195 232l-67-16v46l67 18z" fill="#fff" stroke="#1B2580" stroke-width="2.5" stroke-linejoin="round"/><path d="M195 232l67-16v46l-67 18z" fill="#F3F5FF" stroke="#1B2580" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
  function pageAuth(up) {
    document.body.className = ""; document.title = (up ? "حساب جديد" : "تسجيل الدخول") + " · فهم";
    app.innerHTML = `<div class="auth">${ART}<div class="sheet">
      <div class="head"><h1>${up ? "حساب جديد" : "أهلاً بعودتك"}</h1><p>${up ? "ثلاث خانات، وكل المواد مفتوحة لك مجاناً." : "دروسك كما تركتها."}</p></div>
      <form class="form" novalidate>
        ${up ? `<div class="field"><label for="f-name">الاسم</label><input id="f-name" name="name" autocomplete="name" placeholder="اسمك الثلاثي" required></div>` : ""}
        <div class="field"><label for="f-phone">رقم الهاتف</label><input id="f-phone" name="phone" class="ltr" type="tel" inputmode="numeric" autocomplete="tel" placeholder="07xx xxx xxxx" required></div>
        <div class="field"><label for="f-pass">كلمة المرور</label><input id="f-pass" name="password" class="ltr" type="password" autocomplete="${up ? "new-password" : "current-password"}" required>${up ? `<span class="hint">6 خانات على الأقل.</span>` : ""}</div>
        <div class="err" hidden></div>
        <button class="btn" type="submit">${up ? "إنشاء الحساب" : "دخول"}</button>
      </form>
      <div class="foot">${up ? `<span>عندك حساب؟ <a href="#/login"><b>سجّل الدخول</b></a></span>` : `<span>ليس عندك حساب؟ <a href="#/signup"><b>أنشئ حساباً</b></a></span><span class="small">المدرّس والمالك يدخلان من هنا أيضاً. نسيت كلمة المرور؟ راجع إدارة المنصة.</span>`}</div>
    </div></div>`;
    submit($("form"), async (d) => { save(await api(up ? "signup" : "signin", d)); location.hash = role() === "owner" ? "#/owner" : role() === "teacher" ? "#/upload" : "#/home"; });
  }

  /* ------------------------------ الطالب: الرئيسية والمادة والدرس ------------------------------ */
  let SUBJ = null;
  const subjects = async (fresh) => (SUBJ && !fresh ? SUBJ : (SUBJ = await api("subjects")));
  const total = (s) => Object.values(s.counts).reduce((a, b) => a + b, 0);
  async function pageHome() {
    const u = user(), box = page({ title: "ماذا تدرس اليوم؟", over: "أهلاً " + u.name.split(" ")[0], nav: "home" });
    try {
      const [subs, lives] = await Promise.all([subjects(true), api("upcoming").catch(() => [])]);
      const nx = lives[0];
      box.innerHTML = (nx ? `<a class="banner" href="#/s/${nx.subject_id}/${nx.id}">${ic(I.live, 26)}<span class="grow"><b>${esc(nx.title)}</b><small>بث ${esc(nx.subject)} · ${esc(liveWhen(nx.starts_at))}</small></span>${ic(I.go, 18)}</a>` : "") +
        `<div class="sec"><h2>مواد السادس العلمي</h2><span class="chip spark">كلها مجانية الآن</span></div>
        <div class="grid">${subs.map((s) => `<a class="subj" href="#/s/${s.id}">${tile(s)}<b>${esc(s.name)}</b><small>${s.teachers.length ? esc(s.teachers.join("، ")) : "بانتظار المدرّس"}</small><small>${total(s) ? total(s) + " درساً وملفاً" : "لا محتوى بعد"}</small></a>`).join("")}</div>`;
    } catch (e) { fail(box, e); }
  }
  const itemRow = (sid, x) => `<a class="item" href="#/s/${sid}/${x.id}"><span class="ic">${ic(I[x.type])}</span><span class="grow"><b>${esc(x.title)}</b><span class="small mute">${x.type === "live" ? esc(liveWhen(x.starts_at)) : esc(TONE[x.type]) + (x.teacher ? " · " + esc(x.teacher) : "")}</span></span>${ic(I.go, 18)}</a>`;
  async function pageSubject(id, filter) {
    const box = page({ title: "المادة", back: "#/home", nav: "home" });
    try {
      const subs = await subjects(), s = subs.find((x) => x.id === id); if (!s) throw new Error("المادة غير موجودة");
      $(".hero h1").textContent = s.name; document.title = s.name + " · فهم";
      $(".hero h1").insertAdjacentHTML("afterend", `<div class="sub">السادس العلمي · ${s.teachers.length ? esc(s.teachers.join("، ")) : "لم يُعيَّن مدرّس بعد"}</div>`);
      const items = await api("items", { subject: id }), cnt = {}; items.forEach((x) => { cnt[x.type] = (cnt[x.type] || 0) + 1; });
      const show = filter ? items.filter((x) => x.type === filter) : items, by = {};
      show.forEach((x) => { (by[x.chapter || ""] = by[x.chapter || ""] || []).push(x); });
      let h = `<div class="seg"><a href="#/s/${id}"${filter ? "" : ' aria-current="true"'}>الكل</a>${TYPES.map((t) => `<a href="#/s/${id}/t/${t[0]}"${filter === t[0] ? ' aria-current="true"' : ""}>${t[1]}${cnt[t[0]] ? ` <span class="small">${cnt[t[0]]}</span>` : ""}</a>`).join("")}</div>`;
      const phys = s.name === "الفيزياء";
      if (!show.length) h += `<div class="empty">${filter ? "لا شيء في هذا القسم بعد." : phys ? "لم تُرفع دروس أو ملازم بعد. الأسئلة والمسائل جاهزة في الأسفل." : "المادة جاهزة، وتمتلئ حين يرفع مدرّسها المحتوى."}</div>`;
      Object.keys(by).sort().forEach((ch) => { h += `<div class="sec"><h2>${esc(ch || "عام")}</h2></div>` + by[ch].map((x) => itemRow(id, x)).join(""); });
      if (phys && !filter) {
        let idx = []; try { idx = await (await fetch(OLD + "content/index.json")).json(); } catch (e) {}
        h += `<div class="sec"><h2>الأسئلة والمسائل</h2></div><div class="card rows">${idx.map((c) => `<a class="row" href="${OLD}#/ch/${c.ch}"><span class="grow"><b>الفصل ${c.ch}</b> · ${esc(c.title)}</span>${ic(I.go, 18)}</a>`).join("")}
          <a class="row" href="${OLD}#/problems"><span class="grow"><b>كل المسائل</b></span>${ic(I.go, 18)}</a></div>`;
      }
      box.innerHTML = h;
    } catch (e) { fail(box, e); }
  }
  async function pageItem(sid, iid) {
    const box = page({ title: "الدرس", back: "#/s/" + sid, nav: "home" });
    try {
      const s = (await subjects()).find((x) => x.id === sid), x = (await api("items", { subject: sid })).find((y) => y.id === iid);
      if (!s || !x) throw new Error("الدرس غير موجود");
      $(".hero h1").textContent = x.title; document.title = x.title + " · فهم";
      $(".hero h1").insertAdjacentHTML("beforebegin", `<div class="sub">${esc(s.name)}${x.chapter ? " · " + esc(x.chapter) : ""}</div>`);
      let h = "";
      if (x.type === "live") h += `<div class="note"><b>موعد البث:</b> ${esc(liveWhen(x.starts_at))} (بتوقيت بغداد). بعد انتهائه يبقى التسجيل هنا.</div>`;
      if (x.yt) h += `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(x.yt)}?rel=0&playsinline=1" title="${esc(x.title)}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
        <a class="btn ghost sm" href="https://youtu.be/${encodeURIComponent(x.yt)}" target="_blank" rel="noopener">لا يعمل الفيديو؟ افتحه في يوتيوب</a>`;
      if (x.type === "lesson") h += `<article class="card lesson">${esc(x.body)}</article>`;
      if (x.type === "booklet" || x.type === "exam") {
        h += `<div class="card form"><p>${esc(TONE[x.type])} · ${esc(x.teacher || "")}</p>${x.has_file ? `<button class="btn" id="dl">تنزيل الملف (PDF)</button><progress hidden></progress>` : ""}${x.url ? `<a class="btn ${x.has_file ? "ghost" : ""}" href="${esc(x.url)}" target="_blank" rel="noopener">فتح الرابط</a>` : ""}</div>`;
      }
      box.innerHTML = h + `<p class="small mute">رُفع ${esc(when(x.created_at))}${x.teacher ? " · " + esc(x.teacher) : ""}</p>`;
      const dl = $("#dl"); if (dl) dl.onclick = async () => {
        dl.disabled = true; dl.textContent = "جارٍ التنزيل…";
        try { const b = await api("file", { id: iid }, true), a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = x.title + ".pdf"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
        catch (e) { toast(e.message); }
        dl.disabled = false; dl.textContent = "تنزيل الملف (PDF)";
      };
    } catch (e) { fail(box, e); }
  }
  async function pageLive() {
    const box = page({ title: "البث المباشر", sub: "المواعيد بتوقيت بغداد", nav: "live" });
    try {
      const l = await api("upcoming");
      box.innerHTML = l.length ? l.map((x) => `<a class="item" href="#/s/${x.subject_id}/${x.id}"><span class="ic">${ic(I.live)}</span><span class="grow"><b>${esc(x.title)}</b><span class="small mute">${esc(x.subject)} · ${esc(liveWhen(x.starts_at))}</span></span>${ic(I.go, 18)}</a>`).join("")
        : `<div class="empty">لا بث مجدول الآن. حين يحدد مدرّس موعد بث يظهر هنا وفي الرئيسية.</div>`;
    } catch (e) { fail(box, e); }
  }
  function pageMe() {
    const u = user(), r = role(), rn = { owner: "المالك", teacher: "مدرّس", student: "طالب" }[r];
    const box = page({ title: "حسابي", nav: "me", html: `<div class="cols"><div class="card rows">
        <div class="row"><span>الاسم</span><b>${esc(u.name)}</b></div><div class="row"><span>رقم الهاتف</span><b class="ltr">${esc(u.phone || "—")}</b></div><div class="row"><span>نوع الحساب</span><b>${rn}</b></div></div>
      <form class="card form" id="pw"><h2 style="font-size:17px">تغيير كلمة المرور</h2>
        <div class="field"><label for="p-old">كلمة المرور الحالية</label><input id="p-old" name="old" class="ltr" type="password" autocomplete="current-password" required></div>
        <div class="field"><label for="p-new">كلمة المرور الجديدة</label><input id="p-new" name="new" class="ltr" type="password" autocomplete="new-password" required><span class="hint">${r === "student" ? 6 : 8} خانات على الأقل.</span></div>
        <div class="err" hidden></div><button class="btn sm" type="submit">حفظ</button></form></div>
      <button class="btn ghost" id="out">تسجيل الخروج</button>` });
    submit($("#pw", box), async (d) => { await api("password_put", d); $("#pw", box).reset(); toast("تغيّرت كلمة المرور"); });
    $("#out", box).onclick = async () => { try { await api("signout"); } catch (e) {} save(null); SUBJ = null; location.hash = "#/"; };
  }

  /* ------------------------------ المدرّس: يرفع ويخرج ------------------------------ */
  async function uploadPdf(file, bar) {
    const CH = 2 * 1024 * 1024; let up = null, at = 0, i = 0;
    if (!/\.pdf$/i.test(file.name)) throw new Error("اختر ملف PDF");
    if (file.size > 60e6) throw new Error("الملف أكبر من 60 ميغا");
    bar.hidden = false; bar.max = file.size; bar.value = 0;
    for (let off = 0; off < file.size; off += CH, i++) {
      const buf = new Uint8Array(await file.slice(off, off + CH).arrayBuffer()); let bin = "";
      for (let k = 0; k < buf.length; k += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(k, k + 0x8000));
      const body = { i, data: btoa(bin) }; if (i) { body.upload = up; body.at = at; }
      const r = await api("upload", body); up = r.upload; at = r.size; bar.value = at;
    }
    return up;
  }
  async function pageUpload(sid, type) {
    const u = user(), box = page({ title: "رفع محتوى", over: role() === "owner" ? "المالك" : "واجهة المدرّس", nav: "upload" });
    try {
      const subs = (await subjects(true)).filter((s) => (u.subjects || []).includes(s.id));
      if (!subs.length) { box.innerHTML = `<div class="empty">لم تُعيَّن لك مادة بعد. راجع مالك المنصة.</div>`; return; }
      sid = subs.some((s) => s.id === sid) ? sid : subs[0].id; type = TONE[type] ? type : "video";
      const items = await api("items", { subject: sid }), chs = [...new Set(items.map((x) => x.chapter).filter(Boolean))];
      const F = {
        video: `<div class="field"><label for="u-link">رابط يوتيوب</label><input id="u-link" name="link" class="ltr" type="url" placeholder="https://youtu.be/..." required><span class="hint">اجعل الفيديو «غير مدرج» في يوتيوب. الفيديو «الخاص» لا يظهر للطلاب.</span></div>`,
        live: `<div class="field"><label for="u-link">رابط البث في يوتيوب</label><input id="u-link" name="link" class="ltr" type="url" placeholder="https://www.youtube.com/live/..." required><span class="hint">أنشئ البث في يوتيوب «غير مدرج» وانسخ رابطه.</span></div>
          <div class="field"><label for="u-at">موعد البث (بتوقيت بغداد)</label><input id="u-at" name="starts_at" class="ltr" type="datetime-local" required></div>`,
        lesson: `<div class="field"><label for="u-body">نص الدرس</label><textarea id="u-body" name="body" required></textarea></div>`,
        booklet: `<div class="field"><label for="u-file">ملف PDF</label><input id="u-file" name="file" type="file" accept="application/pdf,.pdf"><span class="hint">حتى 60 ميغا. يُرفع على أجزاء، فلا تغلق الصفحة حتى يكتمل.</span></div><progress hidden></progress>
          <div class="field"><label for="u-link">أو رابط الملف</label><input id="u-link" name="link" class="ltr" type="url" placeholder="https://..."></div>`,
      }; F.exam = F.booklet;
      box.innerHTML = `<div class="cols"><form class="card form" id="up">
          <div class="field"><label for="u-sub">المادة</label><select id="u-sub">${subs.map((s) => `<option value="${s.id}"${s.id === sid ? " selected" : ""}>${esc(s.name)}</option>`).join("")}</select></div>
          <div><div class="label" style="margin-bottom:6px">ماذا ترفع؟</div><div class="seg">${TYPES.map((t) => `<a href="#/upload/${sid}/${t[0]}"${t[0] === type ? ' aria-current="true"' : ""}>${t[2]}</a>`).join("")}</div></div>
          <div class="field"><label for="u-ch">الفصل</label><input id="u-ch" name="chapter" list="chs" placeholder="مثال: الفصل الأول"><datalist id="chs">${chs.map((c) => `<option value="${esc(c)}">`).join("")}</datalist></div>
          <div class="field"><label for="u-title">العنوان</label><input id="u-title" name="title" required></div>
          ${F[type]}<div class="err" hidden></div><button class="btn" type="submit">نشر للطلاب</button></form>
        <div><div class="sec" style="margin-top:0"><h2>ما رُفع في هذه المادة</h2><span class="chip">${items.length}</span></div>
          <div class="form" style="margin-top:10px">${items.length ? items.map((x) => `<div class="item"><span class="ic">${ic(I[x.type])}</span><span class="grow"><b>${esc(x.title)}</b><span class="small mute">${esc(TONE[x.type])}${x.chapter ? " · " + esc(x.chapter) : ""}</span></span><button class="btn ghost sm" data-del="${x.id}">حذف</button></div>`).join("") : `<div class="empty">لم يُرفع شيء بعد.</div>`}</div></div></div>`;
      $("#u-sub", box).onchange = (e) => { location.hash = "#/upload/" + e.target.value + "/" + type; };
      submit($("#up", box), async (d) => {
        const body = { subject: sid, type, chapter: d.chapter, title: d.title, link: d.link || "", starts_at: d.starts_at || "", body: d.body || "" };
        const f = $("#u-file", box); if (f && f.files[0]) body.upload = await uploadPdf(f.files[0], $("progress", box));
        await api("item_put", body); toast("نُشر للطلاب"); route();
      });
      $$("[data-del]", box).forEach((b) => twoStep(b, "تأكيد الحذف", async () => { await api("item_del", { id: +b.dataset.del }); toast("حُذف"); route(); }));
    } catch (e) { fail(box, e); }
  }

  /* ------------------------------ المالك ------------------------------ */
  const OTABS = [["", "النظرة العامة"], ["teachers", "المدرّسون والمواد"], ["students", "الطلاب"], ["log", "سجل النشاط"], ["settings", "الإعدادات"]];
  const ACT = { signin: "دخول", signin_fail: "محاولة دخول خاطئة", password_change: "تغيير كلمة المرور", item_add: "رفع محتوى", item_edit: "تعديل محتوى", item_del: "حذف محتوى", teacher_add: "إضافة مدرّس", teacher_edit: "تعديل مدرّس", teacher_del: "حذف مدرّس", subject_put: "تعديل مادة", free_all: "الفترة المجانية", make_cards: "إصدار كارتات" };
  const otabs = (t) => `<div class="seg">${OTABS.map((x) => `<a href="#/owner${x[0] ? "/" + x[0] : ""}"${x[0] === t ? ' aria-current="true"' : ""}>${x[1]}</a>`).join("")}</div>`;
  const tn = (label, v, sub) => `<div class="tile-n"><span>${label}</span><b>${num(v)}</b><small>${sub || ""}</small></div>`;
  async function pageOwner(tab) {
    tab = OTABS.some((x) => x[0] === tab) ? tab : "";
    const box = page({ title: OTABS.find((x) => x[0] === tab)[1], over: "لوحة المالك", nav: "owner" });
    try {
      let h = otabs(tab);
      if (tab === "") {
        const s = await api("stats"), mx = Math.max(1, ...s.signups.map((x) => x.n));
        h += `<div class="tiles">${tn("الطلاب المسجّلون", s.students, "الجدد اليوم: " + s.new_today + " · هذا الأسبوع: " + s.new_week)}${tn("دخلوا اليوم", s.active_today, "هذا الأسبوع: " + s.active_week)}
          ${tn("أسئلة حُلّت اليوم", s.attempts_today.n, "نسبة الصواب: " + (s.attempts_today.pct == null ? "—" : s.attempts_today.pct + "%"))}${tn("دخول خاطئ اليوم", s.failed_logins_today, "المدرّسون: " + s.teachers)}</div>
          <div class="note">${s.free_all ? "الفترة المجانية مفعّلة: كل الفصول مفتوحة لكل طالب مسجّل." : "الفترة المجانية متوقفة: الفصول تُفتح بالكارت."} <a href="#/owner/settings">تغيير</a></div>
          <div class="cols"><div class="card"><h2 style="font-size:16px;margin-bottom:10px">التسجيل في آخر 14 يوماً</h2>${s.signups.length ? `<div class="bars" role="img" aria-label="عدد المسجّلين كل يوم">${s.signups.map((x) => `<i style="height:${Math.round((100 * x.n) / mx)}%" title="${esc(x.day)}: ${x.n}"></i>`).join("")}</div><p class="small mute">${esc(s.signups[0].day)} ← ${esc(s.signups[s.signups.length - 1].day)} · أعلى يوم: ${mx}</p>` : `<p class="mute small">لا تسجيل جديد.</p>`}</div>
          <div class="card"><h2 style="font-size:16px;margin-bottom:4px">ما رُفع في كل مادة</h2><div class="rows">${s.items.map((x) => `<a class="row" href="#/s/${x.id}"><span class="grow">${esc(x.name)}</span><span class="${x.n ? "" : "mute"}">${x.n ? x.n + " · آخر رفع " + esc(when(x.last)) : "لا شيء بعد"}</span></a>`).join("")}</div></div></div>
          <div class="card"><h2 style="font-size:16px;margin-bottom:4px">أداء الفيزياء حسب الفصل</h2>${s.by_chapter.length ? `<div class="scroll"><table class="tbl"><tr><th>الفصل</th><th>الطلاب</th><th>المحاولات</th><th>نسبة الصواب</th></tr>${s.by_chapter.map((c) => `<tr><td>${c.chapter}</td><td>${c.students}</td><td>${c.n}</td><td>${c.pct == null ? "—" : c.pct + "%"}</td></tr>`).join("")}</table></div>` : `<p class="mute small">لا محاولات بعد.</p>`}</div>
          <p class="small mute">الكارتات الصادرة: ${s.cards.made} · المفعّلة: ${s.cards.used}</p>`;
      } else if (tab === "teachers") {
        const [ts, subs] = await Promise.all([api("teachers"), subjects(true)]), nm = (id) => (subs.find((s) => s.id === id) || {}).name || "؟";
        h += `<div class="cols"><div class="form">${ts.map((t) => `<div class="card"><div class="row" style="border:0"><span class="grow"><b>${esc(t.name)}</b> ${t.role === "owner" ? '<span class="chip spark">المالك</span>' : ""}<br><span class="small mute ltr">${esc(t.phone)}</span> <span class="small mute">· آخر دخول ${esc(when(t.last_at))}</span><br><span class="small">${t.subjects.length ? t.subjects.map(nm).map(esc).join("، ") : "بلا مادة"}</span></span>${t.role === "teacher" ? `<button class="btn ghost sm" data-del="${t.id}">حذف</button>` : ""}</div></div>`).join("")}
          <div class="card"><h2 style="font-size:16px;margin-bottom:4px">المواد ومدرّسوها</h2><div class="rows">${subs.map((s) => `<div class="row"><span>${esc(s.name)}</span><span class="${s.teachers.length ? "" : "mute"}">${s.teachers.length ? esc(s.teachers.join("، ")) : "لم يُعيَّن مدرّس"}</span></div>`).join("")}</div></div></div>
          <form class="card form" id="tf"><h2 style="font-size:17px">إضافة مدرّس</h2>
            <div class="field"><label for="t-name">الاسم</label><input id="t-name" name="name" required></div>
            <div class="field"><label for="t-phone">رقم الهاتف</label><input id="t-phone" name="phone" class="ltr" type="tel" inputmode="numeric" placeholder="07xx xxx xxxx" required></div>
            <div class="field"><label for="t-pass">كلمة المرور</label><input id="t-pass" name="password" class="ltr" type="text" autocomplete="off" required><span class="hint">8 خانات على الأقل. أعطها للمدرّس، ويغيّرها من «حسابي».</span></div>
            <div><div class="label" style="margin-bottom:6px">موادّه</div><div class="checks">${subs.map((s) => `<label><input type="checkbox" value="${s.id}"> ${esc(s.name)}</label>`).join("")}</div></div>
            <div class="err" hidden></div><button class="btn" type="submit">إضافة المدرّس</button>
            <p class="small mute">المدرّس يرفع محتوى موادّه فقط، ولا يرى الحسابات ولا الكارتات ولا الأرقام.</p></form></div>`;
        box.innerHTML = h;
        submit($("#tf", box), async (d) => { await api("teacher_put", { name: d.name, phone: d.phone, password: d.password, subjects: $$(".checks input:checked", box).map((c) => +c.value) }); toast("أُضيف المدرّس"); route(); });
        $$("[data-del]", box).forEach((b) => twoStep(b, "تأكيد الحذف", async () => { await api("teacher_del", { id: +b.dataset.del }); toast("حُذف حساب المدرّس، وبقي ما رفعه"); route(); }));
        return;
      } else if (tab === "students") {
        const st = await api("overview");
        h += `<div class="field"><label for="q">بحث</label><input id="q" type="search" placeholder="اسم الطالب أو رقم الهاتف"></div><p class="small mute" id="cnt"></p>
          <div class="card scroll"><table class="tbl"><thead><tr><th>الطالب</th><th>الهاتف</th><th>آخر نشاط</th><th>المحاولات</th><th>الصواب</th><th>الفصول</th></tr></thead><tbody id="tb"></tbody></table></div>`;
        box.innerHTML = h;
        const draw = () => { const q = $("#q", box).value.trim(), l = st.filter((x) => !q || (x.name || "").includes(q) || (x.phone || "").includes(q) || (x.student_no || "").includes(q));
          $("#cnt", box).textContent = l.length + " من " + st.length + " طالباً";
          $("#tb", box).innerHTML = l.slice(0, 300).map((x) => `<tr><td><b>${esc(x.name)}</b>${x.section ? `<br><span class="small mute">${esc(x.section)}</span>` : ""}</td><td class="ltr">${esc(x.phone || x.student_no || "—")}</td><td>${esc(when(x.last_at))}</td><td>${x.attempts}</td><td>${x.avg_pct == null ? "—" : x.avg_pct + "%"}</td><td>${x.chapters.length ? x.chapters.join("، ") : "—"}</td></tr>`).join("") || `<tr><td colspan="6" class="mute">لا نتائج.</td></tr>`; };
        $("#q", box).oninput = draw; draw(); return;
      } else if (tab === "log") {
        const l = await api("audit");
        h += l.length ? `<div class="card scroll"><table class="tbl"><tr><th>الوقت</th><th>الحدث</th><th>مَن</th><th>التفاصيل</th><th>العنوان</th></tr>${l.map((x) => `<tr><td>${esc(when(x.at))}</td><td>${x.action === "signin_fail" ? '<span class="chip warn">' : "<span>"}${esc(ACT[x.action] || x.action)}</span></td><td>${esc(x.name || "—")}</td><td>${esc(x.detail || "")}</td><td class="ltr small mute">${esc(x.ip || "")}</td></tr>`).join("")}</table></div>` : `<div class="empty">لا أحداث بعد.</div>`;
      } else {
        const [cfg, subs] = await Promise.all([api("settings"), subjects(true)]);
        h += `<div class="cols"><div class="card form"><h2 style="font-size:17px">الفترة المجانية</h2><p>${cfg.free_all ? "مفعّلة الآن: كل الفصول مفتوحة لكل طالب مسجّل." : "متوقفة الآن: الفصول تُفتح بالكارت، والفصل الأول مجاني."}</p>
            <button class="btn ${cfg.free_all ? "ghost" : ""}" id="free">${cfg.free_all ? "إنهاء الفترة المجانية" : "تفعيل الفترة المجانية"}</button></div>
          <form class="card form" id="sf"><h2 style="font-size:17px">إضافة مادة</h2><div class="field"><label for="s-name">اسم المادة</label><input id="s-name" name="name" required></div><div class="err" hidden></div><button class="btn sm" type="submit">إضافة</button>
            <p class="small mute">المواد الحالية: ${subs.map((s) => esc(s.name)).join("، ")}.</p></form></div>
          <div class="card form"><h2 style="font-size:17px">الكارتات وقائمة الصف وأسئلة الفيزياء</h2><p class="mute">إصدار الكارتات ورفع قائمة الطلاب وملفات أسئلة الفيزياء ما زالت في اللوحة السابقة، وهي لك وحدك.</p><a class="btn ghost" href="${OLD}#/teacher">فتح اللوحة السابقة</a></div>`;
        box.innerHTML = h;
        twoStep($("#free", box), cfg.free_all ? "تأكيد: إغلاق الفصول المدفوعة" : "تأكيد: فتح كل الفصول", async () => { await api("settings_put", { free_all: !cfg.free_all }); toast("حُفظ"); route(); });
        submit($("#sf", box), async (d) => { await api("subject_put", { name: d.name }); toast("أُضيفت المادة"); route(); });
        return;
      }
      box.innerHTML = h;
    } catch (e) { fail(box, e); }
  }

  /* ------------------------------ التوجيه ------------------------------ */
  function route() {
    const p = (location.hash || "#/").slice(2).split("?")[0].split("/"), u = user(), r = role();
    if (!u) { if (p[0] === "login") return pageAuth(false); if (p[0] === "signup") return pageAuth(true); if (p[0] !== "") { location.hash = "#/login"; return; } return pageSplash(); }
    switch (p[0]) {
      case "home": return pageHome();
      case "s": return p[2] === "t" ? pageSubject(+p[1], p[3]) : p[2] ? pageItem(+p[1], +p[2]) : pageSubject(+p[1]);
      case "live": return pageLive();
      case "me": return pageMe();
      case "upload": if (r !== "student") return pageUpload(+p[1], p[2]); break;
      case "owner": if (r === "owner") return pageOwner(p[1] || ""); break;
    }
    location.hash = "#/home";
  }
  addEventListener("hashchange", route);
  // الضغط على تبويب الصفحة الحالية يحدّثها
  addEventListener("click", (e) => { const l = e.target.closest && e.target.closest(".nav a"); if (l && l.getAttribute("href") === location.hash) { e.preventDefault(); route(); } });
  // جلسة أُنشئت في الواجهة السابقة لا تحمل الدور ولا المواد: تُحدَّث بيانات الحساب من الخادم عند الفتح
  if (S && (!S.user.role || (S.user.role !== "student" && !S.user.subjects))) api("me").then((u) => { if (S) { save({ token: S.token, user: u }); route(); } }).catch(() => {});
  route();
})();
