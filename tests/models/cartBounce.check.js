// Stage 3 checks for js/models/cartBounce.js.
import { cartBounce } from '../../js/models/cartBounce.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600 at 4 into 400, 0.5: 600(4)(1.5)/1000 = 3.6; 3.6 - 2 = 1.6; 4800 - 768 - 2592 = 1440
  const h = cartBounce({ m1: 600, m2: 400, v1: 4, e: 0.5 });
  near(h.b, 3.6, 'b', 1e-05); near(h.a, 1.6, 'a', 1e-05); near(h.lost, 1440, 'lost', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m1: u(200, 900), m2: u(200, 900), v1: u(1, 8), e: u(0, 1) }; let r; try { r = cartBounce(v); } catch { continue; }
    near(v.m1 * r.a + v.m2 * r.b, v.m1 * v.v1, 'momentum'); near(((v.m1 * v.m2) / (v.m1 + v.m2) / 2) * v.v1 ** 2 * (1 - v.e ** 2), r.lost, 'energy lost');
  }
  for (const bad of [{ m1: 600, m2: 400, v1: 4, e: 1.5 }]) { let threw = false; try { cartBounce(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
