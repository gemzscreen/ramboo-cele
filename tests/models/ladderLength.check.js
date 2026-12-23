// Stage 3 checks for js/models/ladderLength.js.
import { ladderLength } from '../../js/models/ladderLength.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { H: 2 + rng() * 6, e: 0.9 + rng() * 0.3 };
    const r = ladderLength(v);
    // Straight from the angle of the ladder, whose tangent is 4.
    if (!near(r.len, (v.H + v.e) / Math.sin(Math.atan(4)))) fail('length disagrees with the angle', v);
    if (!near(r.top / r.base, 4)) fail('slope', v);
  }
  // Hand-solved: 6.0 up, 1.5 out, 6.1847 m.
  refCheck(ladderLength({ H: 5, e: 1 }), { top: 6, base: 1.5, len: 6.1847 }, failures);
  rejects(ladderLength, [{ H: 0, e: 1 }, { H: 5, e: -1 }], failures);
  return failures;
}
