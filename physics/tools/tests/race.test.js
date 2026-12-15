// سباق التحميل: صفحة تتأخر بياناتها (إنترنت ضعيف) ثم ينتقل الطالب إلى صفحة أخرى، فلا تكتب الصفحة المتأخرة فوق الصفحة الأحدث
const assert = require('assert');
uitest('سباق الصفحات: الصفحة التي تتأخر بياناتها لا تكتب فوق صفحة فتحها الطالب بعدها', async (env) => {
  // fetch بطيء لملفات بنك الأسئلة ما دام window.__slow (عامل الخدمة يتجاوز page.route، فالتأخير في الصفحة نفسها)
  const pg = await env.page({ init: () => { const f = window.fetch; window.fetch = async function (u) { if (window.__slow && /bank/.test(String(u && u.url || u))) await new Promise((x) => setTimeout(x, 2500)); return f.apply(this, arguments); }; } });
  await pg.go('#/about');
  await pg.evaluate(() => { window.__slow = true; location.hash = '#/practice/1/all'; });
  await pg.waitForTimeout(300);
  await pg.evaluate(() => { location.hash = '#/me'; });
  await pg.waitForFunction(() => location.hash === '#/me' && document.querySelector('#view h1') && !document.querySelector('#about'));
  const me = await pg.textContent('#view h1');
  await pg.waitForTimeout(3500);
  assert.strictEqual(await pg.textContent('#view h1'), me, 'بقيت صفحة «حسابي» ولم تحلّ محلها صفحة التدريب المتأخرة');
  assert.deepStrictEqual(pg.errors, []);
});
