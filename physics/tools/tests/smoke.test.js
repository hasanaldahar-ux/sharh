// فحص عام: الصفحات الرئيسية تفتح للطالب وللأستاذ بلا أخطاء في المتصفح
const assert = require('assert');
const STUDENT = ['#/home', '#/path', '#/ch/1', '#/lab', '#/train', '#/exams', '#/exam/daily', '#/problems', '#/me', '#/practice/1/all', '#/quiz/1/mcq', '#/quiz/mix/mcq'];
uitest('صفحات الطالب الرئيسية تفتح بلا أخطاء', async (env) => {
  const pg = await env.page(); const logs = []; pg.on('console', (m) => { if (m.type() === 'error') logs.push(m.text()); });
  for (const h of STUDENT) { await pg.go(h); await pg.waitForFunction((x) => location.hash === x && document.querySelector('#view > *') && !document.querySelector('#view .err'), h, { timeout: 8000 }).catch(() => { throw new Error('الصفحة لم تفتح: ' + h); }); }
  assert.deepStrictEqual(pg.errors, []); assert.deepStrictEqual(logs.filter((t) => !/favicon|manifest/.test(t)), []);
});
uitest('صفحات الأستاذ (اللوحة وأسئلة اليوم) تفتح بلا أخطاء', async (env) => {
  const pg = await env.page({ user: 'teacher' });
  for (const h of ['#/home', '#/teacher', '#/today/setup', '#/me']) { await pg.go(h); await pg.waitForFunction((x) => location.hash === x && document.querySelector('#view > *'), h, { timeout: 8000 }).catch(() => { throw new Error('الصفحة لم تفتح: ' + h); }); }
  assert.deepStrictEqual(pg.errors, []);
});
