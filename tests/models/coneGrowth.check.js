// Stage 3 checks for js/models/coneGrowth.js.
import { coneGrowth } from '../../js/models/coneGrowth.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { r: 1 + rng() * 9, h: 1 + rng() * 6, dr: 0.01 + rng() * 0.2, dh: 0.01 + rng() * 0.2 };
    const r = coneGrowth(v);
    const V = (t) => (Math.PI * (v.r + v.dr * t) ** 2 * (v.h + v.dh * t)) / 3; const s = 1e-3;
    if (!near((V(s) - V(-s)) / (2 * s), r.rate, 1e-6)) fail('rate disagrees with a central difference of the volume', v);
  }
  // Hand-solved: (pi/3)(2(4)(3)(0.1) + 16(0.06)) = (pi/3)(3.36) = 3.5186.
  refCheck(coneGrowth({ r: 4, h: 3, dr: 0.1, dh: 0.06 }), { rate: 3.51858 }, failures);
  rejects(coneGrowth, [{ r: 0, h: 3, dr: 0.1, dh: 0.06 }, { r: 4, h: NaN, dr: 0.1, dh: 0.06 }], failures);
  return failures;
}
