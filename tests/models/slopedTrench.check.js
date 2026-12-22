// Stage 3 checks for js/models/slopedTrench.js.
import { slopedTrench } from '../../js/models/slopedTrench.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { b: 0.5 + rng() * 2, D: 1 + rng() * 5, k: 0.25 + rng() * 1.5, c: 0.3 + rng() };
    const r = slopedTrench(v);
    // Area of the cut from the two widths must equal the rectangle plus two triangles.
    const area = ((v.b + (r.total - 2 * v.c)) / 2) * v.D;
    if (!near(area, v.b * v.D + v.k * v.D * v.D)) fail('cross-section area does not match', v);
  }
  // Hand-solved: 0.75(3) = 2.25; 1.2 + 4.5 = 5.7; + 1.2 = 6.90.
  refCheck(slopedTrench({ b: 1.2, D: 3, k: 0.75, c: 0.6 }), { run: 2.25, top: 5.7, total: 6.9 }, failures);
  rejects(slopedTrench, [{ b: 0, D: 3, k: 0.75, c: 0.6 }, { b: 1.2, D: NaN, k: 0.75, c: 0.6 }], failures);
  return failures;
}
