// Stage 3 checks for js/models/injurySeverity.js.
import { injurySeverity } from '../../js/models/injurySeverity.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { d: 1 + rng() * 500, W: 10 + rng() * 300, D: 50 + rng() * 300, h: 6 + rng() * 6 };
    const r = injurySeverity(v);
    if (!near(((r.rate / 1e6) * v.W * v.h) * v.D, v.d)) fail('rate times exposure is not the days lost', v);
    if (!near(injurySeverity({ ...v, d: 2 * v.d }).rate, 2 * r.rate)) fail('twice the days should double the rate', v);
  }
  // Hand-solved: 120(200)(8) = 192000 h; 170 x 10^6/192000 = 885.42.
  refCheck(injurySeverity({ d: 170, W: 120, D: 200, h: 8 }), { hours: 192000, rate: 885.417 }, failures);
  rejects(injurySeverity, [{ d: 0, W: 120, D: 200, h: 8 }, { d: 170, W: NaN, D: 200, h: 8 }], failures);
  return failures;
}
