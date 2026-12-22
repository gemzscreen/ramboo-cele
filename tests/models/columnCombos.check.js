// Stage 3 checks for js/models/columnCombos.js.
import { columnCombos } from '../../js/models/columnCombos.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { D: 100 + rng() * 900, L: 50 + rng() * 600, Lr: 10 + rng() * 300, E: 50 + rng() * 1200 };
    const r = columnCombos(v);
    // Every combination as a row of factors on D, L, Lr, E.
    const rows = [[1.4, 0, 0, 0], [1.2, 1.6, 0.5, 0], [1.2, 0.5, 1.6, 0], [1.2, 0.5, 0, 1], [1.2, 0.5, 0, -1], [0.9, 0, 0, 1], [0.9, 0, 0, -1]];
    const U = rows.map((k) => k[0] * v.D + k[1] * v.L + k[2] * v.Lr + k[3] * v.E);
    if (!near(Math.max(U[0], U[1], U[2]), r.gravity)) fail('gravity combinations', v);
    if (!near(Math.max(U[3], U[4], U[5], U[6]), r.quake)) fail('largest compression with earthquake', v);
    if (!near(-Math.min(...U), r.uplift)) fail('least axial load over all combinations', v);
  }
  // Hand-solved: 926 kN; 1060 kN; 0.9(400) - 450 = -90 kN.
  refCheck(columnCombos({ D: 400, L: 260, Lr: 60, E: 450 }), { gravity: 926, quake: 1060, uplift: 90 }, failures);
  rejects(columnCombos, [{ D: 0, L: 250, Lr: 60, E: 450 }, { D: 400, L: 250, Lr: 60, E: NaN }], failures);
  return failures;
}
