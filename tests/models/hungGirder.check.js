// Stage 3 checks for js/models/hungGirder.js.
import { hungGirder } from '../../js/models/hungGirder.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 m, 10 m, 30 m, 200 kN: 6000/20 = 300; 24 000/10 000 = 2.4; 4200(0.4) = 1680
  const h = hungGirder({ L: 100, d: 10, a: 30, P: 200 });
  near(h.H, 300, 'H', 1e-05); near(h.q, 2.4, 'q', 1e-05); near(h.M, 1680, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(50, 200), d: u(5, 25), a: u(5, 24), P: u(50, 500) }; let r; try { r = hungGirder(v); } catch { continue; }
    const A = (v.P * (v.L - v.a)) / v.L - (r.q * v.L) / 2; near(A * v.a + (r.q * v.a * v.a) / 2, r.M, 'girder alone, under the load'); near((A * v.L) / 2 + (r.q * v.L * v.L) / 8 + v.P * v.a, v.P * v.L / 2, 'no moment at the hinge');
  }
  for (const bad of [{ L: 100, d: 10, a: 60, P: 200 }]) { let threw = false; try { hungGirder(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
