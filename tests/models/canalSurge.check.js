// Stage 3 checks for js/models/canalSurge.js.
import { canalSurge } from '../../js/models/canalSurge.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m and 1.5 m/s to 2.5 m: c^2 = 9.81(2.5)(4.5)/4 = 27.590625; c - 1.5; 0.8c - c + 1.5 = 0.449464; 12.5 of it; 2000 m
  const h = canalSurge({ y1: 2, V1: 1.5, y2: 2.5, b: 5, L: 2 });
  near(h.Vw, 3.7526778884679386, 'Vw', 1e-05); near(h.Q2, 5.618305278830152, 'Q2', 1e-05); near(h.t, 8.882545831009743, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { y1: u(1, 3), V1: u(0.8, 2), y2: 3 + u(0.1, 0.6), b: u(3, 10), L: u(1, 5) }; let r; try { r = canalSurge(v); } catch { continue; }
    near((v.V1 + r.Vw) * v.y1, (r.V2 + r.Vw) * v.y2, 'water balance'); near((9.81 * (v.y2 ** 2 - v.y1 ** 2)) / 2, v.y1 * r.c * (v.V1 - r.V2), 'momentum'); near(r.Q1 - r.Q2, v.b * r.Vw * (v.y2 - v.y1), 'water stored behind the wave');
  }
  for (const bad of [{ y1: 2, V1: 1.5, y2: 1.5, b: 5, L: 2 }]) { let threw = false; try { canalSurge(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
