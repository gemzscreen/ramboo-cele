// Stage 3 checks for js/models/quadInterp.js.
import { quadInterp } from '../../js/models/quadInterp.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { y1: 1 + rng() * 20, y2: 1 + rng() * 40, y3: 1 + rng() * 60 };
    const r = quadInterp(v);
    // Lagrange form at x = 2.5.
    const L = v.y1 * ((0.5 * -0.5) / 2) + v.y2 * ((1.5 * -0.5) / -1) + v.y3 * ((1.5 * 0.5) / 2);
    if (!near(L, r.y, 1e-8)) fail('disagrees with the Lagrange form', v);
  }
  // Hand-solved: differences 7 and 14, second 7; 5 + 10.5 + 2.625 = 18.125.
  refCheck(quadInterp({ y1: 5, y2: 12, y3: 26 }), { d1: 7, dd: 7, y: 18.125 }, failures);
  rejects(quadInterp, [{ y1: 0, y2: 12, y3: 26 }, { y1: 5, y2: NaN, y3: 26 }], failures);
  return failures;
}
