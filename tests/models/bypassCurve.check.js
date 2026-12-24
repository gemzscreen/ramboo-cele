// Stage 3 checks for js/models/bypassCurve.js.
import { bypassCurve } from '../../js/models/bypassCurve.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: cosine 0.8: 1.25 - 1: 25 m gives 100 m; tangent 75
  const h = bypassCurve({ I: 73.73979529168804, E: 25 });
  near(h.R, 100, 'R', 1e-05); near(h.T, 75, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { I: u(15, 100), E: u(3, 40) }; let r; try { r = bypassCurve(v); } catch { continue; }
    near(Math.hypot(r.R, r.T) - r.R, v.E, 'right triangle');
  }
  for (const bad of [{ I: 73, E: 0 }]) { let threw = false; try { bypassCurve(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
