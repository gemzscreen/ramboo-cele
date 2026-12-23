// Stage 3 checks for js/models/hydrantMain.js.
import { hydrantMain } from '../../js/models/hydrantMain.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 35 m, 1200 m, 200 mm, C 120, 30 L/s: 0.2^4.87 = 3.944733e-4, 120^1.852 = 7089.91, 0.03^1.852 = 1.512250e-3: hf 6.923; 275.4 kPa; 30(20.7288/6.923)^0.53996 = 54.23
  const h = hydrantMain({ h: 35, L: 1200, D: 200, C: 120, Q: 30 });
  near(h.hf, 6.9233212, 'hf', 1e-05); near(h.p, 275.43222, 'p', 1e-05); near(h.still, 343.35, 'still', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(20, 60), L: u(300, 3000), D: u(150, 350), C: u(90, 140), Q: u(10, 60) }; let r; try { r = hydrantMain(v); } catch { continue; }
    near(hydrantMain({ ...v, Q: r.Qm }).p, 140, 'pressure at the largest flow'); near(v.Q / 1000, 0.2785 * v.C * (v.D / 1000) ** 2.63 * (r.hf / v.L) ** 0.54, 'flow form of the formula', 2e-3);
  }
  for (const bad of [{ h: 10, L: 1200, D: 200, C: 120, Q: 30 }]) { let threw = false; try { hydrantMain(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
