// Stage 3 checks for js/models/beamColumn.js.
import { beamColumn } from '../../js/models/beamColumn.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { Pu: 500 + rng() * 400, Pc: 1500 + rng() * 500, Mu: 60 + rng() * 60, Mc: 250 + rng() * 200 };
    const r = beamColumn(v);
    // The interaction line runs from (0.2, 0.9) to (1, 0); find both limits by bisection on that line.
    const use = (P, M) => { const m = 0.9 * (1 - (P / v.Pc - 0.2) / 0.8); return M / v.Mc <= m; };
    const top = (ok) => { let a = 0; let b = 1e4; for (let j = 0; j < 80; j++) { const c = (a + b) / 2; if (ok(c)) a = c; else b = c; } return a; };
    if (!near(top((M) => use(v.Pu, M)), r.Mmax, 1e-8)) fail('largest moment', v);
    if (!near(top((P) => use(P, v.Mu)), r.Pmax, 1e-8)) fail('largest axial load', v);
    if ((r.ratio <= 1) !== use(v.Pu, v.Mu)) fail('interaction value on the wrong side of 1', v);
  }
  // Hand-solved: 0.71111; 270; 1033.3.
  refCheck(beamColumn({ Pu: 600, Pc: 1500, Mu: 140, Mc: 400 }), { ratio: 0.71111, Mmax: 270, Pmax: 1033.3 }, failures);
  rejects(beamColumn, [{ Pu: 100, Pc: 1500, Mu: 140, Mc: 400 }, { Pu: 600, Pc: 0, Mu: 140, Mc: 400 }], failures);
  return failures;
}
