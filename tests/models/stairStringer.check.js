// Stage 3 checks for js/models/stairStringer.js.
import { stairStringer } from '../../js/models/stairStringer.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 and 4 m, 6 and 9 kN/m: (36(4) + 12)/6 = 26; 2.88889; 37.5556
  const h = stairStringer({ a: 2, b: 4, w1: 6, w2: 9 });
  near(h.B, 26, 'B', 1e-05); near(h.x, 2.888888888888889, 'x', 1e-05); near(h.M, 37.55555555555556, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(1, 2.5), b: u(3, 5), w1: u(4, 10), w2: u(6, 14) }; let r; try { r = stairStringer(v); } catch { continue; }
    const y = r.L - r.x; near(r.A * y - v.w1 * v.a * (y - v.a / 2) - (v.w2 * (y - v.a) ** 2) / 2, r.M, 'moment from the other side');
  }
  for (const bad of [{ a: 2, b: 4, w1: 6, w2: 0 }]) { let threw = false; try { stairStringer(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
