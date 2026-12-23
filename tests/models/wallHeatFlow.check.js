// Stage 3 checks for js/models/wallHeatFlow.js.
import { wallHeatFlow } from '../../js/models/wallHeatFlow.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 mm of 0.8 and 50 mm of 0.04, 12 m², 15 degrees: R 0.125 + 1.25; 180/1.375 = 130.909091
  const h = wallHeatFlow({ t1: 100, k1: 0.8, t2: 50, k2: 0.04, A: 12, dT: 15 });
  near(h.Q, 130.909091, 'Q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { t1: u(80, 250), k1: u(0.5, 1.6), t2: u(10, 80), k2: u(0.03, 0.06), A: u(5, 30), dT: u(5, 25) }; let r; try { r = wallHeatFlow(v); } catch { continue; }
    const mid = (r.Q * r.R1) / v.A; near((v.A * (v.dT - mid)) / r.R2, r.Q, 'same heat through each layer');
  }
  for (const bad of [{ t1: 100, k1: 0, t2: 50, k2: 0.04, A: 12, dT: 15 }]) { let threw = false; try { wallHeatFlow(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
