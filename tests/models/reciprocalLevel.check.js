// Stage 3 checks for js/models/reciprocalLevel.js.
import { reciprocalLevel } from '../../js/models/reciprocalLevel.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { a1: 1 + rng(), b1: 1 + rng() * 2, a2: 1 + rng(), b2: 1 + rng() * 2 };
    const r = reciprocalLevel(v);
    // Take the error off each long sight: both set-ups must then give the same difference.
    const first = v.b1 - r.error - v.a1; const second = v.b2 - (v.a2 - r.error);
    if (!near(first, r.diff) || !near(second, r.diff)) fail('corrected set-ups disagree', v);
  }
  // Hand-solved: 2.45 - 1.4 = 1.05; 2.05 - 1.2 = 0.85; average 0.950.
  refCheck(reciprocalLevel({ a1: 1.4, b1: 2.45, a2: 1.2, b2: 2.05 }), { diff: 0.95, error: 0.1 }, failures);
  rejects(reciprocalLevel, [{ a1: 0, b1: 2.45, a2: 1.2, b2: 2.05 }, { a1: 1.4, b1: NaN, a2: 1.2, b2: 2.05 }], failures);
  return failures;
}
