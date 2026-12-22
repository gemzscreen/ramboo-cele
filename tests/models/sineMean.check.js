// Stage 3 checks for js/models/sineMean.js.
import { sineMean } from '../../js/models/sineMean.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { A: 1 + rng() * 60, B: 1 + rng() * 60 };
    const r = sineMean(v);
    let sum = 0; for (let j = 0; j < 2400; j++) sum += v.A + v.B * Math.sin((Math.PI * (j + 0.5)) / 2400);
    if (!near(sum / 2400, r.mean, 1e-6)) fail('mean disagrees with a sum over short intervals', v);
  }
  // Hand-solved: 20 + 24/pi = 27.639.
  refCheck(sineMean({ A: 20, B: 12 }), { wave: 7.63944, mean: 27.63944 }, failures);
  rejects(sineMean, [{ A: 0, B: 12 }, { A: 20, B: NaN }], failures);
  return failures;
}
