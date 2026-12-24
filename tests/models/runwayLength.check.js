// Stage 3 checks for js/models/runwayLength.js.
import { runwayLength } from '../../js/models/runwayLength.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2000 m, 600 m, 31.1 degrees, 0.5%: 2280; 20 degrees over 11.1: 2736; 2872.8
  const h = runwayLength({ L0: 2000, h: 600, T: 31.1, S: 0.5 });
  near(h.Ts, 11.1, 'Ts', 1e-05); near(h.L1, 2280, 'L1', 1e-05); near(h.L2, 2736, 'L2', 1e-05); near(h.L3, 2872.8, 'L3', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L0: u(1000, 3000), h: u(50, 1500), T: u(26, 36), S: u(0.1, 1) }; let r; try { r = runwayLength(v); } catch { continue; }
    near(Math.log(r.L3 / v.L0), Math.log1p((0.07 * v.h) / 300) + Math.log1p(0.01 * (v.T - r.Ts)) + Math.log1p(0.1 * v.S), 'three factors');
  }
  for (const bad of [{ L0: 2000, h: 600, T: 5, S: 0.5 }]) { let threw = false; try { runwayLength(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
