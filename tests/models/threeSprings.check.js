// Stage 3 checks for js/models/threeSprings.js.
import { threeSprings } from '../../js/models/threeSprings.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4, 2, 5, 2, 3 and 10: second pivot 4, third 2; z = 5, y = 2.5, x = 1.25
  const h = threeSprings({ a: 4, b: 2, c: 5, d: 2, e: 3, P: 10 });
  near(h.u, 4, 'u', 1e-05); near(h.w, 2, 'w', 1e-05); near(h.z, 5, 'z', 1e-05); near(h.y, 2.5, 'y', 1e-05); near(h.x, 1.25, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(8, 14), b: u(2, 6), c: u(8, 14), d: u(2, 6), e: u(6, 12), P: u(10, 80) }; let r; try { r = threeSprings(v); } catch { continue; }
    near(v.b * r.x + v.d * r.z, v.c * r.y, 'second equation'); near(v.e * r.z - v.d * r.y, v.P, 'third equation');
  }
  for (const bad of [{ a: 4, b: 5, c: 5, d: 2, e: 3, P: 10 }]) { let threw = false; try { threeSprings(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
