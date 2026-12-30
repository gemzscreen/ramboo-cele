// Stage 3 checks for js/models/twoWaters.js.
import { twoWaters } from '../../js/models/twoWaters.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1, 2, 4, 3 m, 17, 19, 18: 55 + 72 = 127; 9.81(3) = 29.43; 97.57; 91 - 9.81(2.5) = 66.475
  const h = twoWaters({ d: 1, a: 2, c: 4, u: 3, g1: 17, g2: 19, g3: 18 });
  near(h.T, 127, 'T', 1e-05); near(h.E, 97.57, 'E', 1e-05); near(h.M, 66.475, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(1, 3), a: u(1, 5), c: u(2, 7), u: u(0.5, 2.9), g1: u(16, 18), g2: u(18, 20), g3: u(17, 20) }; let r; try { r = twoWaters(v); } catch { continue; }
    near(r.E, r.top - 9.81 * v.a + v.c * (v.g3 - 9.81) + 9.81 * v.u, 'grains plus the drag of the water'); near((r.top - 9.81 * v.a + r.E) / 2, r.M, 'straight line in the clay');
  }
  for (const bad of [{ d: 1, a: 2, c: 4, u: 7, g1: 17, g2: 19, g3: 18 }]) { let threw = false; try { twoWaters(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
