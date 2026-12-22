// Stage 3 checks for js/models/gradientPresent.js.
import { gradientPresent } from '../../js/models/gradientPresent.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { A: 10 + rng() * 300, G: 1 + rng() * 60, n: 2 + Math.floor(rng() * 20), i: 3 + rng() * 15 };
    const r = gradientPresent(v);
    let P = 0; for (let y = 1; y <= v.n; y++) P += (v.A + v.G * (y - 1)) / (1 + v.i / 100) ** y;
    if (!near(P, r.P, 1e-8)) fail('disagrees with discounting each payment', v);
  }
  // Hand-solved: P/A = 3.79079, 100 x = 379.08; P/G = 6.86180, 20 x = 137.24; total 516.31.
  refCheck(gradientPresent({ A: 100, G: 20, n: 5, i: 10 }), { pa: 3.79079, pg: 6.8618, P: 516.315 }, failures);
  rejects(gradientPresent, [{ A: 0, G: 20, n: 5, i: 10 }, { A: 100, G: 20, n: 5, i: 0 }], failures);
  return failures;
}
