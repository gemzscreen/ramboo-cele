// Stage 3 checks for js/models/lensOnBench.js.
import { lensOnBench } from '../../js/models/lensOnBench.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 and 30 cm: 60 cm; 90 cm; twice as large
  const h = lensOnBench({ f: 20, d: 30 });
  near(h.i, 60, 'i', 1e-05); near(h.D, 90, 'D', 1e-05); near(h.M, 2, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { f: u(8, 30), d: u(32, 90) }; let r; try { r = lensOnBench(v); } catch { continue; }
    near(1 / v.d + 1 / r.i, 1 / v.f, 'lens equation'); if (r.D < 4 * v.f - 1e-9) failures.push('never closer than 4f');
  }
  for (const bad of [{ f: 30, d: 20 }]) { let threw = false; try { lensOnBench(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
