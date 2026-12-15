// «مسألة اليوم» في الرئيسية: من الدروس التي درسها الطالب فقط (حتى موضعه في «أين وصلت»، أو الفصول التي ذكرها في اختبار المستوى)،
// لا من فصول لم يصل إليها. بلاغ الأستاذ: وصل إلى «عامل القدرة» (الفصل الثالث) وظهرت له مسألة «طول موجة دي برولي» (الفصل السادس)
const assert = require('assert'), fs = require('fs'), path = require('path');
const { PHYS } = require('./helpers.js');
const PR = (ch) => JSON.parse(fs.readFileSync(path.join(PHYS, 'content', 'problems', 'ch' + ch + '.json'), 'utf8')).items;
const BK = (ch) => JSON.parse(fs.readFileSync(path.join(PHYS, 'content', 'bank', 'ch' + ch + '.json'), 'utf8')).topics.map((t) => t.num);
const dp = async (env, prog) => { const pg = await env.page({ store: { 'plat-prog:s1001': JSON.stringify(prog) } }); await pg.go('#/home');
  await pg.waitForSelector('a.task[href^="#/prob/"]'); const h = await pg.getAttribute('a.task[href^="#/prob/"]', 'href'); const [, , ch, , id] = h.split('/');
  const it = PR(+ch).find((x) => x.id === decodeURIComponent(id)); assert.ok(it, 'مسألة موجودة: ' + h); return { ch: +ch, t: it.t, pg }; };
const place = { kind: 'studied', upto: [1, 2, 3, 4, 5, 6, 7, 8, 9], pct: 80, day: '2026-01-01' };

uitest('مسألة اليوم: من فصل الطالب ودروسه حتى موضعه في «أين وصلت» فقط', async (env) => {
  const ok = BK(1).slice(0, BK(1).indexOf('4-1') + 1);
  const r = await dp(env, { place, at: { ch: 1, t: '4-1' } });
  assert.strictEqual(r.ch, 1, 'الفصل الأول فقط، ظهر الفصل ' + r.ch); assert.ok(ok.includes(r.t), 'درس لم يصل إليه: ' + r.t);
});
uitest('مسألة اليوم: وصل إلى «عامل القدرة» (الفصل الثالث، بلا مسائل بعد) فتأتي من الفصلين الأول والثاني', async (env) => {
  const r = await dp(env, { place, at: { ch: 3, t: '9-3' } }); assert.ok([1, 2].includes(r.ch), 'ظهر الفصل ' + r.ch);
});
uitest('مسألة اليوم: بلا «أين وصلت» تأتي من الفصول التي درسها في اختبار المستوى', async (env) => {
  const r = await dp(env, { place: { kind: 'studied', upto: [2], pct: 80, day: '2026-01-01' } }); assert.strictEqual(r.ch, 2);
});
