// Stage 3 checks for js/models/eccentricFooting.js.
import { eccentricFooting } from '../../js/models/eccentricFooting.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { B: 1 + rng() * 3, L: 1.5 + rng() * 4, P: 500 + rng() * 1500, M: 10 + rng() * 110 };
    const r = eccentricFooting(v);
    // The trapezoidal pressure block must carry the load and the moment.
    if (!near(((r.qmax + r.qmin) / 2) * v.B * v.L, v.P)) fail('pressure block does not carry the load', v);
    const couple = ((r.qmax - r.qmin) / 2) * (v.L / 2) * 0.5 * v.B * ((2 * v.L) / 3);
    if (!near(couple, v.M)) fail('pressure block does not carry the moment', v);
  }
  // Hand-solved: e 0.2 m; 210 kPa; 90 kPa.
  refCheck(eccentricFooting({ B: 2, L: 3, P: 900, M: 180 }), { e: 0.2, qmax: 210, qmin: 90 }, failures);
  rejects(eccentricFooting, [{ B: 0, L: 3, P: 900, M: 180 }, { B: 2, L: 3, P: 900, M: 500 }], failures);
  return failures;
}
