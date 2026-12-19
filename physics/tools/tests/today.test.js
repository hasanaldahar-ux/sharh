// فحوص «أسئلة اليوم» في نسخة الصف (‎?solo=today): النرد، التقييم بأربع درجات، عدّاد التفكير، تحدي فريقين، سُلَّم التحدي
const assert = require('assert');
const STUDS = ['علي حسن', 'حسين كاظم', 'مصطفى عباس'];
const T0 = () => ({ date: new Date().toDateString(), ch: 3, topics: ['1-3', '2-3', '3-3'], section: 'أ', per: 2, tm: 30, all: false, used: [], res: {} });
const open = (env, T) => env.page({ user: 'teacher', width: 1920, height: 1080, store: { 'plat-fx': 'off', 'plat-roster': JSON.stringify({ sections: [{ name: 'أ', students: STUDS }] }), 'plat-today': JSON.stringify(T || T0()) } });
const lum = (rgb) => { const [r, g, b] = rgb.match(/\d+/g).map(Number); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };

uitest('أسئلة اليوم (نسخة الصف): نص السؤال بحبر بنفسجي داكن على البطاقة البيضاء، لا باهت', async (env) => {
  const pg = await open(env); await pg.goto(env.base + '?solo=today#/today/s/0'); await pg.waitForSelector('.tq .qq');
  const c = await pg.$eval('.tq .qq', (e) => getComputedStyle(e).color); assert.ok(lum(c) < 0.35, 'لون السؤال فاتح: ' + c);
  const z = await pg.evaluate(() => getComputedStyle(document.body).zoom); assert.ok(+z <= 1.4, 'تكبير الصفحة كلها ' + z);
});
uitest('أسئلة اليوم: «طالب عشوائي» يدحرج النرد ويقف على اسم من لم يُسأل، ثم تظهر أسئلته', async (env) => {
  const pg = await open(env); await pg.goto(env.base + '?solo=today#/today'); await pg.waitForSelector('#rnd');
  await pg.click('#rnd'); await pg.waitForSelector('.diceov .cube'); await pg.click('.diceov');
  const nm = await pg.$eval('.diceov .dname b', (e) => e.textContent); assert.ok(STUDS.includes(nm), nm);
  await pg.waitForSelector('.tq .qq', { timeout: 6000 }); assert.ok((await pg.textContent('.sname')).includes(nm));
  assert.deepStrictEqual(pg.errors, []);
});
uitest('أسئلة اليوم: أربع درجات (كامل، نصف، بمساعدة، لم يعرف) والدرجة بالكسور، وعدّاد التفكير يظهر', async (env) => {
  const pg = await open(env); await pg.goto(env.base + '?solo=today#/today/s/0'); await pg.waitForSelector('.judge.j4 button');
  assert.strictEqual(await pg.locator('.judge.j4 button').count(), 4); await pg.waitForSelector('#tmr svg');
  await pg.click('.judge .half'); await pg.waitForSelector('.dots button.hf'); await pg.click('.judge .help');
  const T = await pg.evaluate(() => JSON.parse(localStorage.getItem('plat-today'))), r = T.res[STUDS[0]];
  assert.deepStrictEqual(r.set.map((id) => r.marks[id]), [0.5, 0.25]);
  await pg.goto(env.base + '?solo=today#/today/results'); await pg.waitForSelector('table');
  assert.ok((await pg.textContent('table')).includes('٠٫٧٥ / ٢'));
});
uitest('تحدي فريقين: من رفع يده أولاً، الخطأ ينقل السؤال للفريق الآخر، والنتيجة تُحفظ', async (env) => {
  const pg = await open(env); await pg.goto(env.base + '?solo=today#/today/duel'); await pg.waitForSelector('#go');
  await pg.click('#dn button[data-n="5"]'); await pg.click('#go'); await pg.waitForSelector('.dpick');
  await pg.click('.dpick .tA'); await pg.click('#dctl .judge .none'); assert.ok((await pg.textContent('.dask')).includes('فرصة'));
  await pg.click('#dctl .judge .full'); assert.strictEqual(await pg.textContent('.dt.tB span'), '١');
  await pg.click('#qt'); await pg.waitForSelector('.dwin'); assert.ok((await pg.textContent('.dwin')).includes('الفريق الذهبي'));
  const T = await pg.evaluate(() => JSON.parse(localStorage.getItem('plat-today'))); assert.strictEqual(T.duels[0].sb, 1);
  assert.deepStrictEqual(pg.errors, []);
});
uitest('سُلَّم التحدي: عشر درجات، المساعدة تُستعمل مرة، «جوابي نهائي» يكشف الجواب، والخطأ بعد الدرجة الثالثة يعيده إلى محطة الأمان', async (env) => {
  const pg = await open(env); await pg.goto(env.base + '?solo=today#/today/ladder'); await pg.waitForSelector('#lp button');
  await pg.click('#lp button'); await pg.waitForSelector('#lock'); assert.strictEqual(await pg.locator('.ladder li').count(), 10);
  await pg.click('#l-sw'); assert.ok(await pg.isDisabled('#l-sw'));
  for (let k = 0; k < 3; k++) { await pg.click('#lock'); await pg.waitForSelector('#ok', { timeout: 6000 }); assert.ok(await pg.isVisible('.ansz')); await pg.click('#ok'); await pg.click('#nxq'); await pg.waitForSelector('#lock'); }
  await pg.click('#lock'); await pg.waitForSelector('#bad', { timeout: 6000 }); await pg.click('#bad'); await pg.waitForSelector('.lover', { timeout: 4000 });
  assert.ok((await pg.textContent('.lover .big')).includes('٣٠'));
  assert.deepStrictEqual(pg.errors, []);
});
uitest('تحدي فريقين بين شعبتين: كل فريق من شعبة، أعضاؤه يختارهم النرد بعدد محدد أو باليد، ويُذكر من يجيب', async (env) => {
  const T = T0(); const pg = await env.page({ user: 'teacher', width: 1920, height: 1080, store: { 'plat-fx': 'off', 'plat-roster': JSON.stringify({ sections: [{ name: 'أ', students: STUDS }, { name: 'ب', students: ['سجاد علي', 'منتظر حسين', 'حيدر كريم', 'أمير صادق'] }] }), 'plat-today': JSON.stringify(T) } });
  await pg.goto(env.base + '?solo=today#/today/duel'); await pg.waitForSelector('.dsecs');
  await pg.selectOption('.dsecs[data-k="b"]', 'ب'); await pg.waitForFunction(() => document.querySelector('.dname[data-k="b"]').value === 'فريق الشعبة ب');
  await pg.click('.dcnt[data-k="b"][data-c="2"]'); await pg.click('.drnd[data-k="b"]'); await pg.click('.diceov'); await pg.waitForSelector('.diceov', { state: 'detached', timeout: 5000 });
  assert.strictEqual(await pg.locator('.dside.tB .dmem button.on').count(), 2);
  await pg.click('.dside.tA .dmem button >> nth=0'); await pg.click('.dside.tA .dmem button >> nth=1');
  await pg.click('#ds a[data-v="turn"]'); await pg.click('#go'); await pg.waitForSelector('.dask');
  assert.ok((await pg.textContent('.dask')).includes('يجيب ' + STUDS[0]) || (await pg.textContent('.dask')).includes('يجيب ' + STUDS[1]));
  assert.ok((await pg.textContent('.dt.tB')).includes('الشعبة ب'));
  // طالبان من شعبتين
  await pg.click('#qt'); await pg.click('#again'); await pg.click('#dk a[data-v="two"]'); await pg.selectOption('.dsecs[data-k="b"]', 'ب');
  await pg.selectOption('.dstu[data-k="a"]', STUDS[2]); await pg.selectOption('.dstu[data-k="b"]', 'حيدر كريم'); await pg.click('#go'); await pg.waitForSelector('.dbar');
  assert.ok((await pg.textContent('.dt.tB')).includes('حيدر كريم')); assert.deepStrictEqual(pg.errors, []);
});
uitest('سُلَّم التحدي: عدد الأسئلة يُختار (٥، ٧، ١٠، ١٥) ومحطتا الأمان عند ثلثه وثلثيه', async (env) => {
  const pg = await open(env); await pg.goto(env.base + '?solo=today#/today/ladder'); await pg.waitForSelector('#ln button');
  await pg.click('#ln button[data-n="5"]'); assert.ok((await pg.textContent('#lsafe')).includes('الدرجة ١ والدرجة ٣'));
  await pg.click('#lp button'); await pg.waitForSelector('#lock'); assert.strictEqual(await pg.locator('.ladder li').count(), 5);
  assert.strictEqual(await pg.locator('.ladder li.safe').count(), 2);
});
uitest('أسئلة اليوم: كل يوم يتجدد سؤال الشعبة، والنرد يقدّم من لم يُسأل في الأيام السابقة', async (env) => {
  // أمس سُئل الطالبان الأولان، والثالث لم يُسأل
  const y = new Date(Date.now() - 864e5).toDateString(), T = T0(); T.date = y;
  T.res = { [STUDS[0]]: { set: ['x'], marks: { x: 1 } }, [STUDS[1]]: { set: ['x'], marks: { x: 0 } } };
  const pg = await open(env, T); await pg.goto(env.base + '?solo=today#/today'); await pg.waitForSelector('#rnd');
  assert.ok(!(await pg.isDisabled('#rnd')), 'يوم جديد: الزر مفعّل'); assert.ok((await pg.textContent('.tmode.m1')).includes('من لم يُسأل سابقاً (١)'));
  assert.ok((await pg.textContent('.studs')).includes('سُئل مرة سابقاً'));
  const S = await pg.evaluate(() => ({ T: JSON.parse(localStorage.getItem('plat-today')), H: JSON.parse(localStorage.getItem('plat-today-hist')) }));
  assert.strictEqual(S.T.date, new Date().toDateString()); assert.deepStrictEqual(S.T.res, {}); assert.deepStrictEqual(S.H['أ'][STUDS[0]], [y]);
  await pg.click('#rnd'); await pg.waitForSelector('.diceov .cube'); await pg.click('.diceov');
  assert.strictEqual(await pg.$eval('.diceov .dname b', (e) => e.textContent), STUDS[2]);
  await pg.waitForSelector('.judge .full'); await pg.click('.judge .full'); await pg.click('.judge .full');
  // بعده يتساوى الثلاثة في عدد الأيام، فيُقدَّم من سُئل أقدم (لا من سُئل اليوم)
  const H = await pg.evaluate(() => JSON.parse(localStorage.getItem('plat-today-hist')));
  assert.deepStrictEqual(H['أ'][STUDS[2]], [new Date().toDateString()]);
  await pg.click('#nx'); await pg.waitForSelector('.diceov .cube'); await pg.click('.diceov');
  assert.ok([STUDS[0], STUDS[1]].includes(await pg.$eval('.diceov .dname b', (e) => e.textContent)));
  assert.deepStrictEqual(pg.errors, []);
});
uitest('أسئلة اليوم: بين من سُئلوا سابقاً يُقدَّم الأقل سؤالاً ثم الأقدم', async (env) => {
  const d = (k) => new Date(Date.now() - k * 864e5).toDateString();
  const H = { 'أ': { [STUDS[0]]: [d(5), d(1)], [STUDS[1]]: [d(4)], [STUDS[2]]: [d(2)] } };
  for (let k = 0; k < 3; k++) {
    const pg = await env.page({ user: 'teacher', width: 1920, height: 1080, store: { 'plat-fx': 'off', 'plat-roster': JSON.stringify({ sections: [{ name: 'أ', students: STUDS }] }), 'plat-today': JSON.stringify(T0()), 'plat-today-hist': JSON.stringify(H) } });
    await pg.goto(env.base + '?solo=today#/today'); await pg.waitForSelector('#rnd'); await pg.click('#rnd'); await pg.waitForSelector('.diceov .cube'); await pg.click('.diceov');
    assert.strictEqual(await pg.$eval('.diceov .dname b', (e) => e.textContent), STUDS[1]);
  }
});
