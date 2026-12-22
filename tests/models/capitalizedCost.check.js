// Stage 3 checks for js/models/capitalizedCost.js.
import { capitalizedCost } from '../../js/models/capitalizedCost.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { C: 500 + rng() * 5000, A: 10 + rng() * 300, Rn: 100 + rng() * 3000, n: 2 + Math.floor(rng() * 20), i: 5 + rng() * 15 };
    const r = capitalizedCost(v);
    // Discount every payment for a very long time.
    const q = 1 / (1 + v.i / 100); let P = v.C; let d = 1; for (let y = 1; y <= 800; y++) { d *= q; P += v.A * d; if (y % v.n === 0) P += v.Rn * d; }
    if (!near(P, r.total, 1e-6)) fail('disagrees with the sum of discounted payments', v);
  }
  // Hand-solved: 2000 + 80/0.1 = 800; 1.1^5 - 1 = 0.61051, 600/0.61051 = 982.785; total 3782.8.
  refCheck(capitalizedCost({ C: 2000, A: 80, Rn: 600, n: 5, i: 10 }), { upkeep: 800, renew: 982.785, total: 3782.785 }, failures);
  rejects(capitalizedCost, [{ C: 2000, A: 80, Rn: 600, n: 5, i: 0 }, { C: NaN, A: 80, Rn: 600, n: 5, i: 10 }], failures);
  return failures;
}
