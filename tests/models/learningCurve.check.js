// Stage 3 checks for js/models/learningCurve.js.
import { learningCurve } from '../../js/models/learningCurve.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 h, 80 percent, unit 8: 100(0.8)^3 = 51.2
  const h = learningCurve({ T1: 100, r: 80, n: 8 });
  near(h.T, 51.2, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { T1: u(20, 400), r: u(75, 97), n: Math.round(u(3, 30)) }; let r; try { r = learningCurve(v); } catch { continue; }
    near(learningCurve({ ...v, n: 2 * v.n }).T / r.T, v.r / 100, 'doubling');
  }
  for (const bad of [{ T1: 0, r: 80, n: 8 }]) { let threw = false; try { learningCurve(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
