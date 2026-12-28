// Stage 3 checks for js/models/artesianLevel.js.
import { artesianLevel } from '../../js/models/artesianLevel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand at 5 km: 25 + 85(0.0820850) + 3.75 = 35.727225; 80 - 5(5) = 55; over 19.272775; 189.065923 kPa
  const h = artesianLevel({ x: 5, H: 80, i: 5, w: 4 }); near(h.g, 35.727225, 'g', 1e-5); near(h.u, 55, 'u'); near(h.p, 189.065923, 'p', 1e-5); near(h.table, 31.727225, 'table', 1e-5);
  for (let k = 0; k < runs; k++) { const v = { x: u(1, 9), H: u(40, 100), i: u(2, 8), w: u(1, 10) }; const r = artesianLevel(v); near(r.table + v.w + r.p / 9.81 + v.i * v.x, v.H, 'back to the source'); }
  for (const bad of [{ x: -1, H: 80, i: 5, w: 4 }]) { let threw = false; try { artesianLevel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
