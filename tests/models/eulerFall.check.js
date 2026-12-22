// Stage 3 checks for js/models/eulerFall.js.
import { eulerFall } from '../../js/models/eulerFall.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { c: 0.05 + rng(), h: 0.05 + rng() };
    const r = eulerFall(v);
    // Closed form of the Euler sequence: v_n = (g/c)[1 - (1 - ch)^n].
    if (!near((9.81 / v.c) * (1 - (1 - v.c * v.h) ** 2), r.v2, 1e-8)) fail('disagrees with the closed form of the sequence', v);
  }
  // Hand-solved: v1 = 4.905; slope 9.81 - 0.981 = 8.829; v2 = 4.905 + 4.4145 = 9.3195.
  refCheck(eulerFall({ c: 0.2, h: 0.5 }), { v1: 4.905, v2: 9.3195 }, failures);
  rejects(eulerFall, [{ c: 0, h: 0.5 }, { c: 0.2, h: -1 }], failures);
  return failures;
}
