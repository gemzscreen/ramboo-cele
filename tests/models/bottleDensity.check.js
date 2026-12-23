// Stage 3 checks for js/models/bottleDensity.js.
import { bottleDensity } from '../../js/models/bottleDensity.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6, 66 and 75 N, 1.06: V = 60/9.81 = 6.11620795; s = 69/60 = 1.15; add = 6.11620795(0.09)/0.06 = 9.17431193
  const h = bottleDensity({ W0: 6, Ww: 66, Wb: 75, st: 1.06 });
  near(h.V, 6.11620795, 'V', 1e-05); near(h.s, 1.15, 's', 1e-05); near(h.add, 9.17431193, 'add', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W0: u(3, 9), Ww: u(40, 90), Wb: u(50, 110), st: u(1.02, 1.1) }; let r; try { r = bottleDensity(v); } catch { continue; }
    near((r.V * r.s + r.add) / (r.V + r.add), v.st, 'mass of the mixture'); near(v.W0 + 9.81 * r.V * r.s, v.Wb, 'weight full of brine');
  }
  for (const bad of [{ W0: 6, Ww: 5, Wb: 75, st: 1.06 }]) { let threw = false; try { bottleDensity(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
