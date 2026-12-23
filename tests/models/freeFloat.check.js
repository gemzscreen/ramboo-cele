// Stage 3 checks for js/models/freeFloat.js.
import { freeFloat } from '../../js/models/freeFloat.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4, 5, 8, 6, 9: D starts at 12, B ends at 9; the work ends at 21; D may wait 3 more
  const h = freeFloat({ a: 4, b: 5, c: 8, d: 6, e: 9 });
  near(h.FF, 3, 'FF', 1e-05); near(h.TF, 6, 'TF', 1e-05); near(h.T, 21, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(1, 9), b: u(1, 9), c: u(1, 9), d: u(1, 9), e: u(1, 9) }; let r; try { r = freeFloat(v); } catch { continue; }
    const f = (b) => freeFloat({ ...v, b }); near(f(v.b + r.FF * 0.999).startD, r.startD, 'D not moved'); near(f(v.b + r.TF * 0.999).T, r.T, 'end not moved'); if (!(f(v.b + r.TF + 0.5).T > r.T)) failures.push('float too small');
  }
  for (const bad of [{ a: 4, b: 0, c: 8, d: 6, e: 9 }]) { let threw = false; try { freeFloat(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
