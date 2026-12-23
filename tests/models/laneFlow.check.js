// Stage 3 checks for js/models/laneFlow.js.
import { laneFlow } from '../../js/models/laneFlow.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3600, 0.90, 2 lanes, 10%, 2.0: 3600/(1.8 × 0.909090909) = 2200
  const h = laneFlow({ V: 3600, phf: 0.9, N: 2, pt: 10, et: 2 });
  near(h.fhv, 0.909090909, 'fhv', 1e-05); near(h.vp, 2200, 'vp', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(1500, 5000), phf: u(0.85, 0.96), N: 2 + Math.floor(3 * rng()), pt: u(4, 25), et: u(1.5, 3) }; let r; try { r = laneFlow(v); } catch { continue; }
    near(((v.V / v.phf) * (1 - v.pt / 100) + (v.V / v.phf) * (v.pt / 100) * v.et) / v.N, r.vp, 'cars and trucks apart');
  }
  for (const bad of [{ V: 3600, phf: 1.9, N: 2, pt: 10, et: 2 }]) { let threw = false; try { laneFlow(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
