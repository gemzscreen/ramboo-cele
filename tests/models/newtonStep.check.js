// Stage 3 checks for js/models/newtonStep.js.
import { newtonStep } from '../../js/models/newtonStep.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { p: 1 + rng() * 5, q: 1 + rng() * 30, x0: 2 + rng() * 3 };
    const r = newtonStep(v);
    // The tangent at x0, with its slope taken by a central difference, must cross zero at x1.
    const F = (x) => x * x * x - v.p * x - v.q; const h = 1e-4;
    const slope = (F(v.x0 + h) - F(v.x0 - h)) / (2 * h);
    if (Math.abs(F(v.x0) + slope * (r.x1 - v.x0)) > 1e-5 * (1 + Math.abs(F(v.x0)))) fail('the tangent does not cross zero at x1', v);
  }
  // Hand-solved: f(2) = -8; f'(2) = 9; x1 = 2.88889.
  refCheck(newtonStep({ p: 3, q: 10, x0: 2 }), { fx: -8, slope: 9, x1: 2.888889 }, failures);
  rejects(newtonStep, [{ p: 12, q: 10, x0: 2 }, { p: NaN, q: 10, x0: 2 }], failures);
  return failures;
}
