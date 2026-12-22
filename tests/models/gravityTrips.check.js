// Stage 3 checks for js/models/gravityTrips.js.
import { gravityTrips } from '../../js/models/gravityTrips.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { P: 100 + rng() * 5000, A1: 50 + rng() * 1000, t1: 2 + rng() * 30, A2: 50 + rng() * 1000, t2: 2 + rng() * 30 };
    const r = gravityTrips(v);
    if (!near(r.T1 + r.T2, v.P)) fail('trips are lost or created', v);
    if (!near((r.T1 / r.T2) * (v.t1 / v.t2) ** 2, v.A1 / v.A2, 1e-8)) fail('ratio of trips does not follow the model', v);
  }
  // Hand-solved: 400/25 = 16; 900/100 = 9; 2000(16/25) = 1280.
  refCheck(gravityTrips({ P: 2000, A1: 400, t1: 5, A2: 900, t2: 10 }), { w1: 16, w2: 9, T1: 1280 }, failures);
  rejects(gravityTrips, [{ P: 0, A1: 400, t1: 5, A2: 900, t2: 10 }, { P: 2000, A1: 400, t1: NaN, A2: 900, t2: 10 }], failures);
  return failures;
}
