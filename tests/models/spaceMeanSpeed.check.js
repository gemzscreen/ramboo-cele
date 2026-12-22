// Stage 3 checks for js/models/spaceMeanSpeed.js.
import { spaceMeanSpeed } from '../../js/models/spaceMeanSpeed.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { v1: 20 + rng() * 100, v2: 20 + rng() * 100, v3: 20 + rng() * 100, v4: 20 + rng() * 100 };
    const r = spaceMeanSpeed(v);
    // Total distance over total time on a 2.5 km stretch.
    const s = [v.v1, v.v2, v.v3, v.v4];
    if (!near(r.sms, (4 * 2.5) / s.map((u) => 2.5 / u).reduce((a, b) => a + b, 0))) fail('not total distance over total time', v);
    // Wardrop: weighting by density, TMS = SMS + variance/SMS.
    const w = s.map((u) => 1 / u); const W = w.reduce((a, b) => a + b, 0);
    const varS = w.reduce((a, x, k) => a + x * (s[k] - r.sms) ** 2, 0) / W;
    if (!near(r.tms, r.sms + varS / r.sms, 1e-8)) fail('Wardrop relation between the two means', v);
  }
  // Hand-solved: sum of 1/u = 0.0652778; 4/0.0652778 = 61.277; plain mean 67.5.
  refCheck(spaceMeanSpeed({ v1: 40, v2: 60, v3: 80, v4: 90 }), { sms: 61.2766, tms: 67.5 }, failures);
  rejects(spaceMeanSpeed, [{ v1: 0, v2: 60, v3: 80, v4: 90 }, { v1: 40, v2: NaN, v3: 80, v4: 90 }], failures);
  return failures;
}
