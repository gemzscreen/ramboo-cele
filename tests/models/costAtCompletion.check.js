// Stage 3 checks for js/models/costAtCompletion.js.
import { costAtCompletion } from '../../js/models/costAtCompletion.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { B: 10 + rng() * 200, w: 5 + rng() * 90, AC: 1 + rng() * 150 };
    const r = costAtCompletion(v);
    // The spending so far must be the same share of the forecast as the work done.
    if (!near(v.AC / r.eac, v.w / 100)) fail('forecast does not scale the spending to the whole job', v);
  }
  // Hand-solved: EV = 0.4(50) = 20; CPI = 20/22 = 0.90909; 50/0.90909 = 55.0.
  refCheck(costAtCompletion({ B: 50, w: 40, AC: 22 }), { EV: 20, cpi: 0.909091, eac: 55 }, failures);
  rejects(costAtCompletion, [{ B: 0, w: 40, AC: 22 }, { B: 50, w: 140, AC: 22 }], failures);
  return failures;
}
