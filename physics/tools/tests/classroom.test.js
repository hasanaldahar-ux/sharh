// نسخة الصف وزر «تحديث»: الملفات المنشورة (physics/classroom) محدّثة، وقائمة الملفات لا تحوي أسماء الطلاب،
// وزر التحديث في أعلى الشاشة يقارن النسخة بالموقع: جديد / آخر نسخة / لا اتصال.
const assert = require('assert'), fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const { PHYS, norm } = require('./helpers.js');
const PY = path.join(PHYS, 'tools', 'build_classroom.py');
const RAW = 'https://raw.githubusercontent.com/hasanaldahar-ux/sharh/main/physics/classroom/files.json';

test('نسخة الصف (البيانات): ملفات التحديث المنشورة محدّثة، ولا تحوي أسماء الطلاب', () => {
  try { execFileSync('python3', [PY, '--check'], { stdio: 'pipe' }); } catch (e) { assert.fail('شغّل python3 physics/tools/build_classroom.py --repo\n' + e.stdout); }
  const M = JSON.parse(fs.readFileSync(path.join(PHYS, 'classroom', 'files.json'), 'utf8'));
  assert.ok(/^[0-9a-f]{10}$/.test(M.v)); const ps = M.files.map((f) => f.p);
  assert.ok(!ps.some((p) => /roster/.test(p)), 'roster.js لا يُنزَّل أبداً');
  for (const f of ['index.html', 'app.js', 'content.js', 'figs.js', 'config.js', 'update.ps1', 'update.vbs', 'classroom-ver.js', 'fonts/cairo-ar.woff2']) assert.ok(ps.includes(f), f);
  for (const f of M.files) { assert.ok(!/\.\.|^[\\/]|:/.test(f.p), f.p); assert.ok(fs.existsSync(path.join(PHYS, f.s)), 'غير موجود على الموقع: ' + f.s); }
  assert.match(fs.readFileSync(path.join(PHYS, 'classroom', 'classroom-ver.js'), 'utf8'), new RegExp('"' + M.v + '"'));
  const vbs = fs.readFileSync(path.join(PHYS, 'classroom', 'update.vbs')); assert.deepStrictEqual([...vbs.slice(0, 2)], [0xff, 0xfe], 'VBScript بترميز UTF-16');
  const ps1 = fs.readFileSync(path.join(PHYS, 'classroom', 'update.ps1')); assert.deepStrictEqual([...ps1.slice(0, 3)], [0xef, 0xbb, 0xbf], 'PowerShell مع BOM');
  assert.match(ps1.toString('utf8'), /roster\.js/); assert.match(fs.readFileSync(path.join(PHYS, 'classroom', 'index.html'), 'utf8'), /classroom-ver\.js/);
});

let OUT = null;
const built = () => { if (!OUT) { OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'kcls-')); execFileSync('python3', [PY, OUT], { stdio: 'pipe' }); } return OUT; };
async function cls(env, reply) {
  const pg = await env.page({ user: null }); const out = built();
  await pg.context().route(RAW + '*', (r) => (reply ? r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify(reply) }) : r.abort()));
  await pg.goto('file://' + out + '/index.html#/home'); await pg.waitForSelector('#upd'); return pg;
}
const myV = () => fs.readFileSync(path.join(built(), 'classroom-ver.js'), 'utf8').match(/"([0-9a-f]+)"/)[1];

uitest('نسخة الصف: زر «تحديث» في أعلى الشاشة يكشف النسخة الجديدة على الموقع', async (env) => {
  const pg = await cls(env, { v: '0000000000', files: [] }); await pg.click('#upd'); await pg.waitForSelector('#updc b');
  assert.match(norm(await pg.textContent('#updc')), /يوجد تحديث جديد/); assert.deepStrictEqual(pg.errors, []);
});
uitest('نسخة الصف: «لديك آخر نسخة» حين تطابق نسخة الموقع، و«لا يوجد اتصال» بلا إنترنت', async (env) => {
  let pg = await cls(env, { v: myV(), files: [] }); await pg.click('#upd'); await pg.waitForSelector('#updc b'); assert.match(norm(await pg.textContent('#updc')), /لديك آخر نسخة/);
  pg = await cls(env, null); await pg.click('#upd'); await pg.waitForSelector('#updc b'); assert.match(norm(await pg.textContent('#updc')), /لا يوجد اتصال بالإنترنت/);
  await pg.goto('file://' + built() + '/index.html#/reach'); await pg.waitForSelector('.rchs a'); assert.deepStrictEqual(pg.errors, []);
});
