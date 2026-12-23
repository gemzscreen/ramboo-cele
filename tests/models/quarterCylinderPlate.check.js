// Stage 3 checks for js/models/quarterCylinderPlate.js.
import { quarterCylinderPlate } from '../../js/models/quarterCylinderPlate.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { r: 0.5 + rng() * 3, b: 1 + rng() * 5, d: 0.2 + rng() * 5 };
    const r = quarterCylinderPlate(v);
    // Integrate the pressure along the arc, from the top edge to the floor.
    const n = 2000; let H = 0; let V = 0;
    for (let j = 0; j < n; j++) { const t = ((j + 0.5) / n) * (Math.PI / 2); const dF = 9.81 * (v.d + v.r * Math.sin(t)) * v.r * (Math.PI / 2 / n) * v.b; H += dF * Math.cos(t); V += dF * Math.sin(t); }
    if (!near(H, r.FH, 1e-6)) fail('horizontal component disagrees with the integral', v);
    if (!near(V, r.FV, 1e-6)) fail('vertical component disagrees with the integral', v);
    if (!near(r.F * r.F, H * H + V * V, 1e-6)) fail('resultant', v);
  }
  // Hand-solved: 117.72, 151.32 and 191.72 kN.
  refCheck(quarterCylinderPlate({ r: 2, b: 3, d: 1 }), { FH: 117.72, FV: 151.32, F: 191.72 }, failures);
  rejects(quarterCylinderPlate, [{ r: 0, b: 3, d: 1 }, { r: 2, b: 3, d: -1 }], failures);
  return failures;
}
