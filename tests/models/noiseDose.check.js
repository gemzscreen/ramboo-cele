// Stage 3 checks for js/models/noiseDose.js.
import { noiseDose } from '../../js/models/noiseDose.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { L1: 90 + Math.floor(rng() * 3) * 5, C1: 1 + rng() * 5, L2: 95 + Math.floor(rng() * 3) * 5, C2: 0.5 + rng() * 3 };
    const r = noiseDose(v);
    // Table of allowed hours: 90 dBA 8 h, 95 dBA 4 h, 100 dBA 2 h, 105 dBA 1 h.
    const table = { 90: 8, 95: 4, 100: 2, 105: 1 }; const D = v.C1 / table[v.L1] + v.C2 / table[v.L2];
    if (!near(r.D, 100 * D)) fail('exposure disagrees with the table', v);
  }
  // Hand-solved: 4/8 + 1.5/2 = 125%.
  refCheck(noiseDose({ L1: 90, C1: 4, L2: 100, C2: 1.5 }), { T1: 8, T2: 2, D: 125 }, failures);
  rejects(noiseDose, [{ L1: 90, C1: 0, L2: 100, C2: 1.5 }, { L1: 80, C1: 4, L2: 100, C2: 1.5 }], failures);
  return failures;
}
