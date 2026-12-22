// Stage 3 checks for js/models/deflectionAngle.js.
import { deflectionAngle } from '../../js/models/deflectionAngle.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { R: 50 + rng() * 800, s: 5 + rng() * 100 };
    const r = deflectionAngle(v);
    // Coordinates of the stake: tangent along x, centre at (0, R).
    const t = v.s / v.R; const x = v.R * Math.sin(t); const y = v.R * (1 - Math.cos(t));
    if (!near((Math.atan2(y, x) * 180) / Math.PI, r.deflect, 1e-8)) fail('direction to the stake disagrees', v);
    if (!near(Math.hypot(x, y), r.chord, 1e-8)) fail('chord length disagrees', v);
  }
  // Hand-solved: 60/300 rad = 11.459 deg; half 5.730 deg.
  refCheck(deflectionAngle({ R: 300, s: 60 }), { central: 11.4592, deflect: 5.72958 }, failures);
  rejects(deflectionAngle, [{ R: 0, s: 60 }, { R: 300, s: NaN }], failures);
  return failures;
}
