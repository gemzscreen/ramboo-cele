// Stage 3 checks for js/models/finenessModulus.js.
import { finenessModulus } from '../../js/models/finenessModulus.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { r1: rng() * 25, r2: 50 + rng() * 30, r3: 80 + rng() * 30, r4: 100 + rng() * 25, r5: 90 + rng() * 25, r6: 40 + rng() * 30 };
    const r = finenessModulus(v);
    // Each sieve's own share counts once for itself and once for every finer sieve in the set.
    const w = [v.r1, v.r2, v.r3, v.r4, v.r5, v.r6]; const FM = w.reduce((t, x, i) => t + x * (6 - i), 0) / 500;
    if (!near(FM, r.FM)) fail('weighted sum disagrees', v);
  }
  // Hand-solved: 1380/500 = 2.76.
  refCheck(finenessModulus({ r1: 15, r2: 60, r3: 95, r4: 115, r5: 105, r6: 55 }), { FM: 2.76 }, failures);
  rejects(finenessModulus, [{ r1: 15, r2: 60, r3: 95, r4: 115, r5: 205, r6: 55 }, { r1: -5, r2: 60, r3: 95, r4: 115, r5: 105, r6: 55 }], failures);
  return failures;
}
