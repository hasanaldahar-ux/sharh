// طبقة البيانات: وضعان بنفس الواجهة
//  - php: خادم «فهم» (server/api.php) على fahmiq.com: الحسابات والدرجات والتقدم والكارتات والفصول المدفوعة
//  - live: Supabase (قديم، احتياطي)
//  - demo: كل شيء في ذاكرة الهاتف، لتجربة المنصة قبل ربط الخادم
(function () {
  const C = window.PLATFORM_CONFIG || {};
  // رقم نسخة الملفات (يكتبه tools/stamp.js في index.html). VQ يُلحقه بكل ما يُحمَّل لاحقاً (محتوى، رسوم، مكتبات)،
  // فيتغير الرابط مع كل نشر ولا يبقى المتصفح على ملف قديم حفظه. بلا رقم (نسخة الصف) تبقى الروابط كما هي.
  const KV = (window.KV = document.documentElement.getAttribute("data-v") || "");
  const VQ = (window.VQ = (u) => (KV ? u + (u.indexOf("?") < 0 ? "?" : "&") + "v=" + KV : u));
  const LIVE = !!(C.supabaseUrl && C.supabaseAnonKey);
  let PHP = false; try { PHP = C.backend === "php" && ((C.phpHosts || []).includes(location.hostname) || localStorage.getItem("fahm-php") === "1"); } catch (e) {}
  const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  // أرقام عربية/فارسية إلى لاتينية، والهاتف العراقي إلى صيغة واحدة 07XXXXXXXXX
  const latin = (s) => String(s || "").replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
  function normPhone(p) {
    let d = latin(p).replace(/\D/g, "");
    if (d.startsWith("00964")) d = d.slice(5); else if (d.startsWith("964")) d = d.slice(3);
    if (d.length === 10 && d[0] === "7") d = "0" + d;
    if (!/^07\d{9}$/.test(d)) throw new Error("اكتب رقم الهاتف العراقي كاملاً، مثل 07701234567");
    return d;
  }
  const phoneEmail = (p) => "p" + normPhone(p) + "@" + (C.emailDomain || "fahmiq.com");
  const normCode = (c) => latin(c).toUpperCase().replace(/[^A-Z0-9]/g, "");

  // محتوى الفصول: أسئلة الاختيار (quiz) وبنك الملزمة (bank) والمسائل (problems)
  //  - نسخة الفلاش: كل شيء داخل content.js (المتصفح يمنع قراءة JSON من file://)
  //  - بعد تشغيل الخادم وضبط protectedContent: true يُطلب الفصل المدفوع من الخادم، والخادم يتحقق من الاشتراك أولاً
  //  - wz: المسائل الوزارية المحلولة (tools/build_wz.js). منشورة أصلاً في صفحات شرح الواجبات، فتُقرأ من الموقع دائماً ولا تُطلب من الخادم
  const PATH = { quiz: (ch) => "content/ch" + ch + ".json", bank: (ch) => "content/bank/ch" + ch + ".json", problems: (ch) => "content/problems/ch" + ch + ".json", wz: (ch) => "content/wz/ch" + ch + ".json" };
  const LIST = ["problems", "wz"]; // محتوى على هيئة { ch, items }: الفصل الذي لا ملف له قائمته فارغة
  const FREE = C.freeChapters || [1];
  async function getC(kind, ch) {
    const W = window.CONTENT;
    if (W) return kind === "quiz" ? W["ch" + ch] : (W[kind] || {})["ch" + ch] || (LIST.includes(kind) ? { ch, items: [] } : undefined);
    if (PHP && !FREE.includes(+ch) && kind !== "wz") {
      // الفصل المدفوع من الخادم بعد التحقق من الاشتراك؛ وإن لم يُرفع بعد إلى الخادم يُقرأ من الموقع مؤقتاً
      try { return await php.call("content", { ch: +ch, kind }); }
      catch (e) { if (e.status !== 404) throw e; }
    }
    if (LIVE && C.protectedContent && !FREE.includes(+ch) && kind !== "wz") {
      if (!sess) throw new Error("سجّل الدخول أولاً");
      return http("/functions/v1/chapter-content", { method: "POST", body: JSON.stringify({ ch: +ch, kind }) });
    }
    const r = await fetch(VQ(PATH[kind](ch)));
    if (!r.ok) { if (LIST.includes(kind) && r.status === 404) return { ch, items: [] }; throw new Error("تعذّر تحميل أسئلة الفصل"); }
    return r.json();
  }
  const content = (ch) => getC("quiz", ch);

  /* ------------------------------ live ------------------------------ */
  const SK = "plat-session";
  let sess = null;
  try { sess = JSON.parse(localStorage.getItem(SK) || "null"); } catch (e) {}
  const save = (s) => { sess = s; s ? localStorage.setItem(SK, JSON.stringify(s)) : localStorage.removeItem(SK); };

  async function http(path, opts = {}, auth = true) {
    const h = { apikey: C.supabaseAnonKey, "Content-Type": "application/json", ...(opts.headers || {}) };
    if (auth && sess) h.Authorization = "Bearer " + sess.access_token;
    let r;
    try { r = await fetch(C.supabaseUrl + path, { ...opts, headers: h }); }
    catch (e) { throw new Error("لا يوجد اتصال بالإنترنت"); }
    if (r.status === 401 && auth && sess && !opts._retried) { await refresh(); return http(path, { ...opts, _retried: true }, auth); }
    const t = await r.text(); let j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
    if (!r.ok) throw new Error(arabicError(j) || "حدث خطأ، حاول مرة أخرى");
    return j;
  }
  function arabicError(j) {
    const m = j && (j.error || j.msg || j.message || j.error_description);
    if (!m) return "";
    if (/Invalid login credentials/i.test(m)) return "رقم الهاتف أو كلمة المرور غير صحيحة";
    if (/already registered|already been registered/i.test(m)) return "هذا الرقم مسجل من قبل. اختر «دخول»";
    if (/Password should be/i.test(m)) return "كلمة المرور قصيرة، اكتب ٦ أحرف أو أرقام على الأقل";
    if (/JWT|token/i.test(m)) return "انتهت الجلسة، سجّل الدخول مرة أخرى";
    return m;
  }
  async function refresh() {
    try {
      const j = await http("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: JSON.stringify({ refresh_token: sess.refresh_token }) }, false);
      save({ ...sess, access_token: j.access_token, refresh_token: j.refresh_token });
    } catch (e) { save(null); throw new Error("انتهت الجلسة، سجّل الدخول مرة أخرى"); }
  }
  async function loadMe(tokens) {
    save({ ...tokens });
    const u = await http("/auth/v1/user");
    const p = await http("/rest/v1/profiles?select=kind,name,student_no,section,phone&id=eq." + u.id);
    if (!p || !p[0]) { save(null); throw new Error("الحساب غير مكتمل، راجع الأستاذ"); }
    save({ ...tokens, user: { id: u.id, ...p[0] } });
    return sess.user;
  }
  const rpc = (fn, args) => http("/rest/v1/rpc/" + fn, { method: "POST", body: JSON.stringify(args || {}) });

  const live = {
    mode: "live",
    user: () => (sess && sess.user) || null,
    async schoolLogin(a) {
      const j = await http("/functions/v1/school-login", { method: "POST", body: JSON.stringify(a), headers: { Authorization: "Bearer " + C.supabaseAnonKey } }, false);
      if (j.need_pin) return j;
      return loadMe(j.session);
    },
    async signUp({ name, phone, password }) {
      if (!name || name.trim().length < 3) throw new Error("اكتب اسمك الثلاثي");
      const j = await http("/auth/v1/signup", { method: "POST", body: JSON.stringify({ email: phoneEmail(phone), password, data: { kind: "public", name: name.trim(), phone: normPhone(phone) } }) }, false);
      if (!j.access_token) throw new Error("أُنشئ الحساب. اضغط «دخول» الآن");
      return loadMe(j);
    },
    async signIn({ phone, password }) {
      const j = await http("/auth/v1/token?grant_type=password", { method: "POST", body: JSON.stringify({ email: phoneEmail(phone), password }) }, false);
      return loadMe(j);
    },
    async signOut() { try { await http("/auth/v1/logout", { method: "POST" }); } catch (e) {} save(null); },
    chapters: () => rpc("my_chapters"),
    async redeem(code) { const j = await rpc("redeem_card", { p_code: normCode(code) }); if (j && j.error) throw new Error(j.error); return j; },
    saveAttempt: (a) => http("/rest/v1/attempts", { method: "POST", body: JSON.stringify({ ...a, user_id: sess.user.id }), headers: { Prefer: "return=minimal" } }),
    myAttempts: () => http("/rest/v1/attempts?select=chapter,kind,score,total,created_at&user_id=eq." + sess.user.id + "&order=created_at.desc&limit=200"),
    teacherOverview: () => rpc("teacher_overview"),
    // أسماء الطلاب: للأستاذ فقط (محمية في قاعدة البيانات)
    async roster() {
      if (!sess || !sess.user || sess.user.kind !== "teacher") return null;
      const rows = await http("/rest/v1/roster?select=school,section,name&order=school.asc,section.asc,ord.asc,name.asc");
      const m = new Map();
      for (const r of rows || []) { const k = r.school + " " + r.section; if (!m.has(k)) m.set(k, []); m.get(k).push(r.name); }
      return { sections: [...m].map(([name, students]) => ({ name, students })) };
    },
    makeCards: (n, plan, chapter, batch, seller) => rpc("make_cards", { p_count: n, p_plan: plan, p_chapter: chapter, p_batch: batch, p_seller: seller }),
    content,
  };


  /* ------------------------------ php: خادم «فهم» ------------------------------ */
  const PK = "fahm-session";
  let ps = null; try { ps = JSON.parse(localStorage.getItem(PK) || "null"); } catch (e) {}
  const psave = (s) => { ps = s; s ? localStorage.setItem(PK, JSON.stringify(s)) : localStorage.removeItem(PK); };
  const php = {
    mode: "live", backend: "php",
    async call(a, body) {
      const h = { "Content-Type": "application/json" }; if (ps) h.Authorization = "Bearer " + ps.token;
      let r; try { r = await fetch((C.apiUrl || "server/api.php") + "?a=" + a, { method: "POST", headers: h, body: JSON.stringify(body || {}) }); }
      catch (e) { throw new Error("لا يوجد اتصال بالإنترنت"); }
      let j = null; try { j = await r.json(); } catch (e) {}
      if (r.status === 401 && ps) { psave(null); }
      if (!r.ok) { const er = new Error((j && j.error) || "حدث خطأ في الخادم، حاول مرة أخرى"); er.status = r.status; throw er; }
      return j;
    },
    user: () => (ps && ps.user) || null,
    async schoolLogin(a) { const j = await this.call("school", a); if (j.need_pin) return j; psave(j); return j.user; },
    async signUp(a) { const j = await this.call("signup", a); psave(j); return j.user; },
    async signIn(a) { const j = await this.call("signin", a); psave(j); return j.user; },
    async setup(a) { const j = await this.call("setup", a); psave(j); return j.user; },
    status: () => php.call("status"),
    async signOut() { try { await this.call("signout"); } catch (e) {} psave(null); },
    chapters: () => php.call("chapters"),
    redeem: (code) => php.call("redeem", { code }),
    saveAttempt: (a) => php.call("attempt", a),
    myAttempts: () => php.call("attempts"),
    teacherOverview: () => php.call("overview"),
    weekly: () => php.call("weekly"),
    roster: async () => (ps && ps.user && ps.user.kind === "teacher" ? php.call("roster") : null),
    rosterPut: (sections) => php.call("roster_put", { sections }),
    contentPut: (ch, kind, data) => php.call("content_put", { ch, kind, data }),
    contentList: () => php.call("content_list"),
    makeCards: (count, plan, chapter, batch, seller) => php.call("make_cards", { count, plan, chapter, batch, seller }),
    // التقدم (المستوى والبطاقات والأيام) يُحفظ على الخادم أيضاً ليبقى عند تغيير الهاتف
    profilePut: async (a) => { const u = await php.call("profile_put", a); if (ps) psave({ token: ps.token, user: u }); return u; },
    visit: (src) => php.call("visit", { src }).catch(() => {}),
    guestVisits: async () => (await php.call("stats")).visits,
    schools: (gov) => php.call("schools", { gov }).catch(() => []),
    async quick(a) { const j = await this.call("quick", a); psave(j); return j.user; },
    claim: async (a) => { const u = await php.call("claim", a); if (ps) psave({ token: ps.token, user: u }); return u; },
    async sso(t) { const j = await this.call("sso", { t }); psave(j); return j.user; },
    stats: () => php.call("stats"),
    ckey: () => php.call("ckey"),
    site: () => php.call("site"), sitePut: (v) => php.call("site_put", v), // إعدادات لوحة التحكم (admin.test.js)
    uInfo: (user) => php.call("u_info", { user }), uAdmin: (user, op) => php.call("u_admin", { user, op }),
    msgSend: (body) => php.call("msg_send", { body }), msgMine: () => php.call("msg_mine"), msgUnread: () => php.call("msg_unread"), // مراسلة الأستاذ
    msgInbox: () => php.call("msg_inbox"), msgThread: (user) => php.call("msg_thread", { user }), msgReply: (user, body) => php.call("msg_reply", { user, body }),
    pushKey: () => php.call("push_key"), pushSub: (sub) => php.call("push_sub", sub), pushStats: () => php.call("push_stats"), pushSend: (m) => php.call("push_send", m), // الإشعارات
    review: () => php.call("review"), reviewOk: (id) => php.call("review_ok", { id }), reviewDel: (id) => php.call("review_del", { id }), // حسابات للمراجعة (الأستاذ) // مفتاح تشفير نسخة الهاتف (sw.js)
    pullProg: () => php.call("progress_get"),
    pushProg: (data) => php.call("progress_put", { data }),
    content,
    // امتحان يصحّحه الأستاذ: الطالب يرسل صور ورقته، والأستاذ يصحّحها من لوحته (الأوامر paper_* في server/api.php)
    async blob(a, body) { // جواب ملف (صورة الورقة) لا JSON
      const h = { "Content-Type": "application/json" }; if (ps) h.Authorization = "Bearer " + ps.token;
      let r; try { r = await fetch((C.apiUrl || "server/api.php") + "?a=" + a, { method: "POST", headers: h, body: JSON.stringify(body || {}) }); }
      catch (e) { throw new Error("لا يوجد اتصال بالإنترنت"); }
      if (!r.ok) { let j = null; try { j = await r.json(); } catch (e) {} const er = new Error((j && j.error) || "تعذّر تحميل الملف"); er.status = r.status; throw er; }
      return r.blob();
    },
    // صفّي (خانة طلاب الأمراء): الواجبات التي يرسلها الأستاذ إلى الشعب، و«أين وصلنا»، ولوحة كل شعبة (الأوامر class_*/task_*/sec_* في server/api.php)
    // المسابقة المباشرة (الأوامر room_* في server/api.php)
    room: { peek: (code) => php.call("room_peek", { code }), create: (o) => php.call("room_new", o), get: (code) => php.call("room", { code }), join: (code) => php.call("room_join", { code }),
      start: (code) => php.call("room_start", { code }), answer: (code, i, k) => php.call("room_ans", { code, i, k }), again: (code) => php.call("room_again", { code }) },
    classMe: () => php.call("class_me"),
    classSecs: () => php.call("class_secs"),
    reachPut: (o) => php.call("reach_put", o),
    secFix: (id, sec) => php.call("sec_fix", { id, sec }),
    taskPut: (t) => php.call("task_put", t),
    taskDel: (id) => php.call("task_del", { id }),
    taskList: () => php.call("task_list"),
    taskGet: (id) => php.call("task_get", { id }),
    taskSubmit: (o) => php.call("task_submit", o),
    secView: (sec) => php.call("sec_view", { sec }),
    paperCan: () => php.call("paper_can").catch(() => ({ can: false })),
    paperNew: (exam) => php.call("paper_new", { exam }),
    async paperPage(id, blob, type) { // الصورة في طلب واحد، وملف PDF أجزاءً متتالية (كل جزء ١٫٤ ميغا). إن انقطع رفع الملف حُذف ما رُفع منه
      if (type !== "pdf") return php.call("paper_page", { id, type, data: await b64(blob) });
      const CH = 1400000; let r = null;
      try { for (let at = 0; at < blob.size; at += CH) { const data = await b64(blob.slice(at, at + CH)); r = await php.call("paper_page", at ? { id, type, n: r.n, at, data } : { id, type, data }); } }
      catch (e) { if (r) php.call("paper_page_del", { id, n: r.n }).catch(() => {}); throw e; }
      return r;
    },
    paperPageDel: (id, n) => php.call("paper_page_del", { id, n }),
    paperDone: (id, secs) => php.call("paper_done", { id, secs }),
    papersMine: () => php.call("paper_mine"),
    paperGet: (id) => php.call("paper_get", { id }),
    paperFile: (id, n) => php.blob("paper_file", { id, n }),
    paperDel: (id) => php.call("paper_del", { id }),
    paperList: (status) => php.call("paper_list", { status }),
    paperMark: (id, marks, note) => php.call("paper_mark", { id, marks, note }),
    paperBack: (id, note) => php.call("paper_back", { id, note }),
    papersFrom: async () => (await php.call("settings")).papers,
    papersPut: (from) => php.call("papers_put", { from }),
  };
  const b64 = (blob) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1] || ""); r.onerror = () => no(new Error("تعذّر قراءة الملف")); r.readAsDataURL(blob); });

  /* ------------------------------ demo ------------------------------ */
  const DK = "plat-demo";
  const load = () => {
    let d = null; try { d = JSON.parse(localStorage.getItem(DK) || "null"); } catch (e) {}
    if (!d) d = { users: [{ id: "t", kind: "teacher", name: "الأستاذ عبد الحسن الدهر", phone: "07700000000", password: "teacher" }],
                  cur: null, attempts: [], subs: [], cards: { DEMOCH2: { plan: "chapter", chapter: 2 }, DEMOYEAR: { plan: "year" } } };
    return d;
  };
  const store = (d) => localStorage.setItem(DK, JSON.stringify(d));
  const me = (d) => d.users.find((u) => u.id === d.cur) || null;
  const wait = () => new Promise((r) => setTimeout(r, 250));
  const demo = {
    mode: "demo",
    user() { const d = load(); const u = me(d); return u && { id: u.id, kind: u.kind, name: u.name, student_no: u.student_no, section: u.section, phone: u.phone, school: u.school, gov: u.gov, sec_fix: u.sec_fix, ref: "f" + String(u.id).slice(-4) }; },
    async profilePut({ school, gov }) { const d = load(); const u = me(d); u.school = school; u.gov = gov; store(d); return this.user(); },
    visit: async (src) => { try { const V = JSON.parse(localStorage.getItem("plat-demo-visits") || "[]"), d = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10), r = V.find((x) => x.day === d && x.src === src);
      if (r) r.n++; else V.push({ day: d, src, n: 1 }); localStorage.setItem("plat-demo-visits", JSON.stringify(V)); } catch (e) {} },
    guestVisits: async () => { try { return JSON.parse(localStorage.getItem("plat-demo-visits") || "[]"); } catch (e) { return []; } },
    async schoolLogin(a) {
      await wait(); const d = load();
      if (a.code !== undefined && !/^\d{4,6}$/.test(latin(a.pin || ""))) throw new Error("رقم الطالب أو الرمز السري غير صحيح");
      if (a.token && !a.pin && /pin/i.test(a.token)) return { need_pin: true, name: "طالب تجريبي" };
      const no = a.code ? latin(a.code) : "1001";
      let u = d.users.find((x) => x.student_no === no);
      if (!u) { u = { id: "s" + no, kind: "school", name: "طالب تجريبي (" + no + ")", student_no: no, section: "أ" }; d.users.push(u); }
      d.cur = u.id; store(d); return this.user();
    },
    async signUp({ name, phone, password, school, gov }) {
      await wait(); const d = load(); const ph = normPhone(phone);
      if (!name || name.trim().length < 3) throw new Error("اكتب اسمك الثلاثي");
      if (!password || password.length < 6) throw new Error("كلمة المرور قصيرة، اكتب ٦ أحرف أو أرقام على الأقل");
      if (d.users.some((u) => u.phone === ph)) throw new Error("هذا الرقم مسجل من قبل. اختر «دخول»");
      const u = { id: "p" + ph, kind: "public", name: name.trim(), phone: ph, password, school, gov }; d.users.push(u); d.cur = u.id; store(d); return this.user();
    },
    async signIn({ phone, password }) {
      await wait(); const d = load(); const ph = normPhone(phone);
      const u = d.users.find((x) => x.phone === ph && x.password === password);
      if (!u) throw new Error("رقم الهاتف أو كلمة المرور غير صحيحة");
      d.cur = u.id; store(d); return this.user();
    },
    async signOut() { const d = load(); d.cur = null; store(d); },
    async chapters() {
      const d = load(); const u = me(d); if (!u) return [];
      if (u.kind !== "public" || d.subs.some((s) => s.user === u.id && s.plan === "year")) return ALL;
      return [...new Set([1, ...d.subs.filter((s) => s.user === u.id).map((s) => s.chapter)])].sort();
    },
    async redeem(code) {
      await wait(); const d = load(); const k = normCode(code); const c = d.cards[k];
      if (!c) throw new Error("رقم الكارت غير صحيح");
      if (c.used) throw new Error("هذا الكارت مستعمل من قبل");
      c.used = d.cur; d.subs.push({ user: d.cur, plan: c.plan, chapter: c.chapter }); store(d);
      return { plan: c.plan, chapter: c.chapter || null, chapters: await this.chapters() };
    },
    async saveAttempt(a) { const d = load(); d.attempts.push({ ...a, user: d.cur, created_at: new Date().toISOString() }); store(d); },
    async myAttempts() { const d = load(); return d.attempts.filter((a) => a.user === d.cur).reverse(); },
    async teacherOverview() {
      const d = load(); if (!me(d) || me(d).kind !== "teacher") throw new Error("للأستاذ فقط");
      return d.users.filter((u) => u.kind !== "teacher").map((u) => {
        const at = d.attempts.filter((a) => a.user === u.id);
        return { id: u.id, kind: u.kind, name: u.name, phone: u.phone, student_no: u.student_no, section: u.section, attempts: at.length,
          avg_pct: at.length ? Math.round(at.reduce((s, a) => s + (100 * a.score) / a.total, 0) / at.length) : null,
          last_at: at.length ? at[at.length - 1].created_at : null, chapters: [...new Set(at.map((a) => a.chapter))].sort() };
      });
    },
    async makeCards(n, plan, chapter, batch, seller) {
      const d = load(); const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; const out = [];
      for (let i = 0; i < n; i++) {
        const b = crypto.getRandomValues(new Uint8Array(12)); const k = [...b].map((x) => A[x % 32]).join("");
        d.cards[k] = { plan, chapter: plan === "chapter" ? chapter : null, batch, seller }; out.push(k);
      }
      store(d); return out;
    },
    content,
    // صفّي في الوضع التجريبي: الواجبات وتسليماتها و«أين وصلنا» في ذاكرة المتصفح (plat-demo-class)، بقواعد الخادم نفسها
    async classMe() { const u = me(load()), sec = secOf(u); if (!sec) return { sec: null }; const K = dcLoad();
      return { sec, label: secLabel(sec), reach: K.reach[sec] || null, now: now3(), tasks: K.tasks.filter((t) => t.secs.includes(sec)).slice().reverse().map((t) => ({ ...dcRow(t), mine: dcSub(K.subs.find((x) => x.task === t.id && x.user === u.id)) })) }; },
    async classSecs() { dcOwner(); const K = dcLoad(), by = dcBy(), d = load();
      return Object.keys(by).sort().map((sec) => ({ sec, label: secLabel(sec), n: by[sec].length, open: K.tasks.filter((t) => t.due_at > now3() && t.secs.includes(sec)).length, reach: K.reach[sec] || null,
        active: by[sec].filter((u) => d.attempts.some((a) => a.user === u.id && Date.now() - Date.parse(a.created_at) < 7 * 864e5)).length })); },
    async reachPut(o) { dcOwner(); if (!o.secs || !o.secs.length) throw new Error("اختر الشعبة"); if (!ALL.includes(o.ch)) throw new Error("الفصل غير صالح");
      const K = dcLoad(), chs = [...new Set((o.chs || []).concat(o.ch))].sort((a, b) => a - b); o.secs.forEach((x) => (K.reach[x] = { chs, ch: o.ch, t: o.t || "", title: o.title || "" })); dcSave(K); return { ok: true }; },
    async secFix(id, sec) { dcOwner(); const d = load(), u = d.users.find((x) => x.id === id && x.kind === "school"); if (!u) throw new Error("الطالب غير موجود"); u.sec_fix = sec || null; store(d); return { ok: true }; },
    async taskPut(t) { dcOwner(); if (!["prep", "hw", "quiz", "exam", "monthly", "mid", "wz"].includes(t.kind)) throw new Error("نوع الواجب غير صالح"); if (!t.secs || !t.secs.length) throw new Error("اختر الشعبة");
      if (!t.items || !t.items.length) throw new Error("أسئلة الواجب غير صالحة"); if (!/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}/.test(t.due || "")) throw new Error("الموعد غير صالح");
      const K = dcLoad(), id = ++K.seq; K.tasks.push({ id, kind: t.kind, title: t.title || "واجب", secs: [...new Set(t.secs)], items: t.items, min: Math.max(0, Math.min(240, t.min | 0)),
        due_at: (t.due.replace("T", " ") + ":00").slice(0, 19), created_at: now3(), note: t.note || "", topic: t.topic || null }); dcSave(K); return { id }; },
    async taskDel(id) { dcOwner(); const K = dcLoad(); K.tasks = K.tasks.filter((t) => t.id !== +id); K.subs = K.subs.filter((x) => x.task !== +id); dcSave(K); return { ok: true }; },
    async taskList() { dcOwner(); const K = dcLoad(), by = dcBy();
      return K.tasks.slice().reverse().map((t) => { const S = K.subs.filter((x) => x.task === t.id);
        return { ...dcRow(t), labels: t.secs.map(secLabel), assigned: t.secs.reduce((n, x) => n + (by[x] || []).length, 0), done: S.length, pct: S.length ? Math.round(S.reduce((a, x) => a + (100 * x.score) / x.total, 0) / S.length) : null }; }); },
    async taskGet(id) { const u = me(load()), K = dcLoad(), t = K.tasks.find((x) => x.id === +id), full = t && { ...dcRow(t), items: t.items };
      if (u && u.kind === "teacher") { if (!t) throw new Error("الواجب غير موجود"); const by = dcBy();
        return { task: full, now: now3(), rows: t.secs.flatMap((sec) => (by[sec] || []).map((x) => ({ id: x.id, name: x.name, sec, label: secLabel(sec), sub: dcSub(K.subs.find((y) => y.task === t.id && y.user === x.id), true) }))) }; }
      if (!t || !t.secs.includes(secOf(u))) throw new Error("الواجب غير موجود");
      return { task: full, now: now3(), mine: dcSub(K.subs.find((y) => y.task === t.id && y.user === u.id), true) }; },
    async taskSubmit(o) { const d = load(), u = me(d), K = dcLoad(), t = K.tasks.find((x) => x.id === +o.id);
      if (!t || !t.secs.includes(secOf(u))) throw new Error("الواجب غير موجود"); if (K.subs.some((x) => x.task === t.id && x.user === u.id)) throw new Error("سلّمت هذا الواجب من قبل");
      const late = now3() > t.due_at; K.subs.push({ task: t.id, user: u.id, score: o.score, total: o.total, secs: o.secs, answers: o.answers || [], late, at: now3() }); dcSave(K);
      const per = {}; t.items.forEach((x) => (per[x.ch] = (per[x.ch] || 0) + x.pts));
      for (const ch in per) d.attempts.push({ chapter: +ch, kind: t.kind === "quiz" ? "mcq" : "exam", score: Math.round((o.score / o.total) * per[ch]), total: per[ch], user: u.id, created_at: new Date().toISOString() });
      store(d); return { ok: true, late }; },
    async secView(sec) { dcOwner(); const K = dcLoad(), d = load(), list = dcBy()[sec] || [], tasks = K.tasks.filter((t) => t.secs.includes(sec)).reverse(), now = now3();
      return { sec, label: secLabel(sec), reach: K.reach[sec] || null, now,
        students: list.map((u) => { const S = K.subs.filter((x) => x.user === u.id && tasks.some((t) => t.id === x.task)), at = d.attempts.filter((a) => a.user === u.id);
          let pos = null; try { const pp = JSON.parse(localStorage.getItem("plat-prog:" + u.id) || "null"); if (pp && pp.at && pp.at.ch) pos = { ch: +pp.at.ch, t: String(pp.at.t || "") }; } catch (e) {}
          return { id: u.id, name: u.name, at: pos, last_at: at.length ? at[at.length - 1].created_at : null, week_n: at.filter((a) => Date.now() - Date.parse(a.created_at) < 7 * 864e5).length,
            avg_pct: at.length ? Math.round(at.reduce((a, x) => a + (100 * x.score) / x.total, 0) / at.length) : null, tasks: tasks.length, done: S.length, fixed: !!u.sec_fix,
            missed: tasks.filter((t) => t.due_at < now && !S.some((x) => x.task === t.id)).length, task_pct: S.length ? Math.round(S.reduce((a, x) => a + (100 * x.score) / x.total, 0) / S.length) : null }; }),
        tasks: tasks.map((t) => ({ ...dcRow(t), assigned: list.length, done: K.subs.filter((x) => x.task === t.id && list.some((u) => u.id === x.user)).length })) }; },
    // امتحان يصحّحه الأستاذ في الوضع التجريبي: الأوراق وصورها في ذاكرة المتصفح، بنفس واجهة الخادم وقواعده الأساسية
    async paperCan() { const u = me(load()); return dpOk(u, dpLoad()) ? { can: true, pages: 12 } : { can: false }; },
    async paperNew(exam) {
      const u = me(load()), P = dpLoad(); if (!dpOk(u, P)) throw new Error("إرسال الأوراق إلى الأستاذ غير متاح لحسابك");
      const p = { id: ++P.seq, user: u.id, status: "draft", title: String(exam.title || "امتحان").slice(0, 120), exam, pages: [], seq: 0, max: exam.items.reduce((s, x) => s + x.pts, 0),
        mark: null, marks: null, note: "", secs: null, created_at: dpNow(), sent_at: null, marked_at: null, seen_at: null };
      P.list.push(p); dpSave(P); return { id: p.id };
    },
    async paperPage(id, blob, type) {
      const P = dpLoad(), p = dpMine(P, id); if (!["draft", "back"].includes(p.status)) throw new Error("أُرسلت هذه الورقة إلى الأستاذ، فلا تتغير صورها");
      if (p.pages.length >= 12) throw new Error("الورقة لا تزيد على ١٢ صورة");
      const data = await b64(blob); p.pages.push({ n: ++p.seq, t: type === "pdf" ? "pdf" : "jpg", data }); dpSave(P);
      return { n: p.seq, size: blob.size, pages: p.pages.map((x) => ({ n: x.n, t: x.t })) };
    },
    async paperPageDel(id, n) { const P = dpLoad(), p = dpMine(P, id); if (!["draft", "back"].includes(p.status)) throw new Error("أُرسلت هذه الورقة إلى الأستاذ، فلا تتغير صورها");
      p.pages = p.pages.filter((x) => x.n !== n); dpSave(P); return { pages: p.pages.map((x) => ({ n: x.n, t: x.t })) }; },
    async paperDone(id, secs) { const P = dpLoad(), p = dpMine(P, id); if (!["draft", "back"].includes(p.status)) throw new Error("أُرسلت هذه الورقة من قبل");
      if (!p.pages.length) throw new Error("أضف صورة واحدة على الأقل من ورقتك");
      if (p.status === "draft" && secs != null) p.secs = secs; p.status = "sent"; p.sent_at = dpNow(); p.seen_at = null; dpSave(P); return { ok: true }; },
    async papersMine() { const u = me(load()); return dpLoad().list.filter((p) => p.user === u.id).reverse().map(dpRow); },
    async paperGet(id) {
      const d = load(), u = me(d), P = dpLoad(), p = P.list.find((x) => x.id === +id && (x.user === u.id || u.kind === "teacher")); if (!p) throw new Error("الورقة غير موجودة");
      if (p.user === u.id && ["marked", "back"].includes(p.status) && !p.seen_at) { p.seen_at = dpNow(); dpSave(P); }
      const st = d.users.find((x) => x.id === p.user) || {}, nx = P.list.find((x) => x.status === "sent" && x.id !== p.id);
      return { ...dpRow(p), pages: p.pages.map((x) => ({ n: x.n, t: x.t })), exam: p.exam, marks: p.marks, secs: p.secs, student: { name: st.name, school: st.school || null, section: st.section || null, kind: st.kind }, next: u.kind === "teacher" && nx ? nx.id : null };
    },
    async paperFile(id, n) {
      const u = me(load()), p = dpLoad().list.find((x) => x.id === +id && (x.user === u.id || u.kind === "teacher")), f = p && p.pages.find((x) => x.n === n); if (!f) throw new Error("الملف غير موجود");
      const bin = atob(f.data), a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
      return new Blob([a], { type: f.t === "pdf" ? "application/pdf" : "image/jpeg" });
    },
    async paperDel(id) { const u = me(load()), P = dpLoad(), p = P.list.find((x) => x.id === +id && (x.user === u.id || u.kind === "teacher")); if (!p) throw new Error("الورقة غير موجودة");
      if (u.kind !== "teacher" && !["draft", "back"].includes(p.status)) throw new Error("الورقة عند الأستاذ الآن، فلا تُحذف");
      P.list = P.list.filter((x) => x !== p); dpSave(P); return { ok: true }; },
    async paperList(status) {
      const d = load(); if (!me(d) || me(d).kind !== "teacher") throw new Error("للأستاذ فقط"); const P = dpLoad(), st = ["sent", "marked", "back"].includes(status) ? status : "sent";
      const l = P.list.filter((p) => p.status === st); if (st !== "sent") l.reverse();
      return { waiting: P.list.filter((p) => p.status === "sent").length, items: l.map((p) => { const s = d.users.find((x) => x.id === p.user) || {}; return { ...dpRow(p), name: s.name, school: s.school || null, section: s.section || null, kind: s.kind }; }) };
    },
    async paperMark(id, marks, note) {
      const d = load(); if (!me(d) || me(d).kind !== "teacher") throw new Error("للأستاذ فقط"); const P = dpLoad(), p = P.list.find((x) => x.id === +id);
      if (!p || !["sent", "marked"].includes(p.status)) throw new Error("هذه الورقة ليست عند الأستاذ الآن");
      const it = p.exam.items; if (!Array.isArray(marks) || marks.length !== it.length) throw new Error("ضع درجة لكل سؤال");
      marks = marks.map((m, i) => { if (typeof m !== "number" || !(m >= 0 && m <= it[i].pts)) throw new Error("درجة السؤال " + (i + 1) + " بين صفر و" + it[i].pts); return Math.round(m * 2) / 2; });
      Object.assign(p, { status: "marked", marks, mark: marks.reduce((s, m) => s + m, 0), note: String(note || "").trim().slice(0, 1000), marked_at: dpNow(), seen_at: null }); dpSave(P);
      return { ok: true, mark: p.mark, max: p.max };
    },
    async paperBack(id, note) {
      const d = load(); if (!me(d) || me(d).kind !== "teacher") throw new Error("للأستاذ فقط"); const P = dpLoad(), p = P.list.find((x) => x.id === +id);
      if (!p || p.status !== "sent") throw new Error("لا تُعاد إلا ورقة تنتظر التصحيح"); if (!String(note || "").trim()) throw new Error("اكتب السبب للطالب، مثل: الصورة غير واضحة");
      Object.assign(p, { status: "back", note: String(note).trim().slice(0, 300), seen_at: null }); dpSave(P); return { ok: true };
    },
    async papersFrom() { return dpLoad().from; },
    async papersPut(from) { if (!["school", "all", "off"].includes(from)) throw new Error("اختيار غير صالح"); const P = dpLoad(); P.from = from; dpSave(P); return { papers: from }; },
  };
  // الشعبة كما يحسبها الخادم (sec_of في server/api.php): «بنين|أ» من اسم المدرسة وآخر كلمة في الشعبة، أو ما نقله إليه الأستاذ يدوياً
  const secOf = (u) => { if (!u || u.kind !== "school") return null; if (u.sec_fix) return u.sec_fix; const sc = u.school || "";
    return (sc.includes("بنات") ? "بنات" : sc.includes("بنين") ? "بنين" : sc || "الأمراء") + "|" + (String(u.section || "").trim().split(/\s+/).pop() || "؟"); };
  const secLabel = (s) => String(s).replace("|", " · ");
  const now3 = () => new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 19).replace("T", " ");
  const DCK = "plat-demo-class";
  const dcLoad = () => { let K = null; try { K = JSON.parse(localStorage.getItem(DCK) || "null"); } catch (e) {} K = K || {}; return { seq: K.seq || 0, tasks: K.tasks || [], subs: K.subs || [], reach: K.reach || {} }; };
  const dcSave = (K) => localStorage.setItem(DCK, JSON.stringify(K));
  const dcOwner = () => { const u = me(load()); if (!u || u.kind !== "teacher") throw new Error("للأستاذ فقط"); };
  const dcBy = () => { const by = {}; load().users.filter((u) => u.kind === "school").sort((a, b) => a.name.localeCompare(b.name, "ar")).forEach((u) => (by[secOf(u)] = by[secOf(u)] || []).push(u)); return by; };
  const dcRow = (t) => ({ id: t.id, kind: t.kind, title: t.title, secs: t.secs, n: t.items.length, min: t.min, due_at: t.due_at, created_at: t.created_at, note: t.note || "", topic: t.topic || null });
  const dcSub = (x, ans) => (x ? Object.assign({ score: x.score, total: x.total, secs: x.secs, late: !!x.late, at: x.at }, ans ? { answers: x.answers || [] } : {}) : null);
  const DPK = "plat-demo-papers", dpNow = () => new Date().toISOString().slice(0, 19).replace("T", " ");
  const dpLoad = () => { let P = null; try { P = JSON.parse(localStorage.getItem(DPK) || "null"); } catch (e) {} return P || { seq: 0, from: "school", list: [] }; };
  const dpSave = (P) => { try { localStorage.setItem(DPK, JSON.stringify(P)); } catch (e) { throw new Error("الوضع التجريبي: لا مساحة كافية في هذا المتصفح لحفظ الصور"); } };
  const dpOk = (u, P) => !!u && u.kind !== "teacher" && (P.from === "all" || (P.from === "school" && u.kind === "school"));
  const dpMine = (P, id) => { const u = me(load()), p = P.list.find((x) => x.id === +id && u && x.user === u.id); if (!p) throw new Error("الورقة غير موجودة"); return p; };
  const dpRow = (p) => { const note = ["marked", "back"].includes(p.status);
    return { id: p.id, status: p.status, title: p.title, max: p.max, mark: p.mark, note: note ? p.note : "", pages: p.pages.length, created_at: p.created_at, sent_at: p.sent_at, marked_at: p.marked_at, seen: !(note && !p.seen_at) }; };

  /* ---------------- classroom: نسخة الشاشة بدون إنترنت ولا تسجيل دخول ---------------- */
  const classroom = {
    ...demo,
    mode: "classroom",
    user: () => ({ id: "class", kind: "classroom", name: "الأستاذ" }),
    chapters: async () => ALL,
    async saveAttempt() {},
    async myAttempts() { return []; },
    async signOut() {},
    paperCan: async () => ({ can: false }), papersMine: async () => [], // نسخة الصف بلا خادم: لا أوراق تُرسل
    classMe: async () => ({ sec: null }),
  };

  window.API = C.classroom ? classroom : PHP ? php : LIVE ? live : demo;
  window.API.index = async () => (window.CONTENT ? window.CONTENT.index : (await fetch(VQ("content/index.json"))).json());
  // بنك «أسئلة اليوم» (أسئلة الملزمة مصنفة بالمواضيع)
  window.API.bank = (ch) => getC("bank", ch);
  window.API.problems = (ch) => getC("problems", ch);
  window.API.wz = (ch) => getC("wz", ch);
  // خريطة مسائل الدروس (tools/build_hwmap.js): صفحات ملزمة الواجبات لكل درس، لـ«أين وصلت»
  // إثرائي (tools/build_enrich.js): أسئلة ومسائل أصعب لكل درس، لـ«أين وصلت»
  window.API.enrich = (ch) => (window.CONTENT ? Promise.resolve((window.CONTENT.enrich || {})["ch" + ch] || { ch, items: [] }) : fetch(VQ("content/enrich/ch" + ch + ".json")).then((r) => (r.ok ? r.json() : { ch, items: [] }), () => ({ ch, items: [] })));
  window.API.hwmap = () => (window.CONTENT ? Promise.resolve(window.CONTENT.hwmap || {}) : fetch(VQ("content/hwmap.json")).then((r) => (r.ok ? r.json() : {}), () => ({})));
  // الزائر: يتصفّح بلا حساب (للمدرسين وأولياء الأمور). نوعه في sessionStorage فقط، ولا يُحفظ له شيء على الخادم:
  // لا محاولات ولا تقدّم ولا أوراق، وكل الفصول مفتوحة. الخادم يعدّ زيارته بلا اسم (visit بمصدر g_<النوع>)
  if (window.API.mode !== "classroom") {
    const B = window.API, GK = "kanz-guest", GT = { teacher: "مدرّس", parent: "وليّ أمر", student: "طالب" };
    const gt = () => { try { return sessionStorage.getItem(GK); } catch (e) { return null; } };
    const o = {}; ["user", "saveAttempt", "myAttempts", "chapters", "signOut", "paperCan", "papersMine", "classMe", "pullProg", "pushProg"].forEach((k) => (o[k] = B[k]));
    const g = () => !o.user.call(B) && GT[gt()];
    const wrap = (k, f) => { const orig = o[k]; B[k] = function (...a) { return g() ? f(...a) : orig ? orig.apply(B, a) : undefined; }; };
    wrap("user", () => ({ id: "guest", kind: "guest", gtype: gt(), name: "زائر", gname: GT[gt()] }));
    wrap("saveAttempt", async () => {}); wrap("myAttempts", async () => []); wrap("chapters", async () => [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    wrap("paperCan", async () => ({ can: false })); wrap("papersMine", async () => []); wrap("classMe", async () => ({ sec: null }));
    if (o.pullProg) wrap("pullProg", async () => null); if (o.pushProg) wrap("pushProg", async () => {});
    B.signOut = async function (...a) { const was = g(); try { sessionStorage.removeItem(GK); } catch (e) {} if (!was && o.signOut) return o.signOut.apply(B, a); };
    B.guest = (t) => { if (!GT[t]) return; if (o.user.call(B)) return; sessionStorage.setItem(GK, t); if (B.visit) B.visit("g_" + t); };
    B.GUEST_TYPES = GT;
  }
  window.API.normPhone = normPhone;
  window.API.latin = latin;
})();
