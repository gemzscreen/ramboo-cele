// Stage 3 checks for js/models/fallClearance.js.
import { fallClearance } from '../../js/models/fallClearance.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { Ll: 1.2 + rng() * 0.6, dd: 0.6 + rng() * 0.5, hd: 1.4 + rng() * 0.2, sm: 0.6 + rng() * 0.4, ha: 0.3 + rng() * 0.9 };
    const r = fallClearance(v);
    // Track the ring and the feet by their level above the platform.
    const ring = v.ha - v.Ll - v.dd; const feet = ring - v.hd;
    if (!near(r.clear, -(feet - v.sm))) fail('levels disagree', v);
  }
  // Hand-solved: 5.2 below the anchor, 4.6 below the platform.
  refCheck(fallClearance({ Ll: 1.8, dd: 1, hd: 1.5, sm: 0.9, ha: 0.6 }), { below: 5.2, clear: 4.6 }, failures);
  rejects(fallClearance, [{ Ll: 0, dd: 1, hd: 1.5, sm: 0.9, ha: 0.6 }, { Ll: 1.8, dd: 1, hd: 1.5, sm: 0.9, ha: 6 }], failures);
  return failures;
}
