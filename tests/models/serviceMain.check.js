// Stage 3 checks for js/models/serviceMain.js.
import { serviceMain } from '../../js/models/serviceMain.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 15 L/s, 600 m, 150 mm, 0.02: 0.8488264 m/s; 80(0.7205063)/19.62 = 2.937844 m; a third is 0.9792813; first half 0.8568711
  const h = serviceMain({ Q: 15, L: 600, D: 150, f: 0.02 });
  near(h.V, 0.8488263631567751, 'V', 1e-05); near(h.h1, 2.9378438115798464, 'h1', 1e-05); near(h.h, 0.9792812705266155, 'h', 1e-05); near(h.h2, 0.8568711117107886, 'h2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(5, 40), L: u(200, 1500), D: u(100, 250), f: u(0.015, 0.03) }; let r; try { r = serviceMain(v); } catch { continue; }
    let s = 0; let s2 = 0; const m = 2000; for (let i = 0; i < m; i++) { const d = (r.h1 / m) * (1 - (i + 0.5) / m) ** 2; s += d; if (i < m / 2) s2 += d; } near(s, r.h, 'piece by piece', 1e-5); near(s2, r.h2, 'first half', 1e-5);
  }
  for (const bad of [{ Q: 15, L: 600, D: 0, f: 0.02 }]) { let threw = false; try { serviceMain(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
