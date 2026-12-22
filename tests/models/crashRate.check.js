// Stage 3 checks for js/models/crashRate.js.
import { crashRate } from '../../js/models/crashRate.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { n: 1 + Math.floor(rng() * 100), Q: 500 + rng() * 30000, L: 0.5 + rng() * 20, y: 1 + Math.floor(rng() * 6) };
    const r = crashRate(v);
    // Day by day: the expected crashes at this rate must add up to n.
    let total = 0; for (let day = 0; day < 365 * v.y; day++) total += (r.rate * v.Q * v.L) / 1e8;
    if (!near(total, v.n, 1e-8)) fail('rate times exposure is not the number of crashes', v);
  }
  // Hand-solved: 8000(365)(3)(5) = 43.8 million; 2400/43.8 = 54.79.
  refCheck(crashRate({ n: 24, Q: 8000, L: 5, y: 3 }), { vkm: 43800000, rate: 54.7945 }, failures);
  rejects(crashRate, [{ n: 0, Q: 8000, L: 5, y: 3 }, { n: 24, Q: 8000, L: NaN, y: 3 }], failures);
  return failures;
}
