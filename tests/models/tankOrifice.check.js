// Stage 3 checks for js/models/tankOrifice.js.
import { tankOrifice } from '../../js/models/tankOrifice.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 200); i++) {
    const v = { D: 1 + rng() * 3, d: 30 + rng() * 60, h: 2 + rng() * 4, y: 0.4 + rng() * 3, C: 0.58 + rng() * 0.08, Cv: 0.94 + rng() * 0.05, h2: 0.3 + rng() * 1.5 };
    const r = tankOrifice(v);
    // Reach from the jet equation x = 2 Cv sqrt(h y).
    if (!near(r.x, 2 * v.Cv * Math.sqrt(v.h * v.y))) fail('reach of the jet', v);
    // Drain the tank in small steps of head, each at its own flow.
    const n = 3000; const dh = (v.h - v.h2) / n; let t = 0;
    for (let j = 0; j < n; j++) { const h = v.h2 + (j + 0.5) * dh; t += (((Math.PI / 4) * v.D ** 2) * dh) / (v.C * (Math.PI / 4) * (v.d / 1000) ** 2 * Math.sqrt(2 * 9.81 * h)); }
    if (!near(t / 60, r.T, 1e-5)) fail('time to drain disagrees with the steps', v);
    if (!near(r.Q / 1000, (v.C * (Math.PI / 4) * v.d ** 2 * 1e-6) * Math.sqrt(19.62 * v.h))) fail('discharge', v);
  }
  // Hand-solved: 10.437 L/s, 5.82 m, 1204 s = 20.07 min.
  refCheck(tankOrifice({ D: 2, d: 50, h: 4, y: 2.25, C: 0.6, Cv: 0.97, h2: 1 }), { Q: 10.437, x: 5.82, T: 20.067 }, failures);
  rejects(tankOrifice, [{ D: 2, d: 50, h: 4, y: 2.25, C: 0.6, Cv: 0.97, h2: 4 }, { D: 0, d: 50, h: 4, y: 2.25, C: 0.6, Cv: 0.97, h2: 1 }], failures);
  return failures;
}
