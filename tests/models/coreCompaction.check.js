// Stage 3 checks for js/models/coreCompaction.js.
import { coreCompaction } from '../../js/models/coreCompaction.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { Wa: 1100 + rng() * 200, Ww: 500 + rng() * 80, Gmm: 2.4 + rng() * 0.2 };
    const r = coreCompaction(v);
    // Volume of voidless mix plus air is the volume of the core.
    const vol = v.Wa - v.Ww;
    if (!near(v.Wa / v.Gmm + (r.air / 100) * vol, vol)) fail('volumes do not add up', v);
  }
  // Hand-solved: 1200/510 = 2.35294; 1 - 2.35294/2.48 = 5.123%.
  refCheck(coreCompaction({ Wa: 1200, Ww: 690, Gmm: 2.48 }), { Gmb: 2.352941, air: 5.12334 }, failures);
  rejects(coreCompaction, [{ Wa: 0, Ww: 690, Gmm: 2.48 }, { Wa: 1200, Ww: 1200, Gmm: 2.48 }], failures);
  return failures;
}
