// Stage 3 checks for js/models/tankOnClay.js.
import { tankOnClay } from '../../js/models/tankOnClay.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 m, 8 m, 0.85, 15 MPa: q 66.708; S = 66.708(12)(0.75)/15 = 40.0248 mm; diff 14.408928
  const h = tankOnClay({ D: 12, h: 8, sg: 0.85, E: 15 });
  near(h.q, 66.708, 'q', 1e-05); near(h.Sc, 40.0248, 'Sc', 1e-05); near(h.diff, 14.408928, 'diff', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(6, 30), h: u(4, 12), sg: u(0.8, 1), E: u(8, 40) }; let r; try { r = tankOnClay(v); } catch { continue; }
    // Sum of point loads on an elastic half-space (Boussinesq surface settlement), ring by ring, at the center.
    let s = 0; const N = 2000; for (let j = 0; j < N; j++) { const a = ((j + 0.5) * v.D) / 2 / N; s += (r.q * 2 * Math.PI * a * (v.D / 2 / N) * 0.75) / (Math.PI * v.E * a); } near(s, r.Sc, 'rings of load', 1e-6); if (Math.abs(r.Se / r.Sc - 2 / Math.PI) > 0.004) failures.push('edge influence');
  }
  for (const bad of [{ D: 12, h: 8, sg: 0.85, E: 0 }]) { let threw = false; try { tankOnClay(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
