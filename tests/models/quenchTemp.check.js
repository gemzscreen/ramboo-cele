// Stage 3 checks for js/models/quenchTemp.js.
import { quenchTemp } from '../../js/models/quenchTemp.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { m: 1 + rng() * 40, T1: 100 + rng() * 600, cs: 300 + rng() * 600, M: 10 + rng() * 100, T2: 5 + rng() * 40, cw: 4186 };
    const r = quenchTemp(v);
    if (!near(v.m * v.cs * (v.T1 - r.Tf), v.M * v.cw * (r.Tf - v.T2), 1e-8)) fail('heat lost != heat gained', v);
    if (!(r.Tf > v.T2 && r.Tf < v.T1)) fail('final temperature must lie between the two', v);
  }
  // Hand-solved: (9200 x 400 + 209300 x 25)/218500 = 40.789.
  refCheck(quenchTemp({ m: 20, T1: 400, cs: 460, M: 50, T2: 25, cw: 4186 }), { Cs: 9200, Cw: 209300, Tf: 40.7895 }, failures);
  rejects(quenchTemp, [{ m: 0, T1: 400, cs: 460, M: 50, T2: 25, cw: 4186 }, { m: 20, T1: NaN, cs: 460, M: 50, T2: 25, cw: 4186 }], failures);
  return failures;
}
