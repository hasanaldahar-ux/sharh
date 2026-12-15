// بصمة النسخة: تُحسب من كل ما يحمّله المتصفح (الصفحة والسكربتات والتنسيق والمحتوى والرسوم).
// تُكتب في index.html (الخاصية data-v وروابط ‎?v=‎ للملفات) وفي ver.json.
// المتصفح يقارن بصمته ببصمة ver.json على الخادم؛ فإن اختلفتا أعاد تحميل الصفحة وحده (app.js: التحديث التلقائي)،
// والروابط الجديدة تتجاوز ما حفظه المتصفح من ملفات قديمة. شغّله قبل كل نشر (والفحص update.test.js يذكّر به):
//   node physics/tools/stamp.js           يكتب البصمة الجديدة
//   node physics/tools/stamp.js --check   يتحقق فقط، ويخرج بالرمز ١ إن كانت البصمة قديمة
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const PHYS = path.resolve(__dirname, '..');
const ROOT_FILES = ['index.html', 'app.css', 'app.js', 'api.js', 'grow.js', 'config.js', 'basics.js', 'snd.js', 'manifest.webmanifest']; // ملفات الجذر التي يحمّلها المتصفح
const DIRS = ['lib', 'content'];                                 // ومجلدات المكتبات والمحتوى (الأسئلة والرسوم)
const ASSETS = ['app.css', 'config.js', 'api.js', 'grow.js', 'app.js']; // ما يُربط بالبصمة داخل index.html
const walk = (d) => fs.readdirSync(path.join(PHYS, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(d + '/' + e.name) : [d + '/' + e.name]));
const files = () => ROOT_FILES.concat(...DIRS.map(walk)).sort();
// البصمة المكتوبة داخل index.html لا تدخل في الحساب (وإلا تغيّرت البصمة كلما كُتبت)
const bare = (html) => html.replace(/\sdata-v="[^"]*"/, '').replace(/\?v=[0-9a-f]+/g, '');

// over: محتوى بديل لبعض الملفات { المسار: النص } (للفحوص)
function compute(over) {
  const h = crypto.createHash('sha1');
  for (const f of files()) {
    let b = over && f in over ? Buffer.from(over[f], 'utf8') : fs.readFileSync(path.join(PHYS, f));
    if (f === 'index.html') b = Buffer.from(bare(b.toString('utf8')), 'utf8');
    h.update(f + '\0').update(crypto.createHash('sha1').update(b).digest());
  }
  return h.digest('hex').slice(0, 10);
}
function stamped(html, v) {
  html = html.replace(/<html([^>]*?)(\sdata-v="[^"]*")?>/, (m, a) => `<html${a} data-v="${v}">`);
  for (const f of ASSETS) html = html.replace(new RegExp('"' + f.replace(/\./g, '\\.') + '(\\?v=[0-9a-f]+)?"'), `"${f}?v=${v}"`);
  return html;
}
function current() { // هل الملفات المكتوبة تحمل البصمة الحالية؟
  const v = compute(), html = fs.readFileSync(path.join(PHYS, 'index.html'), 'utf8');
  let ver = ''; try { ver = JSON.parse(fs.readFileSync(path.join(PHYS, 'ver.json'), 'utf8')).v; } catch (e) {}
  return { v, ok: ver === v && html === stamped(html, v) && html.includes(`data-v="${v}"`) };
}
function write() {
  const v = compute(), p = path.join(PHYS, 'index.html');
  fs.writeFileSync(p, stamped(fs.readFileSync(p, 'utf8'), v));
  fs.writeFileSync(path.join(PHYS, 'ver.json'), JSON.stringify({ v }) + '\n');
  return v;
}
module.exports = { compute, current, write, files };

if (require.main === module) {
  if (process.argv.includes('--check')) { const c = current(); console.log(c.ok ? 'البصمة حديثة: ' + c.v : 'البصمة قديمة. شغّل: node physics/tools/stamp.js'); process.exit(c.ok ? 0 : 1); }
  console.log('بصمة النسخة: ' + write());
}
