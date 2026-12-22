// Stage 3 checks for js/models/dopplerApproach.js.
import { dopplerApproach } from '../../js/models/dopplerApproach.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { f: 100 + rng() * 2000, u: 10 + rng() * 200 };
    const r = dopplerApproach(v);
    // Two crests sent one period apart from 1000 m and slightly nearer; time between their arrivals.
    const T = 1 / v.f; const t1 = 1000 / 343; const t2 = T + (1000 - (v.u / 3.6) * T) / 343;
    if (!near(1 / (t2 - t1), r.heard, 1e-6)) fail('disagrees with the arrival times of two crests', v);
  }
  // Hand-solved: 90/3.6 = 25; 600(343)/318 = 647.17.
  refCheck(dopplerApproach({ f: 600, u: 90 }), { us: 25, heard: 647.17, away: 559.239 }, failures);
  rejects(dopplerApproach, [{ f: 0, u: 90 }, { f: 600, u: 1300 }], failures);
  return failures;
}
