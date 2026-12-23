// Stage 3 checks for js/models/twoCarts.js.
import { twoCarts } from '../../js/models/twoCarts.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 and 2 kg, 3 and -3 m/s, 0.5: center (12 - 6)/6 = 1; J 1.5(8)(6)/6 = 12; 3 - 3 = 0; -3 + 6 = 3; 27 - 9 = 18
  const h = twoCarts({ m1: 4, m2: 2, v1: 3, v2: -3, e: 0.5 });
  near(h.J, 12, 'J', 1e-5); near(h.u2, 3, 'u2', 1e-5); near(h.lost, 18, 'lost', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { m1: u(1, 8), m2: u(1, 8), v1: u(1, 4), v2: u(-4, 0.5), e: u(0, 1) }; let r; try { r = twoCarts(v); } catch { continue; }
    near(v.m1 * r.u1 + v.m2 * r.u2, v.m1 * v.v1 + v.m2 * v.v2, 'momentum'); near(r.u2 - r.u1, v.e * (v.v1 - v.v2), 'restitution', 1e-4); near(r.lost + 1, 1 + ((1 - v.e ** 2) * v.m1 * v.m2 * (v.v1 - v.v2) ** 2) / (2 * (v.m1 + v.m2)), 'energy lost');
  }
  for (const bad of [{ m1: 4, m2: 0, v1: 3, v2: -3, e: 0.5 }]) { let threw = false; try { twoCarts(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
