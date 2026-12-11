// Live replacements for printed figures (page style: white, purple)
window.MINI = {
  // Figure 4 (Young): crests from S₁/S₂ and the fringes on the screen. Everything is drawn from the same geometry:
  // a bright fringe sits where the path difference ℓ₂ − ℓ₁ = mλ (crests of S₁ and S₂ cross there), a dark one at (m + ½)λ.
  young4(fig, svg) {
    const w = svg.width.baseVal.value || 204, h = svg.height.baseVal.value || 130;
    const c = document.createElement('canvas'); const R = Math.min(3, Math.max(2, window.devicePixelRatio || 1)); c.width = w * R; c.height = h * R; c.style.width = w + 'px'; c.style.height = h + 'px'; c.style.display = 'block';
    svg.replaceWith(c); const g = c.getContext('2d'); g.scale(R, R);
    const xb0 = 14, xb = 52, xs = w - 46, y1 = h * 0.38, y2 = h * 0.62, yc = h / 2, top = 14, bot = h - 8, Lx = xs - xb;
    const dl = y => Math.hypot(Lx, y - y2) - Math.hypot(Lx, y - y1); // ℓ₂ − ℓ₁ at height y on the screen (> 0 on the S₁ side)
    const lam = dl(top) / 2.25; // 9 bands between top and bottom: m = 0, ±½, ±1, ±1½, ±2
    const yAt = q => { let a = yc, b = top; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; (dl(m) < q * lam) ? a = m : b = m; } return (a + b) / 2; }; // above the centre
    const Y = q => q >= 0 ? yAt(q) : 2 * yc - yAt(-q); // screen height where ℓ₂ − ℓ₁ = qλ
    const bands = []; // q = 0, ±½, ±1, … : integer → bright, half-integer → dark; edges at q ± ¼
    for (let k = -4; k <= 4; k++) { const q = k / 2, a = Y(q - 0.25), b = Y(q + 0.25); bands.push({ y0: Math.min(a, b), y1: Math.max(a, b), bright: k % 2 === 0, yc: Y(q) }); }
    const v = 16; // wave speed (px/s)
    function draw(t) {
      g.clearRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
      g.lineWidth = 0.8; const r0 = (t * v) % lam;
      // crests from the single slit
      for (let r = r0; r < xb - xb0; r += lam) { g.strokeStyle = `rgba(109,40,217,${0.55 * (1 - r / (xb - xb0))})`; g.beginPath(); g.arc(xb0, yc, r, -1.1, 1.1); g.stroke(); }
      // crests from S₁ and S₂ (in phase: both slits are the same distance from the first slit)
      const ph = Math.hypot(xb - xb0, y1 - yc) % lam;
      for (const y of [y1, y2]) for (let r = (r0 - ph + lam * 4) % lam; r < Lx + 4; r += lam) { g.strokeStyle = `rgba(109,40,217,${0.62 * (1 - 0.75 * r / Lx)})`; g.beginPath(); g.arc(xb, y, r, -1.25, 1.25); g.stroke(); }
      // paths to the bright fringes
      g.strokeStyle = 'rgba(239,68,68,.55)'; g.setLineDash([2, 2]); g.beginPath();
      for (const B of bands) if (B.bright) { g.moveTo(xb, y1); g.lineTo(xs, B.yc); g.moveTo(xb, y2); g.lineTo(xs, B.yc); }
      g.stroke(); g.setLineDash([]);
      // barriers
      g.fillStyle = '#3B82C4';
      g.fillRect(xb0 - 2, 6, 4, yc - 10); g.fillRect(xb0 - 2, yc + 4, 4, yc - 10);
      g.fillRect(xb - 2, 6, 4, y1 - 10); g.fillRect(xb - 2, y1 + 4, 4, y2 - y1 - 8); g.fillRect(xb - 2, y2 + 4, 4, h - y2 - 10);
      g.fillStyle = '#2E1065'; g.font = 'italic bold 8px Georgia'; g.fillText('S₁', xb - 15, y1 + 3); g.fillText('S₂', xb - 15, y2 + 3);
      // screen: steady fringes (a bright fringe does not blink: the phase difference there is constant)
      for (const B of bands) {
        g.fillStyle = B.bright ? (B.yc === yc ? '#FACC15' : '#FDE047') : '#1E1533'; g.fillRect(xs, B.y0 + 0.4, 12, B.y1 - B.y0 - 0.8);
        g.fillStyle = '#4C1D95'; g.font = 'bold 5.6px Cairo, sans-serif'; g.textAlign = 'left'; g.fillText(B.bright ? 'هدب مضيء' : 'هدب مظلم', xs + 15, B.yc + 2);
      }
      g.textAlign = 'start'; g.fillStyle = '#4C1D95'; g.font = 'bold 6.5px Cairo, sans-serif'; g.fillText('شاشة', xs - 1, 9);
    }
    let vis = true; new IntersectionObserver(e => vis = e[0].isIntersecting).observe(c);
    const t0 = performance.now(); (function loop() { requestAnimationFrame(loop); if (vis) draw((performance.now() - t0) / 1000); })();
  },
};
