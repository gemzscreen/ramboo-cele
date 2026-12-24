// Stage 3 checks for js/models/curvedBar.js.
import { curvedBar } from '../../js/models/curvedBar.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 by 50, inside radius 50: rn = 50/ln 2 = 72.1348, e = 2.8652; 50 kN: 20 MPa and 20(75)(22.1348)/(2.8652 x 50); 20(75)(27.8652)/(2.8652 x 100) - 20
  const h = curvedBar({ b: 50, h: 50, ri: 50, P: 50 });
  near(h.rn, 72.13475204444818, 'rn', 1e-05); near(h.si, 251.75745053644278, 'si', 1e-05); near(h.so, 125.87872526822139, 'so', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(30, 60), h: u(40, 100), ri: u(30, 100), P: u(5, 40) }; let r; try { r = curvedBar(v); } catch { continue; }
    const f = (x) => (1000 * v.P) / r.A + (r.M * (r.rn - x)) / (r.A * r.e * x); let [F, Q] = [0, 0]; const n = 2000; for (let i = 0; i < n; i++) { const x = v.ri + ((i + 0.5) * v.h) / n; F += (f(x) * v.b * v.h) / n; Q += (f(x) * x * v.b * v.h) / n; } near(F, 1000 * v.P, 'force', 1e-4); near(Q / (r.M * 1), 0, 'no moment about the center of curvature', 1e-4, 1);
  }
  for (const bad of [{ b: 50, h: 50, ri: 0, P: 50 }]) { let threw = false; try { curvedBar(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
