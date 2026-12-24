// Stage 3 checks for js/models/triangleCost.js.
import { triangleCost } from '../../js/models/triangleCost.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10, 12, 20, budget 16: 16/(10 x 8) = 20%; mean 14
  const h = triangleCost({ a: 10, c: 12, b: 20, x: 16 });
  near(h.m, 14, 'm', 1e-05); near(h.p, 20, 'p', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(5, 10), c: u(11, 15), b: u(20, 30), x: u(15, 19) }; let r; try { r = triangleCost(v); } catch { continue; }
    const top = 2 / (v.b - v.a); near(50 * (v.b - v.x) * ((top * (v.b - v.x)) / (v.b - v.c)), r.p, 'area of the small triangle'); near((top * (v.c - v.a)) / 2 + (top * (v.b - v.c)) / 2, 1, 'whole area');
  }
  for (const bad of [{ a: 10, c: 12, b: 20, x: 11 }]) { let threw = false; try { triangleCost(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
