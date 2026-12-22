// Stage 3 checks for js/models/seidelTwo.js.
import { seidelTwo } from '../../js/models/seidelTwo.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { p: 3 + rng() * 6, q: 3 + rng() * 6, b1: 10 + rng() * 50, b2: 10 + rng() * 50 };
    const r = seidelTwo(v);
    // The error in x shrinks by 2/(pq) each round.
    if (Math.abs((r.x2 - r.x) - (r.x1 - r.x) * (2 / (v.p * v.q))) > 1e-9 * (1 + Math.abs(r.x1))) fail('error does not shrink by the expected factor', v);
    if (Math.abs(v.p * r.x + 2 * (v.b2 - r.x) / v.q - v.b1) > 1e-8) fail('exact solution does not satisfy the equations', v);
  }
  // Hand-solved: x1 = 24/5 = 4.8; y1 = (18 - 4.8)/4 = 3.3; x2 = (24 - 6.6)/5 = 3.480.
  refCheck(seidelTwo({ p: 5, q: 4, b1: 24, b2: 18 }), { x1: 4.8, y1: 3.3, x2: 3.48, x: 3.33333 }, failures);
  rejects(seidelTwo, [{ p: 0, q: 4, b1: 24, b2: 18 }, { p: 1, q: 1, b1: 24, b2: 18 }], failures);
  return failures;
}
