// Stage 3 checks for js/models/jetOnPlate.js.
import { jetOnPlate } from '../../js/models/jetOnPlate.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { d: 20 + rng() * 120, V: 10 + rng() * 40, u: rng() * 9 };
    const r = jetOnPlate(v);
    // Energy per second in the plate's path: power given = kinetic energy arriving minus kinetic energy leaving,
    // for the water that actually reaches the plate. It leaves with the plate's u forward and V - u sideways.
    const m = 1000 * r.area * (v.V - v.u);
    const ke = 0.5 * m * (v.V ** 2 - (v.u ** 2 + (v.V - v.u) ** 2));
    if (!near(r.power * 1000, ke, 1e-8)) fail('power disagrees with the energy balance', v);
    if (!near(jetOnPlate({ ...v, u: 0 }).moving, r.fixed)) fail('a plate at rest should feel the fixed-plate force', v);
  }
  // Hand-solved: A = 0.001963495 m2; 1767.146 N; 785.398 N; 7.85398 kW.
  refCheck(jetOnPlate({ d: 50, V: 30, u: 10 }), { fixed: 1767.146, moving: 785.398, power: 7.85398 }, failures);
  rejects(jetOnPlate, [{ d: 0, V: 30, u: 10 }, { d: 50, V: 30, u: 30 }], failures);
  return failures;
}
