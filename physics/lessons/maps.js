/* «خرائط الموضوع»: محرك مشترك لصفحات lessons/<الفصل>-<الموضوع>/ (الأقسام، البطاقات، شجرة الحل، الأنماط، الاختبار).
   كل صفحة: أقسام <section data-t="…">، ثم تستدعي MAPS.init() وبقية البناة ببياناتها. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const M = (s) => `<span class="m">${s}</span>`;
  const rnd = (n) => Math.floor(Math.random() * n);
  const pick = (a) => a[rnd(a.length)];
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sci = (x) => { if (x === 0) return '0'; const s = x < 0 ? '−' : ''; x = Math.abs(x); if (x >= 0.01 && x < 1e4) return s + (+x.toPrecision(3)); const e = Math.floor(Math.log10(x)); const m = +(x / 10 ** e).toPrecision(3); return s + (m === 1 ? '' : m + '×') + '10' + String(e).replace('-', '⁻').replace(/\d/g, (d) => SUP[d]); };
  /* عزل الرموز اللاتينية (√، ×10ⁿ، عدد مع وحدة) داخل النص العربي */
  const RX = /(?:\d[\d.]*\s?[×÷]\s?)?[\d.]*√[\d.]+|[×÷]\s?√[\d.]+|×\s?10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+|\d[\d.]*(?:×10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)?\s?(?:MHz|kHz|Hz|Ω|mH|μH|μF|nF|mF|ms|rad\/s|VA|V|A|W|J)(?![A-Za-z])/g;
  function iso(root) {
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => n.parentElement.closest('.m,script,style,svg,input,textarea') ? 2 : ((RX.lastIndex = 0, RX.test(n.data)) ? 1 : 2) });
    const L = []; let n; while ((n = tw.nextNode())) L.push(n);
    L.forEach((t) => { RX.lastIndex = 0; const f = document.createDocumentFragment(); let i = 0, m; const s = t.data; while ((m = RX.exec(s))) { f.append(s.slice(i, m.index)); const e = document.createElement('span'); e.className = 'm'; e.textContent = m[0]; f.append(e); i = m.index + m[0].length; } f.append(s.slice(i)); t.replaceWith(f); });
    RX.lastIndex = 0;
  }
  let secs = [], cur = 0;
  function show(i) {
    cur = Math.max(0, Math.min(secs.length - 1, i));
    secs.forEach((s, k) => s.classList.toggle('show', k === cur));
    const tb = $$('#tabs button'); tb.forEach((b, k) => b.classList.toggle('cur', k === cur));
    tb[cur].scrollIntoView({ inline: 'center', block: 'nearest' }); scrollTo({ top: 0 });
    $('#prev').style.visibility = cur ? 'visible' : 'hidden'; $('#next').style.visibility = cur < secs.length - 1 ? 'visible' : 'hidden';
    history.replaceState(null, '', '#' + (cur + 1));
    secs[cur].dispatchEvent(new Event('shown'));
  }
  function init() {
    secs = $$('section');
    secs.forEach((s, i) => { const b = document.createElement('button'); b.textContent = s.dataset.t; b.onclick = () => show(i); $('#tabs').appendChild(b); });
    $('#prev').onclick = () => show(cur - 1); $('#next').onclick = () => show(cur + 1);
    const hh = () => document.documentElement.style.setProperty('--hh', $('header').offsetHeight + 'px'); addEventListener('resize', hh); hh();
    $('#kback').addEventListener('click', (e) => { if (document.referrer.includes('/physics/') && history.length > 1) { e.preventDefault(); history.back(); } });
    iso(document.body);
    new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((x) => x.nodeType === 1 && iso(x)))).observe($('main'), { childList: true, subtree: true });
    show((parseInt(location.hash.slice(1)) || 1) - 1);
  }
  /* بطاقات أغصان الشجرة: أزرار [data-el] تفتح بطاقتها في #elcard */
  function cards(EL) {
    $$('[data-el]').forEach((b) => b.onclick = () => {
      const e = EL[b.dataset.el]; $$('[data-el]').forEach((x) => x.classList.toggle('on', x === b));
      $('#elcard').innerHTML = `<div class="elc" style="border-color:${e.c}"><h4 style="color:${e.c}">${e.n}</h4><ul>${e.li.map((x) => `<li>${x}</li>`).join('')}</ul>${e.w ? `<div class="note" style="margin-bottom:0">🎯 ${e.w}</div>` : ''}</div>`;
    });
  }
  /* شجرة الحل: أسئلة متتابعة، كل سؤال {id,q,ops:[[قيمة,نص]] أو دالة(st)}؛ steps(st) تعيد [{t,f,z}] */
  function flow(root, qs, steps) {
    const st = {};
    root.innerHTML = '<div class="flow">' + qs.map((q, i) => `${i ? '<div class="arrow">▼</div>' : ''}<div class="ask${i ? ' dim' : ''}" data-q="${q.id}"><div class="qq">${'١٢٣٤٥'[i]} ${q.q}</div><div class="ops"></div></div>`).join('') + '<div class="fpath"></div></div>';
    const box = (i) => $(`[data-q="${qs[i].id}"]`, root);
    function fill(i) {
      const ops = typeof qs[i].ops === 'function' ? qs[i].ops(st) : qs[i].ops;
      $('.ops', box(i)).innerHTML = ops.map(([v, t]) => `<button data-v="${v}">${t}</button>`).join('');
      $$('.ops button', box(i)).forEach((b) => b.onclick = () => choose(i, b.dataset.v));
    }
    function choose(i, v) {
      st[qs[i].id] = v; $$('.ops button', box(i)).forEach((b) => b.classList.toggle('sel', b.dataset.v === v));
      for (let k = i + 1; k < qs.length; k++) { delete st[qs[k].id]; box(k).classList.toggle('dim', k > i + 1); if (k === i + 1) fill(k); else $('.ops', box(k)).innerHTML = ''; }
      const out = $('.fpath', root);
      if (qs.every((q) => st[q.id])) { const S = steps(st); out.innerHTML = '<div class="arrow" style="text-align:center">▼</div>' + S.map((s, k) => `<div class="step${s.z ? ' z' : ''}" style="animation-delay:${k * .12}s"><span class="n">${k + 1}</span><div><b>${s.t}</b><span class="f">${s.f}</span></div></div>`).join(''); }
      else out.innerHTML = '';
    }
    fill(0);
    return st;
  }
  /* الأنماط الوزارية: {t,n,fp,ch[],tr,y[],q,rows[[مطلوب,قانون,تعويض,ناتج]],gen()→{q,a,u}} */
  function patterns(root, P) {
    root.innerHTML = P.map((p, i) => `<div class="pat"><div class="ph"><b>${p.t}</b><span class="cnt">${p.n ? `ورد في ${p.n} ${p.n > 10 ? "دورة" : "دورات"}` : "نمط تدريبي"}</span></div><div class="pb">
      <h3>🔎 البصمة</h3><p>${p.fp}</p>
      <h3>🧭 المسار</h3><div class="chain">${p.ch.map((c) => `<span class="c">${c}</span>`).join('<i>←</i>')}</div>
      <div class="trap">${p.tr}</div>
      ${p.y && p.y.length ? `<h3>📅 الدورات</h3>` : ""}<div class="yrs">${(p.y || []).map((y) => Array.isArray(y) ? `<span class="sim">${y[0]} (${y[1]})</span>` : `<span>${y}</span>`).join('')}</div>
      <h3>✍️ الحل في جدول</h3><p>${p.q}</p>
      <div style="overflow-x:auto"><table class="sol"><tr><th>المطلوب</th><th>القانون</th><th>التعويض</th><th>الناتج</th></tr>${p.rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1] ? M(r[1]) : '—'}</td><td>${r[2] ? M(r[2]) : '—'}</td><td class="res">${M(r[3])}</td></tr>`).join('')}</table></div>
      ${p.gen ? `<div class="try" data-p="${i}"><div class="tq"></div><div class="ti"><input inputmode="decimal" placeholder="جوابك"><button class="btn" data-chk>تحقق</button><button class="btn gh" data-new>سؤال آخر 🎲</button><span class="fb"></span></div></div>` : ''}
    </div></div>`).join('');
    $$('.try', root).forEach((box) => {
      const p = P[+box.dataset.p]; let c;
      const nw = () => { c = p.gen(); $('.tq', box).innerHTML = '🎯 جرّب أنت: ' + c.q; $('input', box).value = ''; $('.fb', box).textContent = ''; };
      $('[data-new]', box).onclick = nw;
      $('[data-chk]', box).onclick = () => {
        const raw = $('input', box).value.trim().replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace('٫', '.').replace(/×\s?10\^?/, 'e').replace(/[^\d.eE+-]/g, '');
        const v = parseFloat(raw), fb = $('.fb', box), ans = sci(c.a) + ' ' + (c.u || '');
        if (isFinite(v) && Math.abs(v - c.a) <= Math.abs(c.a) * 0.02) { fb.className = 'fb ok'; fb.textContent = '✓ ممتاز، الجواب ' + ans; }
        else { fb.className = 'fb bad'; fb.textContent = '✗ راجع المسار. الجواب الصحيح ' + ans; }
      };
      nw();
    });
  }
  /* الاختبار: [وسم, سؤال, [خيارات], رقم الصحيح, السبب] */
  function quiz(root, Q, score) {
    let right = 0, done = 0;
    root.innerHTML = Q.map((q, i) => `<div class="mq" data-i="${i}"><div class="qt"><span class="tg">${q[0]}</span>${i + 1}. ${q[1]}</div><div class="os">${q[2].map((o, k) => `<button data-k="${k}"><span class="lt">${'abcd'[k]}</span>${o}</button>`).join('')}</div><div class="ex"><span class="j">ج</span>${q[4]}</div></div>`).join('');
    $$('.mq', root).forEach((m) => { const q = Q[+m.dataset.i]; $$('button', m).forEach((b) => b.onclick = () => {
      if (m.classList.contains('done')) return; m.classList.add('done'); done++;
      const k = +b.dataset.k; if (k === q[3]) right++; else b.classList.add('bad'); $$('button', m)[q[3]].classList.add('ok');
      score.textContent = done === Q.length ? `النتيجة ${right} من ${Q.length} ${right === Q.length ? '🏆 ممتاز' : right >= Q.length - 2 ? '👍 جيد جداً' : '📖 راجع شجرة الحل'}` : '';
    }); });
  }
  /* مثلث قائم: الضلع الأفقي a، والعمودي b (موجب إلى الأعلى)، والوتر؛ lab = [أفقي، عمودي، وتر، زاوية] */
  function tri(svg, a, b, lab, col) {
    col = col || ['#0F766E', b >= 0 ? '#1D4ED8' : '#BE185D', '#7C3AED'];
    const W = 380, H = 210, m = 24, mx = Math.max(Math.abs(a), Math.abs(b) * 1.0, 1);
    const k = Math.min((W - 2 * m - 60 - 120) / Math.abs(a || 1), (H / 2 - m) / (Math.abs(b) || 1), 1e9);
    const x0 = m + 60, y0 = H / 2, x1 = x0 + a * k, y1 = y0 - b * k;
    const ang = Math.atan2(b, a), r = 30;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = `<defs><marker id="ah${svg.id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>
      <line x1="${x0 - 50}" y1="${y0}" x2="${W - 8}" y2="${y0}" stroke="#ddd"/>
      <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="${col[0]}" stroke-width="5" marker-end="url(#ah${svg.id})"/>
      ${Math.abs(b) > 1e-9 ? `<line x1="${x1}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${col[1]}" stroke-width="5" marker-end="url(#ah${svg.id})"/>` : ''}
      <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${col[2]}" stroke-width="5" marker-end="url(#ah${svg.id})"/>
      ${Math.abs(b) > 1e-9 ? `<path d="M${x0 + r} ${y0} A${r} ${r} 0 0 ${b > 0 ? 0 : 1} ${x0 + r * Math.cos(ang)} ${y0 - r * Math.sin(ang)}" fill="none" stroke="#F59E0B" stroke-width="2.5"/><text x="${x0 + r + 8}" y="${y0 - (b > 0 ? 8 : -18)}" font-size="15" font-weight="800" fill="#B45309">${lab[3]}</text>` : ''}
      <text x="${(x0 + x1) / 2}" y="${y0 + (b >= 0 ? 22 : -10)}" text-anchor="middle" font-size="15" font-weight="800" fill="${col[0]}">${lab[0]}</text>
      ${Math.abs(b) > 1e-9 ? `<text x="${x1 + 8}" y="${(y0 + y1) / 2 + 5}" font-size="15" font-weight="800" fill="${col[1]}">${lab[1]}</text>` : ''}
      <text x="${(x0 + x1) / 2 - 12}" y="${(y0 + y1) / 2 + (b >= 0 ? -10 : 22)}" text-anchor="end" font-size="15" font-weight="800" fill="${col[2]}">${lab[2]}</text>`;
  }
  window.MAPS = { $, $$, M, rnd, pick, sci, iso, init, show, cards, flow, patterns, quiz, tri };
})();
