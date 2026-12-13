// خيارات سؤال «اختر» في بنك الملزمة (q.o) تُعرض مع السؤال قبل الجواب (التدريب، الامتحان، أسئلة اليوم على شاشة الصف).
// تؤخذ من الجواب النموذجي (q.a) منزوعاً منه كل ما يميّز الخيار الصحيح: علامة ✓، وتظليل خانته، ولون حرفه.
// يستعملها build_figs.js عند كل بناء. وتشغيلها وحدها يعيد كتابة الخيارات في ملفات البنك:  node physics/tools/bank_opts.js
// فحصها: tools/tests/theme.test.js («خيارات سؤال «اختر» في بنك الملزمة لا تحمل ما يميّز الجواب الصحيح»)
const fs = require('fs'), path = require('path');

function neutralOpts(a) {
  const h = String(a).trim().replace(/\s*<span[^>]*>\s*✓\s*<\/span>/g, '').replace(/\s*✓/g, '');
  const m = /^(<div style="[^"]*">)([\s\S]*)<\/div>$/.exec(h), items = m && m[2].match(/<div style="[^"]*">[\s\S]*?<\/div>/g);
  // صيغة لا نعرفها: نتوقف، فلا تخرج خيارات تكشف الجواب بصمت
  if (!items || items.length < 2 || items.join('') !== m[2]) throw new Error('خيارات «اختر» بصيغة غير معروفة: ' + h.slice(0, 80));
  const divSt = (it) => /^<div style="([^"]*)">/.exec(it)[1], LAB = /(<b [^>]*style=")([^"]*)("[^>]*>\([a-f]\)<\/b>)/;
  const plain = items.filter((it) => !/background|box-shadow/.test(divSt(it)) && LAB.test(it))[0];
  if (!plain) throw new Error('لا خيار بتنسيق عادي نقيس عليه: ' + h.slice(0, 80));
  const st = divSt(plain), lab = LAB.exec(plain)[2];
  return m[1] + items.map((it) => { if (!LAB.test(it)) throw new Error('خيار بلا حرف: ' + it.slice(0, 80)); return it.replace(/^<div style="[^"]*">/, '<div style="' + st + '">').replace(LAB, '$1' + lab + '$3'); }).join('') + '</div>';
}

// يكتب خيارات كل أسئلة «اختر» في بنك فصل (ويحذفها من غيرها). يعيد عدد ما تغيّر
function applyBank(bank) {
  let n = 0;
  for (const q of bank.qs) {
    const o = q.tag === 'اختر' ? neutralOpts(q.a) : undefined;
    if (o !== q.o) { n++; if (o === undefined) delete q.o; else q.o = o; }
  }
  return n;
}

module.exports = { neutralOpts, applyBank };

if (require.main === module) {
  const DIR = path.resolve(__dirname, '..', 'content', 'bank'); let all = 0;
  for (let ch = 1; ch <= 9; ch++) {
    const f = path.join(DIR, `ch${ch}.json`), bank = JSON.parse(fs.readFileSync(f, 'utf8')), n = applyBank(bank);
    if (n) fs.writeFileSync(f, JSON.stringify(bank)); all += n;
  }
  console.log(all ? `عُدّلت خيارات ${all} سؤالاً` : 'خيارات أسئلة «اختر» سليمة، لا تغيير');
}
