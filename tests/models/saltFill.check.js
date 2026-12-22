// Stage 3 checks for js/models/saltFill.js.
import { saltFill } from '../../js/models/saltFill.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { V: 200 + rng() * 1500, r: 2 + rng() * 30, c: 5 + rng() * 100, t: 5 + rng() * 80 };
    const r = saltFill(v);
    let S = 0; const n = 2000; const h = v.t / n; const F = (s) => (v.r * v.c) / 1000 - (v.r / v.V) * s;
    for (let j = 0; j < n; j++) S += h * F(S + (h / 2) * F(S));
    if (!near(S, r.S, 1e-4)) fail('disagrees with the numerical solution', v);
  }
  // Hand-solved: x = 12(40)/600 = 0.8; 600(50)/1000 = 30; 30(1 - 0.449329) = 16.520.
  refCheck(saltFill({ V: 600, r: 12, c: 50, t: 40 }), { full: 30, S: 16.5201 }, failures);
  rejects(saltFill, [{ V: 0, r: 12, c: 50, t: 40 }, { V: 600, r: 12, c: NaN, t: 40 }], failures);
  return failures;
}
