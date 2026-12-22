// Stage 3 checks for js/models/woodMoisture.js.
import { woodMoisture } from '../../js/models/woodMoisture.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { m1: 500 + rng() * 500, m0: 100 + rng() * 390 };
    const r = woodMoisture(v);
    if (!near(v.m0 * (1 + r.mc / 100), v.m1)) fail('dry mass plus water is not the wet mass', v);
    if (!near(r.wetBasis / 100, r.mc / (100 + r.mc))) fail('relation between the two bases', v);
  }
  // Hand-solved: 120/400 = 30.0%.
  refCheck(woodMoisture({ m1: 520, m0: 400 }), { water: 120, mc: 30 }, failures);
  rejects(woodMoisture, [{ m1: 0, m0: 400 }, { m1: 300, m0: 400 }], failures);
  return failures;
}
