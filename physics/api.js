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
    schools: (gov) => php.call("schools", { gov }).catch(() => []),
    async quick(a) { const j = await this.call("quick", a); psave(j); return j.user; },
    claim: async (a) => { const u = await php.call("claim", a); if (ps) psave({ token: ps.token, user: u }); return u; },
    async sso(t) { const j = await this.call("sso", { t }); psave(j); return j.user; },
    stats: () => php.call("stats"),
    pullProg: () => php.call("progress_get"),
    pushProg: (data) => php.call("progress_put", { data }),
    content,
  };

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
    user() { const d = load(); const u = me(d); return u && { id: u.id, kind: u.kind, name: u.name, student_no: u.student_no, section: u.section, phone: u.phone, school: u.school, gov: u.gov, ref: "f" + String(u.id).slice(-4) }; },
    async profilePut({ school, gov }) { const d = load(); const u = me(d); u.school = school; u.gov = gov; store(d); return this.user(); },
    visit: async () => {},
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
  };

  /* ---------------- classroom: نسخة الشاشة بدون إنترنت ولا تسجيل دخول ---------------- */
  const classroom = {
    ...demo,
    mode: "classroom",
    user: () => ({ id: "class", kind: "classroom", name: "الأستاذ" }),
    chapters: async () => ALL,
    async saveAttempt() {},
    async myAttempts() { return []; },
    async signOut() {},
  };

  window.API = C.classroom ? classroom : PHP ? php : LIVE ? live : demo;
  window.API.index = async () => (window.CONTENT ? window.CONTENT.index : (await fetch(VQ("content/index.json"))).json());
  // بنك «أسئلة اليوم» (أسئلة الملزمة مصنفة بالمواضيع)
  window.API.bank = (ch) => getC("bank", ch);
  window.API.problems = (ch) => getC("problems", ch);
  window.API.wz = (ch) => getC("wz", ch);
  window.API.normPhone = normPhone;
  window.API.latin = latin;
})();
