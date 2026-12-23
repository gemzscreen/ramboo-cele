// Stage 3 checks for js/models/pipesInSeries.js.
import { pipesInSeries } from '../../js/models/pipesInSeries.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 mm, 300 m; 200 mm, 200 m; 0.02; 12 m: 204.016931 + 1032.83572; Q = 98.4989592; v2 = 3.13531925; hL2 = 10.0206186
  const h = pipesInSeries({ D1: 300, L1: 300, D2: 200, L2: 200, f: 0.02, H: 12 });
  near(h.Q, 98.4989592, 'Q', 1e-05); near(h.v2, 3.13531925, 'v2', 1e-05); near(h.hL2, 10.0206186, 'hL2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D1: u(200, 500), L1: u(100, 800), D2: u(100, 300), L2: u(100, 800), f: u(0.015, 0.03), H: u(3, 30) }; let r; try { r = pipesInSeries(v); } catch { continue; }
    near(r.hL1 + r.hL2, v.H, 'losses add up'); near((v.f * v.L2 * 1000 * r.v2 ** 2) / (v.D2 * 19.62), r.hL2, 'Darcy-Weisbach');
  }
  for (const bad of [{ D1: 300, L1: 300, D2: 0, L2: 200, f: 0.02, H: 12 }]) { let threw = false; try { pipesInSeries(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
