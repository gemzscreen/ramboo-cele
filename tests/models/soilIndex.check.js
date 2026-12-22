// Stage 3 checks for js/models/soilIndex.js.
import { soilIndex } from '../../js/models/soilIndex.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { LL: 41 + rng() * 40, PL: 10 + rng() * 25, w: 10 + rng() * 60, F: 40 + rng() * 60 };
    const r = soilIndex(v);
    if (!near(v.PL + r.LI * (v.LL - v.PL), v.w)) fail('the water content is not recovered from the liquidity index', v);
    // The point (LL, PI - above) must lie on the line through (20, 0) and (120, 73).
    const onLine = (73 * (v.LL - 20)) / 100;
    if (!near(r.PI - r.above, onLine)) fail('distance to the A-line', v);
    // Group index expanded term by term.
    const gi = 0.2 * v.F - 7 + 0.005 * (v.F * v.LL - 40 * v.F - 35 * v.LL + 1400) + 0.01 * (v.F * (v.LL - v.PL) - 10 * v.F - 15 * (v.LL - v.PL) + 150);
    if (!near(gi, r.GI, 1e-8)) fail('expanded group index differs', v);
  }
  // Hand-solved: PI 28; LI 0.5; 28 - 21.9 = 6.1; GI = 47(0.25) + 0.67(18) = 23.81.
  refCheck(soilIndex({ LL: 50, PL: 22, w: 36, F: 82 }), { PI: 28, LI: 0.5, above: 6.1, GI: 23.81 }, failures);
  rejects(soilIndex, [{ LL: 20, PL: 22, w: 36, F: 80 }, { LL: 50, PL: 22, w: 36, F: 120 }], failures);
  return failures;
}
