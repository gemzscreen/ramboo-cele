// Stage 3 checks for js/models/freeVibration.js.
import { freeVibration } from '../../js/models/freeVibration.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { K: 1 + rng() * 200, y0: 1 + rng() * 40, v0: 1 + rng() * 400 };
    const r = freeVibration(v);
    // Energy: v^2 + K y^2 is constant, so at the far point K amp^2 equals its starting value.
    if (!near(v.K * r.amp ** 2, v.v0 ** 2 + v.K * v.y0 ** 2)) fail('energy is not conserved', v);
  }
  // Hand-solved: w = 6; C2 = 90/6 = 15; sqrt(400 + 225) = 25.0.
  refCheck(freeVibration({ K: 36, y0: 20, v0: 90 }), { w: 6, c2: 15, amp: 25 }, failures);
  rejects(freeVibration, [{ K: 0, y0: 20, v0: 90 }, { K: 36, y0: 20, v0: NaN }], failures);
  return failures;
}
