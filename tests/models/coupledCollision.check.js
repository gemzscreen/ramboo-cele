// Stage 3 checks for js/models/coupledCollision.js.
import { coupledCollision } from '../../js/models/coupledCollision.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1200 kg at 15 m/s into 1800 kg: v 6; 135 - 54 = 81
  const h = coupledCollision({ m1: 1200, m2: 1800, v1: 15 });
  near(h.v, 6, 'v', 1e-05); near(h.lost, 81, 'lost', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m1: u(500, 5000), m2: u(500, 5000), v1: u(1, 20) }; let r; try { r = coupledCollision(v); } catch { continue; }
    near((((v.m1 * v.m2) / (v.m1 + v.m2)) * v.v1 ** 2) / 2000, r.lost, 'reduced mass');
  }
  for (const bad of [{ m1: 1200, m2: 0, v1: 15 }]) { let threw = false; try { coupledCollision(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
