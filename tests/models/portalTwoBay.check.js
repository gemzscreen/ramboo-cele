// Stage 3 checks for js/models/portalTwoBay.js.
import { portalTwoBay } from '../../js/models/portalTwoBay.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { F: 30 + rng() * 90, h: 3 + rng() * 2, b: 4 + rng() * 4 };
    const r = portalTwoBay(v);
    // Overturning about the base: axial couple of the outer columns plus the three base moments.
    if (!near(r.N * 2 * v.b + 2 * r.Mo + r.Mi, v.F * v.h)) fail('frame is not in equilibrium', v);
    if (!near(2 * r.Vo + r.Vi, v.F) || !near(r.Vi, 2 * r.Vo)) fail('storey shear', v);
    if (!near(r.Mo, (r.Vo * v.h) / 2) || !near(r.Mi, 2 * r.Mo)) fail('column moments', v);
  }
  // Hand-solved: V = 20 and 40; M = 36; N = 12.
  refCheck(portalTwoBay({ F: 80, h: 3.6, b: 6 }), { Vo: 20, Vi: 40, Mo: 36, N: 12 }, failures);
  rejects(portalTwoBay, [{ F: 80, h: 0, b: 6 }, { F: -80, h: 3.6, b: 6 }], failures);
  return failures;
}
