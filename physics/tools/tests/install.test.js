// «كنز الفيزياء» بشكل تطبيق على الهاتف: أيقونة مناسبة، وزر «ثبّت التطبيق» في الرئيسية وفي «حسابي»
// (أندرويد والحاسوب: نافذة التثبيت من المتصفح نفسه؛ آيفون: خطوات «مشاركة ← إضافة إلى الشاشة الرئيسية»).
const assert = require('assert'), fs = require('fs'), path = require('path');
const { overflow, norm } = require('./helpers.js');
const R = path.join(__dirname, '..', '..');
const I = (name, fn) => uitest('تثبيت التطبيق: ' + name, fn);
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';

test('تثبيت التطبيق: البيان فيه أيقونتان ١٩٢ و٥١٢ موجودتان بمقاسهما، وأيقونة آيفون ١٨٠', () => {
  const m = JSON.parse(fs.readFileSync(path.join(R, 'manifest.webmanifest'), 'utf8'));
  assert.strictEqual(m.display, 'standalone'); assert.strictEqual(m.short_name, 'كنز الفيزياء');
  for (const s of [192, 512]) { const ic = m.icons.find((x) => x.sizes === s + 'x' + s); assert.ok(ic, 'أيقونة ' + s);
    const b = fs.readFileSync(path.join(R, ic.src)); assert.strictEqual(b.readUInt32BE(16), s); assert.strictEqual(b.readUInt32BE(20), s); }
  assert.ok(m.icons.some((x) => /maskable/.test(x.purpose || '')), 'أيقونة تملأ الشكل في أندرويد');
  const h = fs.readFileSync(path.join(R, 'index.html'), 'utf8'); const t = /<link rel="apple-touch-icon" href="([^"]+)"/.exec(h);
  assert.ok(t); const b = fs.readFileSync(path.join(R, t[1])); assert.strictEqual(b.readUInt32BE(16), 180);
  assert.match(h, /apple-mobile-web-app-capable/); assert.match(h, /apple-mobile-web-app-title" content="كنز الفيزياء"/);
});

I('أندرويد: الزر في الرئيسية يفتح نافذة التثبيت من المتصفح، ويختفي بعد التثبيت', async (env) => {
  const pg = await env.page({ init: () => { window.__prompted = 0; addEventListener('load', () => setTimeout(() => {
    const e = new Event('beforeinstallprompt', { cancelable: true }); e.prompt = () => { window.__prompted++; return Promise.resolve(); }; e.userChoice = Promise.resolve({ outcome: 'accepted' }); dispatchEvent(e); }, 50)); } });
  await pg.go('#/home'); await pg.waitForSelector('#instb');
  assert.match(norm(await pg.textContent('#instb')), /ثبّت «كنز الفيزياء» على هاتفك/);
  await pg.click('#instb'); await pg.waitForFunction(() => window.__prompted === 1);
  await pg.waitForFunction(() => !document.querySelector('#instb'), null, { timeout: 3000 });
  assert.strictEqual(await overflow(pg), null); assert.deepStrictEqual(pg.errors, []);
});

I('آيفون: الزر يعرض خطوات «مشاركة» ثم «إضافة إلى الشاشة الرئيسية»، و«حسابي» فيه الزر نفسه', async (env) => {
  const pg = await env.page();
  await pg.addInitScript((ua) => Object.defineProperty(navigator, 'userAgent', { get: () => ua }), IPHONE);
  await pg.go('#/home'); await pg.waitForSelector('#instb'); await pg.click('#instb'); await pg.waitForSelector('.isheet');
  const t = norm(await pg.textContent('.isheet')); assert.match(t, /مشاركة/); assert.match(t, /إضافة إلى الشاشة الرئيسية/); assert.match(t, /Safari/);
  assert.strictEqual(await overflow(pg), null);
  await pg.click('.isheet .iclose'); assert.strictEqual(await pg.$('.isheet'), null);
  await pg.go('#/me'); await pg.waitForSelector('#instm'); await pg.click('#instm'); await pg.waitForSelector('.isheet');
});

I('داخل التطبيق المثبّت لا يظهر الزر، و«لاحقاً» يخفيه من الرئيسية أسبوعين ويبقى في «حسابي»', async (env) => {
  const pg = await env.page({ init: () => { const m = matchMedia; window.matchMedia = (q) => (/display-mode:\s*standalone/.test(q) ? { matches: true, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} } : m.call(window, q)); } });
  await pg.go('#/home'); await pg.waitForSelector('#view .tiles'); assert.strictEqual(await pg.$('#instb'), null);
  await pg.go('#/me'); await pg.waitForSelector('#view h1'); assert.strictEqual(await pg.$('#instm'), null);
  const p2 = await env.page(); await p2.go('#/home'); await p2.waitForSelector('#instb'); await p2.click('#instb .ilater');
  await p2.waitForFunction(() => !document.querySelector('#instb')); await p2.reload(); await p2.waitForSelector('#view .tiles'); assert.strictEqual(await p2.$('#instb'), null);
  await p2.go('#/me'); await p2.waitForSelector('#instm');
});

test('تثبيت التطبيق: الأيقونة شعار الدهر على خلفية بيضاء (بلا بنفسجي ولا دائرة)، واسمها «كنز الفيزياء»', () => {
  const { execFileSync } = require('child_process');
  const px = (f, x, y) => execFileSync('python3', ['-c', 'import sys;from PIL import Image;im=Image.open(sys.argv[1]).convert("RGB");print(*im.getpixel((int(sys.argv[2]),int(sys.argv[3]))))', path.join(R, f), String(x), String(y)], { encoding: 'utf8' }).trim().split(' ').map(Number);
  for (const [f, s] of [['icon-512.png', 512], ['icon-192.png', 192], ['icon-180.png', 180], ['icon-maskable-512.png', 512]]) {
    for (const [x, y] of [[2, 2], [s - 3, 2], [Math.round(s * 0.12), Math.round(s / 2)], [Math.round(s / 2), Math.round(s * 0.1)]]) assert.ok(px(f, x, y).every((v) => v >= 250), f + ' أبيض عند ' + x + ',' + y);
  }
  const m = JSON.parse(fs.readFileSync(path.join(R, 'manifest.webmanifest'), 'utf8'));
  assert.strictEqual(m.short_name, 'كنز الفيزياء'); assert.strictEqual(m.icons.find((i) => i.purpose === 'maskable').src, 'icon-maskable-512.png');
  assert.match(fs.readFileSync(path.join(R, 'index.html'), 'utf8'), /apple-mobile-web-app-title" content="كنز الفيزياء"/);
});
