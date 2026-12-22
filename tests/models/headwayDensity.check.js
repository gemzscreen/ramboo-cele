// Stage 3 checks for js/models/headwayDensity.js.
import { headwayDensity } from '../../js/models/headwayDensity.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { h: 1 + rng() * 10, u: 10 + rng() * 120 };
    const r = headwayDensity(v);
    // Distance travelled during one headway is the spacing.
    if (!near((v.u / 3.6) * v.h, 1000 / r.k)) fail('spacing disagrees with speed times headway', v);
  }
  // Hand-solved: 3600/2.4 = 1500 veh/h; 1500/60 = 25.0.
  refCheck(headwayDensity({ h: 2.4, u: 60 }), { q: 1500, k: 25 }, failures);
  rejects(headwayDensity, [{ h: 0, u: 60 }, { h: 2.4, u: NaN }], failures);
  return failures;
}
