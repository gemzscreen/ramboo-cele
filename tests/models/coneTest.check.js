// Stage 3 checks for js/models/coneTest.js.
import { coneTest } from '../../js/models/coneTest.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 15 mm at 40%, 25 mm at 50%, 24%, 36%: 1; 45; 21; 12/21 = 0.571429
  const h = coneTest({ p: 15, w: 40, q: 25, z: 50, P: 24, c: 36 });
  near(h.L, 45, 'L', 1e-05); near(h.I, 21, 'I', 1e-05); near(h.j, 0.5714285714285714, 'j', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p: u(12, 19), w: u(35, 45), q: u(21, 27), z: u(46, 60), P: u(15, 30), c: u(20, 45) }; let r; try { r = coneTest(v); } catch { continue; }
    near(v.z - r.g * (v.q - 20), r.L, 'from the other trial'); near(v.P + r.j * r.I, v.c, 'water content in the ground');
  }
  for (const bad of [{ p: 21, w: 40, q: 25, z: 50, P: 24, c: 36 }]) { let threw = false; try { coneTest(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
