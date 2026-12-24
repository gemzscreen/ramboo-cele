// Stage 3 checks for js/models/concreteMaturity.js.
import { concreteMaturity } from '../../js/models/concreteMaturity.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 7 days at 23: 231; 3 days at 28: 114; 117/42 = 2.785714 days at 32
  const h = concreteMaturity({ d: 7, t1: 3, T1: 28, T2: 32 });
  near(h.M, 231, 'M', 1e-05); near(h.x, 2.7857142857142856, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(3, 28), t1: u(1, 3), T1: u(10, 32), T2: u(10, 35) }; let r; try { r = concreteMaturity(v); } catch { continue; }
    near((v.T1 + 10) * v.t1 + (v.T2 + 10) * r.x, 33 * v.d, 'maturity');
  }
  for (const bad of [{ d: 3, t1: 7, T1: 28, T2: 32 }]) { let threw = false; try { concreteMaturity(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
