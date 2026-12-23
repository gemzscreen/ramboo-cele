// Column interaction, against a sum over thin strips of the section.
import { rcInteraction } from '../../js/models/rcInteraction.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 x 400, As = 3000, dc = 60, f'c = 28, fy = 420, c = 200: a = 170, Cc = 1618.4 kN;
  // bars near the face: strain 0.0021, 420 MPa, F = 1.5(420 - 23.8) = 594.3; far bars: strain -0.0021, F = -630.
  // Pn = 1582.7 kN; Mn = 1618.4(0.115) + 1224.3(0.14) = 357.518 kN.m.
  const h = rcInteraction({ b: 400, h: 400, As: 3000, dc: 60, fc: 28, fy: 420, c: 200 });
  near(h.Pn, 1582.7, 'Pn'); near(h.Mn, 357.518, 'Mn'); near(h.phi, 0.65, 'phi'); near(h.cBalanced, 200, 'balanced depth');
  const N = 4000;
  for (let i = 0; i < Math.min(runs, 200); i++) {
    const v = { b: u(250, 600), h: u(300, 700), As: u(1500, 9000), dc: 65, fc: u(21, 42), fy: 420 }; v.c = v.h * u(0.15, 1.1);
    const r = rcInteraction(v); const b1 = v.fc <= 28 ? 0.85 : Math.max(0.65, 0.85 - (0.05 * (v.fc - 28)) / 7);
    let P = 0; let M = 0;
    for (let k = 0; k < N; k++) { const y = ((k + 0.5) * v.h) / N; if (y > b1 * v.c) break; const F = (0.85 * v.fc * v.b * v.h) / N / 1000; P += F; M += (F * (v.h / 2 - y)) / 1000; }
    for (const y of [v.dc, v.h - v.dc]) {
      const s = 200000 * 0.003 * (1 - y / v.c); const fs = Math.sign(s) * Math.min(Math.abs(s), v.fy); const F = ((v.As / 2) * (fs - (y <= b1 * v.c ? 0.85 * v.fc : 0))) / 1000;
      P += F; M += (F * (v.h / 2 - y)) / 1000;
    }
    const strip = (0.85 * v.fc * v.b * v.h) / N / 1000; // the sum can be off by one strip
    if (Math.abs(r.Pn - P) > strip || Math.abs(r.Mn - M) > (strip * v.h) / 2000) failures.push(`strips: ${r.Pn}, ${r.Mn} vs ${P}, ${M}`);
    if (r.phiPn > 0.52 * r.Po + 1e-6 || r.phi < 0.65 || r.phi > 0.9) failures.push('phi or the limit for ties');
  }
  return failures;
}
