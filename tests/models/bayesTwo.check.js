// Stage 3 checks for js/models/bayesTwo.js.
import { bayesTwo } from '../../js/models/bayesTwo.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { pA: 5 + rng() * 90, a: 0.5 + rng() * 20, b: 0.5 + rng() * 20 };
    const r = bayesTwo(v);
    // Count cracked blocks in a stockpile of one million.
    const N = 1e6; const crackedA = N * (v.pA / 100) * (v.a / 100); const crackedB = N * (1 - v.pA / 100) * (v.b / 100);
    if (!near(r.pB, crackedB / (crackedA + crackedB))) fail('disagrees with the count of blocks', v);
    if (!near(r.pB + r.pAgiven, 1)) fail('the two probabilities must add to 1', v);
    if (!near(bayesTwo({ pA: v.pA, a: v.a, b: v.a }).pB, 1 - v.pA / 100)) fail('equal defect rates should give back the supply share', v);
  }
  // Hand-solved: 0.012 and 0.020; 0.020/0.032 = 0.625.
  refCheck(bayesTwo({ pA: 60, a: 2, b: 5 }), { defective: 0.032, pB: 0.625 }, failures);
  rejects(bayesTwo, [{ pA: 0, a: 2, b: 5 }, { pA: 60, a: 2, b: 120 }], failures);
  return failures;
}
