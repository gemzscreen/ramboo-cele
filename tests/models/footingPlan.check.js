// Stage 3 checks for js/models/footingPlan.js.
import { footingPlan } from '../../js/models/footingPlan.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1200 and 800 kN, 4.2 m, 0.4 m, 160 kPa: L 5; x = 0.4 + 1.68 = 2.08; 12.5 m2, sum 5; 5(1.248 - 1) = 1.24; 3.76
  const h = footingPlan({ P1: 1200, P2: 800, S: 4.2, r: 0.4, q: 160 });
  near(h.x, 2.08, 'x', 1e-05); near(h.B2, 1.24, 'B2', 1e-05); near(h.B1, 3.76, 'B1', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P1: u(400, 2000), P2: u(400, 2000), S: u(3, 7), r: u(0.3, 3), q: u(100, 300) }; let r; try { r = footingPlan(v); } catch { continue; }
    // Area and centroid of the plan from the two triangles.
    near(((r.B1 + r.B2) * r.L) / 2, r.A, 'area'); near((r.B1 * r.L * r.L) / 6 + (r.B2 * r.L * r.L) / 3, r.A * r.x, 'first moment');
  }
  for (const bad of [{ P1: 1200, P2: 800, S: 4.2, r: 0.4, q: 0 }]) { let threw = false; try { footingPlan(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
