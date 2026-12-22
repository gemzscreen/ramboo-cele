// Stage 3 checks for js/models/meanLowerLimit.js.
import { meanLowerLimit } from '../../js/models/meanLowerLimit.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { m: 30 + rng() * 80, s: 2 + rng() * 20, n: 30 + Math.floor(rng() * 200), z: 1.96 };
    const r = meanLowerLimit(v);
    // Going from the lower limit back to the mean must take z standard errors.
    if (!near(((v.m - r.lower) * Math.sqrt(v.n)) / v.s, v.z, 1e-7)) fail('limit is not z standard errors away', v);
    if (!near((r.lower + r.upper) / 2, v.m)) fail('interval is not centred on the mean', v);
  }
  // Hand-solved: se = 15/6 = 2.5; 1.96(2.5) = 4.9; 60 - 4.9 = 55.1.
  refCheck(meanLowerLimit({ m: 60, s: 15, n: 36, z: 1.96 }), { se: 2.5, lower: 55.1, upper: 64.9 }, failures);
  rejects(meanLowerLimit, [{ m: 60, s: 0, n: 36, z: 1.96 }], failures);
  return failures;
}
