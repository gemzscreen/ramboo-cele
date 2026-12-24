// Stage 3 checks for js/models/mixedVapors.js.
import { mixedVapors } from '../../js/models/mixedVapors.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 of 50 and 200: 0.4(200) = 80 ppm
  const h = mixedVapors({ c1: 30, L1: 50, L2: 200 });
  near(h.c2, 80, 'c2', 1e-05); near(h.s, 0.6, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { c1: u(5, 45), L1: 50, L2: u(60, 300) }; let r; try { r = mixedVapors(v); } catch { continue; }
    near(v.c1 / v.L1 + r.c2 / v.L2, 1, 'sum of the shares');
  }
  for (const bad of [{ c1: 50, L1: 50, L2: 200 }]) { let threw = false; try { mixedVapors(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
