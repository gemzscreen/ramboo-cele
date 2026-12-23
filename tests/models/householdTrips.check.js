// Stage 3 checks for js/models/householdTrips.js.
import { householdTrips } from '../../js/models/householdTrips.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 800, 40 and 45%, 3, 5, 8: 1.2 + 2.25 + 1.2 = 4.65; 3720
  const h = householdTrips({ H: 800, p0: 40, p1: 45, t0: 3, t1: 5, t2: 8 });
  near(h.mean, 4.65, 'mean', 1e-05); near(h.T, 3720, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(300, 3000), p0: u(20, 50), p1: u(20, 45), t0: u(2, 4), t1: u(4, 6), t2: u(6, 10) }; let r; try { r = householdTrips(v); } catch { continue; }
    const h = [v.p0, v.p1, r.p2].map((p) => (p * v.H) / 100); near(h[0] + h[1] + h[2], v.H, 'households'); near(h[0] * v.t0 + h[1] * v.t1 + h[2] * v.t2, r.T, 'by group');
  }
  for (const bad of [{ H: 800, p0: 60, p1: 45, t0: 3, t1: 5, t2: 8 }]) { let threw = false; try { householdTrips(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
