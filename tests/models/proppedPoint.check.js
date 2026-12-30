// Stage 3 checks for js/models/proppedPoint.js.
import { proppedPoint } from '../../js/models/proppedPoint.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 m, 4 m, 100 kN: 1600(26)/2000 = 20.8; 2400(16)/200 = 192; 124.8
  const h = proppedPoint({ L: 10, a: 4, P: 100 });
  near(h.R, 20.8, 'R', 1e-05); near(h.A, 192, 'A', 1e-05); near(h.C, 124.8, 'C', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(4, 14), a: u(1, 3.8), P: u(10, 300) }; let r; try { r = proppedPoint(v); } catch { continue; }
    near(v.P * v.a - r.R * v.L, r.A, 'statics'); near((r.R * v.L ** 3) / 3, (v.P * v.a ** 2 * (3 * v.L - v.a)) / 6, 'B does not move');
  }
  for (const bad of [{ L: 10, a: 12, P: 100 }]) { let threw = false; try { proppedPoint(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
