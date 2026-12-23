// Stage 3 checks for js/models/averageStrength.js.
import { averageStrength } from '../../js/models/averageStrength.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { fc: 21 + rng() * 14, s: 2 + rng() * 4 };
    const r = averageStrength(v);
    // Smallest target that passes both rules, found by bisection.
    let lo = v.fc; let hi = v.fc + 60; for (let j = 0; j < 60; j++) { const m = (lo + hi) / 2; if (m - 1.34 * v.s >= v.fc && m - 2.33 * v.s >= v.fc - 3.5) hi = m; else lo = m; }
    if (!near(hi, r.fcr)) fail('target disagrees with bisection', v);
  }
  // Hand-solved: 34.7 and 36.15.
  refCheck(averageStrength({ fc: 28, s: 5 }), { a: 34.7, b: 36.15, fcr: 36.15 }, failures);
  rejects(averageStrength, [{ fc: 40, s: 5 }, { fc: 28, s: 0 }], failures);
  return failures;
}
