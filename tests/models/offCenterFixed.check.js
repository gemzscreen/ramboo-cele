// Stage 3 checks for js/models/offCenterFixed.js.
import { offCenterFixed } from '../../js/models/offCenterFixed.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 m, 4 m, 100 kN: 144; 96; 115.2; 100(36)(18)/1000 = 64.8
  const h = offCenterFixed({ L: 10, a: 4, P: 100 });
  near(h.A, 144, 'A', 1e-05); near(h.B, 96, 'B', 1e-05); near(h.C, 115.2, 'C', 1e-05); near(h.R, 64.8, 'R', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(4, 15), a: u(0.5, 3.9), P: u(20, 400) }; let r; try { r = offCenterFixed(v); } catch { continue; }
    near(r.R * v.a - r.A, r.C, 'moment under the load'); near(r.R * v.L - r.A - v.P * r.b, -r.B, 'moment at the right end'); near((r.R * v.L ** 2) / 2 - r.A * v.L - (v.P * r.b ** 2) / 2 + 1, 1, 'no turn of the ends', 1e-6 * v.P * v.L ** 2);
  }
  for (const bad of [{ L: 10, a: 12, P: 100 }]) { let threw = false; try { offCenterFixed(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
