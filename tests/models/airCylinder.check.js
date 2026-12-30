// Stage 3 checks for js/models/airCylinder.js.
import { airCylinder } from '../../js/models/airCylinder.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 L, 300 and 50 bar, 40 L/min, 8 min: 1500; 37.5; 29.5
  const h = airCylinder({ V: 6, p: 300, r: 50, c: 40, o: 8 });
  near(h.A, 1500, 'A', 1e-05); near(h.w, 29.5, 'w', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(4, 9), p: u(180, 300), r: u(30, 60), c: u(30, 60), o: u(2, 8) }; let r; try { r = airCylinder(v); } catch { continue; }
    near(v.V * v.p - v.c * (r.w + v.o), v.V * v.r, 'air left at the end');
  }
  for (const bad of [{ V: 6, p: 40, r: 50, c: 40, o: 8 }]) { let threw = false; try { airCylinder(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
