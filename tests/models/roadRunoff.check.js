// Stage 3 checks for js/models/roadRunoff.js.
import { roadRunoff } from '../../js/models/roadRunoff.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { A1: 0.1 + rng() * 10, c1: 0.5 + rng() * 0.5, A2: 0.1 + rng() * 20, c2: 0.1 + rng() * 0.4, i: 20 + rng() * 200 };
    const r = roadRunoff(v);
    // Volume of runoff in one hour, surface by surface, in cubic metres.
    const hour = (v.i / 1000) * (v.A1 * 10000 * v.c1 + v.A2 * 10000 * v.c2);
    if (!near(r.Q * 3600, hour)) fail('hourly volume disagrees', v);
  }
  // Hand-solved: 0.9(2) + 0.3(6) = 3.6 ha; 3.6(80)/360 = 0.800.
  refCheck(roadRunoff({ A1: 2, c1: 0.9, A2: 6, c2: 0.3, i: 80 }), { ca: 3.6, Q: 0.8 }, failures);
  rejects(roadRunoff, [{ A1: 0, c1: 0.9, A2: 6, c2: 0.3, i: 80 }, { A1: 2, c1: 0.9, A2: 6, c2: 0.3, i: NaN }], failures);
  return failures;
}
