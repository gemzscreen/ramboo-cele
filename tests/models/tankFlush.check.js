// Stage 3 checks for js/models/tankFlush.js.
import { tankFlush } from '../../js/models/tankFlush.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { V: 200 + rng() * 1000, r: 5 + rng() * 30, S0: 5 + rng() * 80, t: 5 + rng() * 60 };
    const r = tankFlush(v);
    // March the differential equation with the midpoint rule.
    let S = v.S0; const n = 2000; const h = v.t / n; const k = v.r / v.V;
    for (let j = 0; j < n; j++) S -= h * k * (S - (h / 2) * k * S);
    if (!near(S, r.S, 1e-4)) fail(`numerical solution gives ${S}`, v);
  }
  // Hand-solved: 40 e^(-0.6) = 21.9525.
  refCheck(tankFlush({ V: 500, r: 10, S0: 40, t: 30 }), { x: 0.6, S: 21.9525 }, failures);
  rejects(tankFlush, [{ V: 0, r: 10, S0: 40, t: 30 }, { V: 500, r: 10, S0: 40, t: -1 }], failures);
  return failures;
}
