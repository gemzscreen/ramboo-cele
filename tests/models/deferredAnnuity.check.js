// Stage 3 checks for js/models/deferredAnnuity.js.
import { deferredAnnuity } from '../../js/models/deferredAnnuity.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50, 10%, 2 payments at the ends of years 4 and 5 (k = 3): 50/1.4641 + 50/1.61051 = 65.1967389
  const h = deferredAnnuity({ A: 50, i: 10, n: 2, k: 3 });
  near(h.P, 65.1967389, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(20, 200), i: u(5, 15), n: 3 + Math.floor(10 * rng()), k: 1 + Math.floor(6 * rng()) }; let r; try { r = deferredAnnuity(v); } catch { continue; }
    let P = 0; for (let y = v.k + 1; y <= v.k + v.n; y++) P += v.A / (1 + v.i / 100) ** y; near(P, r.P, 'payment by payment');
  }
  for (const bad of [{ A: 50, i: 0, n: 2, k: 3 }]) { let threw = false; try { deferredAnnuity(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
