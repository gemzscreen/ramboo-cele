// Stage 3 checks for js/models/roughJoint.js.
import { roughJoint } from '../../js/models/roughJoint.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 x 600, 28 MPa, 8 of 16 mm, 400 kN: 506.676; 5.54 MPa: 747.9; 6.3157, so 7
  const h = roughJoint({ b: 300, h: 600, fc: 28, n: 8, D: 16, V: 400 });
  near(h.R, 506.6760631709618, 'R', 1e-05); near(h.lim, 747.9, 'lim', 1e-05); near(h.N, 7, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(250, 500), h: u(400, 900), fc: u(21, 35), n: 4 + Math.floor(u(0, 10)), D: u(12, 25), V: u(100, 900) }; let r; try { r = roughJoint(v); } catch { continue; }
    if (!(r.N * 0.315 * r.Ab >= v.V - 1e-6 && (r.N - 1) * 0.315 * r.Ab < v.V)) failures.push('least number of bars');
  }
  for (const bad of [{ b: 300, h: 0, fc: 28, n: 8, D: 16, V: 400 }]) { let threw = false; try { roughJoint(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
