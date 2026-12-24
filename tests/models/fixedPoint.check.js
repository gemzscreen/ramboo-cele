// Stage 3 checks for js/models/fixedPoint.js.
import { fixedPoint } from '../../js/models/fixedPoint.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 and 3 from 1: sqrt 9 = 3; sqrt 15
  const h = fixedPoint({ a: 6, b: 3, x0: 1 });
  near(h.x1, 3, 'x1', 1e-05); near(h.x2, 3.872983346207417, 'x2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(4, 30), b: u(2, 6), x0: u(0.5, 3) }; let r; try { r = fixedPoint(v); } catch { continue; }
    near(r.root ** 2, v.a + v.b * r.root, 'root'); if (Math.abs(r.x3 - r.root) >= Math.abs(r.x2 - r.root) + 1e-12) failures.push('does not come closer');
  }
  for (const bad of [{ a: 6, b: 0, x0: 1 }]) { let threw = false; try { fixedPoint(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
