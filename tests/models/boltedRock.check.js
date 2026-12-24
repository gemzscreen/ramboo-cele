// Stage 3 checks for js/models/boltedRock.js.
import { boltedRock } from '../../js/models/boltedRock.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2000 kN at 30 degrees, 40 m2, 10 kPa, 35 degrees, water 10 kPa, no bolts: 1000; 1332.051; 1.332712; bolts 1100/0.7002075 - 1332.051 = 238.9
  const h = boltedRock({ W: 2000, T: 0, q: 30, f: 35, A: 40, c: 10, u: 10 });
  near(h.S, 1000, 'S', 1e-05); near(h.F, 1.3327120167380593, 'F', 1e-05); near(h.need, 238.9119998474489, 'need', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(500, 4000), T: u(0, 2000), q: u(15, 60), f: u(25, 42), A: u(20, 60), c: u(2, 20), u: u(0, 20) }; let r; try { r = boltedRock(v); } catch { continue; }
    if (r.need > 0) near(boltedRock({ ...v, T: r.need }).F, 1.5, 'safety with these bolts'); if (boltedRock({ ...v, u: v.u + 1 }).F > r.F) failures.push('more water, less safety');
  }
  for (const bad of [{ W: 2000, T: -1, q: 30, f: 35, A: 40, c: 10, u: 10 }]) { let threw = false; try { boltedRock(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
