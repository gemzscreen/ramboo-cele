// Stage 3 checks for js/models/pumpReliability.js.
import { pumpReliability } from '../../js/models/pumpReliability.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { g: 1 + rng() * 98, p: 1 + rng() * 98 };
    const r = pumpReliability(v);
    // Add up the outcomes in which the station works.
    const G = v.g / 100; const p = v.p / 100;
    if (!near(G * p * p + 2 * G * p * (1 - p), r.works)) fail('disagrees with the sum over outcomes', v);
  }
  // Hand-solved: 1 - 0.2^2 = 0.96; x 0.9 = 0.864.
  refCheck(pumpReliability({ g: 90, p: 80 }), { pumps: 0.96, works: 0.864 }, failures);
  rejects(pumpReliability, [{ g: 0, p: 80 }, { g: 90, p: 120 }], failures);
  return failures;
}
