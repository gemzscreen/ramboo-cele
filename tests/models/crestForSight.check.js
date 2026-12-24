// Stage 3 checks for js/models/crestForSight.js.
import { crestForSight } from '../../js/models/crestForSight.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5% and 4%, 150 m, heights 1 and 0.25 m: 9(22500)/(200 x 2.25) = 450 m
  const h = crestForSight({ g1: 5, g2: 4, S: 150, h1: 1, h2: 0.25 });
  near(h.A, 9, 'A', 1e-05); near(h.H, 2.25, 'H', 1e-05); near(h.L, 450, 'L', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { g1: u(2, 6), g2: u(2, 6), S: u(80, 250), h1: u(1, 1.2), h2: u(0.1, 0.7) }; let r; try { r = crestForSight(v); } catch { continue; }
    const k = r.A / (200 * r.L); near(Math.sqrt(v.h1 / k) + Math.sqrt(v.h2 / k), v.S, 'two tangent lengths to the parabola');
  }
  for (const bad of [{ g1: 5, g2: 0, S: 150, h1: 1, h2: 0.25 }]) { let threw = false; try { crestForSight(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
