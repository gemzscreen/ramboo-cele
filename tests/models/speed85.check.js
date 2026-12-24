// Stage 3 checks for js/models/speed85.js.
import { speed85 } from '../../js/models/speed85.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30, 10 km/h; 10, 30, 40, 15, 5: 85 of 100, 80 below 60: 60 + 5(10)/15 = 63.33333
  const h = speed85({ lo: 30, w: 10, n1: 10, n2: 30, n3: 40, n4: 15, n5: 5 });
  near(h.F3, 80, 'F3', 1e-05); near(h.S, 63.333333333333336, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { lo: u(20, 40), w: 10, n1: 10, n2: u(25, 35), n3: 40, n4: u(18, 25), n5: 5 }; let r; try { r = speed85(v); } catch { continue; }
    near(r.F3 + (v.n4 * (r.S - r.L4)) / v.w, 0.85 * r.N, 'vehicles below this speed');
  }
  for (const bad of [{ lo: 30, w: 10, n1: 10, n2: 10, n3: 40, n4: 15, n5: 50 }]) { let threw = false; try { speed85(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
