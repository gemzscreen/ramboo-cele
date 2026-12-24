// Stage 3 checks for js/models/bondTest.js.
import { bondTest } from '../../js/models/bondTest.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 mm, 100 mm, 20 pi kN, 400 MPa: 200 MPa; 10 MPa; 200 mm
  const h = bondTest({ db: 20, lb: 100, P: 62.83185307179586, fy: 400 });
  near(h.fs, 200, 'fs', 1e-05); near(h.u, 10, 'u', 1e-05); near(h.Ly, 200, 'Ly', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { db: u(12, 32), lb: u(60, 200), P: u(20, 150), fy: u(280, 420) }; let r; try { r = bondTest(v); } catch { continue; }
    near(r.Ly / v.lb, v.fy / r.fs, 'length in step with the stress');
  }
  for (const bad of [{ db: 20, lb: 0, P: 60, fy: 400 }]) { let threw = false; try { bondTest(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
