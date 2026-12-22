// Stage 3 checks for js/models/ellipseSlope.js.
import { ellipseSlope } from '../../js/models/ellipseSlope.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { a: 5 + rng() * 10, b: 2 + rng() * 8, x: 0.5 + rng() * 4 };
    const r = ellipseSlope(v);
    const y = (x) => v.b * Math.sqrt(1 - (x / v.a) ** 2); const h = 1e-5;
    if (!near(-(y(v.x + h) - y(v.x - h)) / (2 * h), r.slope, 1e-5)) fail('slope disagrees with a central difference', v);
  }
  // Hand-solved: y = 4(0.8) = 3.2; 16(6)/(100 x 3.2) = 0.300.
  refCheck(ellipseSlope({ a: 10, b: 4, x: 6 }), { y: 3.2, slope: 0.3 }, failures);
  rejects(ellipseSlope, [{ a: 0, b: 4, x: 6 }, { a: 10, b: 4, x: 10 }], failures);
  return failures;
}
