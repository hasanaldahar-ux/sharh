// بيئة فحص الواجهة: خادم ملفات صغير للمستودع + متصفح (playwright) بمقاس هاتف + دخول تجريبي.
// المنصة على localhost تعمل بالوضع التجريبي (demo): الحسابات والتقدم في ذاكرة المتصفح، فلا يلزم خادم PHP.
const http = require('http'), fs = require('fs'), path = require('path');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
module.exports = async function (ROOT) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, p); if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
    fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('not found'); } res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); });
  });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + srv.address().port + '/physics/';
  const { chromium } = require('playwright'); const br = await chromium.launch(); const open = [];
  // صفحة هاتف جديدة. opt: user 'student' (الافتراضي) | 'teacher' | null (زائر) | رقم حساب من users، users: حسابات تجريبية إضافية، placed: أنهى اختبار المستوى، dark: الوضع الليلي،
  // store: قيم إضافية في localStorage، init: دالة تُنفَّذ قبل سكربتات الصفحة، width/height/dsf: مقاس الشاشة ودقة التصوير
  async function page(opt = {}) {
    const wide = opt.width && opt.width >= 900; // width: مقاس آخر (حاسوب أو شاشة الصف)، dsf: دقة الصورة عند التصوير
    const ctx = await br.newContext({ viewport: { width: opt.width || 390, height: opt.height || 844 }, deviceScaleFactor: opt.dsf || 1, isMobile: !wide, hasTouch: !wide, locale: 'ar-IQ' }); open.push(ctx);
    const user = opt.user === undefined ? 'student' : opt.user, store = Object.assign({}, opt.store);
    store['plat-demo'] = JSON.stringify({ users: [{ id: 't', kind: 'teacher', name: 'الأستاذ عبد الحسن الدهر', phone: '07700000000', password: 'teacher' }, { id: 's1001', kind: 'school', name: 'عباس علي حسن', student_no: '1001', section: 'أ' }].concat(opt.users || []),
      cur: user === 'teacher' ? 't' : user === 'student' ? 's1001' : user, attempts: [], subs: [], cards: {} });
    if (opt.placed !== false && !store['plat-prog:s1001']) store['plat-prog:s1001'] = JSON.stringify({ place: { kind: 'studied', upto: [1], pct: 80, day: '2026-01-01' } });
    if (opt.dark) store['plat-theme'] = 'dark';
    await ctx.addInitScript((s) => { if (!sessionStorage.getItem('__seeded')) { sessionStorage.setItem('__seeded', '1'); for (const k in s) localStorage.setItem(k, s[k]); } }, store);
    if (opt.init) await ctx.addInitScript(opt.init);
    const pg = await ctx.newPage(); pg.errors = []; pg.on('pageerror', (e) => pg.errors.push(String(e.message)));
    if (process.env.KANZ_WAIT) pg.setDefaultTimeout(+process.env.KANZ_WAIT); // مهلة انتظار أقصر (بالملي ثانية) عند كتابة فحص جديد يُنتظر فشله
    pg.go = async (hash) => { await pg.goto(base + (hash || '')); await pg.waitForSelector('#view > *'); return pg; };
    return pg;
  }
  return { base, page, close: async () => { for (const c of open) await c.close().catch(() => {}); await br.close(); await new Promise((r) => srv.close(r)); } };
};
