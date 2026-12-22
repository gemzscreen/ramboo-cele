// Stage 3 checks for js/models/formPressure.js.
import { formPressure } from '../../js/models/formPressure.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { H: 0.5 + rng() * 5, L: 0.5 + rng() * 4, gc: 22 + rng() * 4 };
    const r = formPressure(v);
    let sum = 0; const n = 500; const dz = v.H / n; for (let j = 0; j < n; j++) sum += v.gc * (j + 0.5) * dz * dz * v.L;
    if (!near(sum, r.F, 1e-8)) fail('disagrees with the sum over thin strips', v);
  }
  // Hand-solved: 24(3) = 72 kPa; 0.5(72)(3) = 108 kN/m; x 2.4 = 259.2 kN.
  refCheck(formPressure({ H: 3, L: 2.4, gc: 24 }), { base: 72, F: 259.2 }, failures);
  rejects(formPressure, [{ H: 0, L: 2.4, gc: 24 }, { H: 3, L: NaN, gc: 24 }], failures);
  return failures;
}
