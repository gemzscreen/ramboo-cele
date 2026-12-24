// Stage 3 checks for js/models/lateFinish.js.
import { lateFinish } from '../../js/models/lateFinish.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 million, 80% done: 10 million: 10 000 pesos a day, 30 days
  const h = lateFinish({ C: 50, p: 80, d: 30 });
  near(h.U, 10, 'U', 1e-05); near(h.D, 300, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(10, 200), p: u(60, 95), d: u(10, 60) }; let r; try { r = lateFinish(v); } catch { continue; }
    near((r.D * 1000) / v.d, 0.001 * (1e6 * v.C - 1e4 * v.C * v.p), 'pesos a day');
  }
  for (const bad of [{ C: 50, p: 100, d: 30 }]) { let threw = false; try { lateFinish(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
