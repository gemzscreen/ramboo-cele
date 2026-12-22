// Stage 3 checks for js/models/branchCurrent.js.
import { branchCurrent } from '../../js/models/branchCurrent.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { V: 5 + rng() * 100, R1: 1 + rng() * 20, R2: 1 + rng() * 30, R3: 1 + rng() * 30 };
    const r = branchCurrent(v);
    // Kirchhoff: loop through R1 and R2, and the current split at the junction.
    if (!near((r.I2 + r.I3) * v.R1 + r.I2 * v.R2, v.V)) fail('voltage loop does not close', v);
    if (!near(r.I2 * v.R2, r.I3 * v.R3)) fail('parallel branches must have the same voltage', v);
  }
  // Hand-solved: Rp = 6(12)/18 = 4; total 8; 24/8 = 3 A; 12 V across the lamps; 12/6 = 2.00 A.
  refCheck(branchCurrent({ V: 24, R1: 4, R2: 6, R3: 12 }), { I: 3, I2: 2, I3: 1 }, failures);
  rejects(branchCurrent, [{ V: 24, R1: 0, R2: 6, R3: 12 }, { V: NaN, R1: 4, R2: 6, R3: 12 }], failures);
  return failures;
}
