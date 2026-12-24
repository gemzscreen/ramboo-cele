// Stage 3 checks for js/models/yearCount.js.
import { yearCount } from '../../js/models/yearCount.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8000 in 80%: 10 000; 125% and 80% cancel
  const h = yearCount({ C: 8000, s: 80, w: 125, m: 80 });
  near(h.D, 10000, 'D', 1e-05); near(h.A, 10000, 'A', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(2000, 15000), s: u(60, 90), w: u(85, 115), m: u(85, 115) }; let r; try { r = yearCount(v); } catch { continue; }
    near((r.A * v.w * v.m * v.s) / 1e6, v.C, 'back to the count');
  }
  for (const bad of [{ C: 8000, s: 0, w: 110, m: 90 }]) { let threw = false; try { yearCount(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
