// Stage 3 checks for js/models/timberJoist.js.
import { timberJoist } from '../../js/models/timberJoist.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { b: 50 + rng() * 200, h: 150 + rng() * 350, L: 2 + rng() * 6, w: 1 + rng() * 15, E: 7 + rng() * 8 };
    const r = timberJoist(v);
    // Stress block at midspan must resist M; parabolic shear stress must add up to V.
    if (!near((2 * ((r.fb / 2) * (v.h / 2) * v.b) * (v.h / 3)) / 1e6, (v.w * v.L * v.L) / 8)) fail('stress block does not resist the moment', v);
    if (!near(((2 / 3) * r.fv * v.b * v.h) / 1000, (v.w * v.L) / 2)) fail('shear stresses do not add up to the reaction', v);
    // Deflection from bending strain: midspan curvature k gives 5 k L^2 / 48.
    const k = (2 * r.fb) / (v.E * 1000 * v.h);
    if (!near((5 * k * (v.L * 1000) ** 2) / 48, r.defl)) fail('deflection disagrees with the curvature', v);
  }
  // Hand-solved: 12.5 MPa; 0.75 MPa; 21.701 mm.
  refCheck(timberJoist({ b: 100, h: 300, L: 5, w: 6, E: 10 }), { fb: 12.5, fv: 0.75, defl: 21.7014 }, failures);
  rejects(timberJoist, [{ b: 0, h: 300, L: 5, w: 6, E: 10 }, { b: 100, h: 300, L: NaN, w: 6, E: 10 }], failures);
  return failures;
}
