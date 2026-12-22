// Stage 3 checks for js/models/laplaceSum.js.
import { laplaceSum } from '../../js/models/laplaceSum.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { A: 1 + rng() * 12, a: 0.5 + rng() * 5, B: 1 + rng() * 15, s: 1 + rng() * 4 };
    const r = laplaceSum(v);
    // Integrate e^(-st) f(t) directly.
    let sum = 0; const T = 40 / v.s; const n = 20000; const h = T / n; for (let j = 0; j < n; j++) { const t = (j + 0.5) * h; sum += Math.exp(-v.s * t) * (v.A * Math.exp(-v.a * t) + v.B * t) * h; }
    if (!near(sum, r.F, 1e-4)) fail('disagrees with the defining integral', v);
  }
  // Hand-solved: 8/(2 + 3) = 1.6; 5/4 = 1.25; sum 2.85.
  refCheck(laplaceSum({ A: 8, a: 3, B: 5, s: 2 }), { F1: 1.6, F2: 1.25, F: 2.85 }, failures);
  rejects(laplaceSum, [{ A: 8, a: 3, B: 5, s: 0 }, { A: NaN, a: 3, B: 5, s: 2 }], failures);
  return failures;
}
