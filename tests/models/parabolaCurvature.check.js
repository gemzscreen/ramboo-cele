// Stage 3 checks for js/models/parabolaCurvature.js.
import { parabolaCurvature } from '../../js/models/parabolaCurvature.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { a: 0.03 + rng() * 0.4, x: 0.5 + rng() * 6 };
    const r = parabolaCurvature(v);
    // Radius of the circle through three close points on the curve: R = abc/(4 x area).
    const h = 1e-3; const P = [v.x - h, v.x, v.x + h].map((x) => [x, v.a * x * x]);
    const d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    const cross = Math.abs((P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[2][0] - P[0][0]) * (P[1][1] - P[0][1]));
    if (!near(r.R, (d(P[0], P[1]) * d(P[1], P[2]) * d(P[0], P[2])) / (2 * cross), 1e-4)) fail('radius disagrees with the circle through three points', v);
  }
  // Hand-solved: y' = 1, y'' = 0.2, R = 2.828427/0.2 = 14.1421.
  refCheck(parabolaCurvature({ a: 0.1, x: 5 }), { d1: 1, d2: 0.2, R: 14.14214 }, failures);
  rejects(parabolaCurvature, [{ a: 0, x: 5 }, { a: 0.1, x: NaN }], failures);
  return failures;
}
