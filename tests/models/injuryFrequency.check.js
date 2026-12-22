// Stage 3 checks for js/models/injuryFrequency.js.
import { injuryFrequency } from '../../js/models/injuryFrequency.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { n: 1 + Math.floor(rng() * 9), W: 10 + rng() * 300, h: 6 + rng() * 6, D: 50 + rng() * 300 };
    const r = injuryFrequency(v);
    // The rate times the exposure in millions of hours gives back the injuries.
    if (!near((r.rate * v.W * v.h * v.D) / 1e6, v.n)) fail('rate x exposure should return the number of injuries', v);
    if (!near(injuryFrequency({ ...v, W: 2 * v.W }).rate, r.rate / 2)) fail('twice the workers should halve the rate', v);
  }
  // Hand-solved: 100 workers x 8 h x 250 days = 200000 h; 3 x 10^6 / 200000 = 15.
  refCheck(injuryFrequency({ n: 3, W: 100, h: 8, D: 250 }), { hours: 200000, rate: 15 }, failures);
  rejects(injuryFrequency, [{ n: 0, W: 100, h: 8, D: 250 }, { n: 3, W: NaN, h: 8, D: 250 }], failures);
  return failures;
}
