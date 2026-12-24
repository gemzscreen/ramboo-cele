// Stage 3 checks for js/models/scaledCost.js.
import { scaledCost } from '../../js/models/scaledCost.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 million, 1000 to 4000, 0.5, 100 to 120: 40(2)(1.2) = 96
  const h = scaledCost({ C: 40, Q1: 1000, Q2: 4000, x: 0.5, I1: 100, I2: 120 });
  near(h.f, 2, 'f', 1e-05); near(h.j, 1.2, 'j', 1e-05); near(h.N, 96, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(10, 90), Q1: u(500, 3000), Q2: u(1000, 9000), x: u(0.5, 0.9), I1: u(90, 130), I2: u(130, 200) }; let r; try { r = scaledCost(v); } catch { continue; }
    near(Math.log(r.N / v.C), v.x * Math.log(v.Q2 / v.Q1) + Math.log(v.I2 / v.I1), 'logarithms');
  }
  for (const bad of [{ C: 40, Q1: 0, Q2: 4000, x: 0.5, I1: 100, I2: 120 }]) { let threw = false; try { scaledCost(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
