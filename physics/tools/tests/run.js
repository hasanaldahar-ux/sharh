// فحوص «كنز الفيزياء»:  node physics/tools/tests/run.js [--data] [نص من اسم الفحص]
//   --data: فحوص البيانات فقط (بلا متصفح). فحوص الواجهة تحتاج playwright.
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..', '..'), tests = [];
global.test = (name, fn) => tests.push({ name, fn, ui: false });
global.uitest = (name, fn) => tests.push({ name, fn, ui: true });
for (const f of fs.readdirSync(__dirname).filter((x) => x.endsWith('.test.js')).sort()) require(path.join(__dirname, f));
(async () => {
  const args = process.argv.slice(2), dataOnly = args.includes('--data'), pat = args.find((a) => !a.startsWith('--'));
  const list = tests.filter((t) => (!dataOnly || !t.ui) && (!pat || t.name.includes(pat))); let env = null, fail = 0;
  for (const t of list) {
    try { if (t.ui && !env) env = await require('./env.js')(ROOT); await t.fn(env); console.log('✓ ' + t.name); }
    catch (e) { fail++; console.log('✗ ' + t.name + '\n    ' + String(e && e.message).split('\n').slice(0, 8).join('\n    ')); }
  }
  if (env) await env.close();
  console.log(`\n${list.length - fail} نجح، ${fail} فشل، من ${list.length}`); process.exit(fail ? 1 : 0);
})();
