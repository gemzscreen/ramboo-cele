// Stage 3 checks for js/models/tapeCorrections.js.
import { tapeCorrections } from '../../js/models/tapeCorrections.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { D: 50 + rng() * 800, T: rng() * 45, Ts: 20, P: 40 + rng() * 150, Ps: 50, A: 3 + rng() * 5, E: 200000, alpha: 1.16e-5 };
    const r = tapeCorrections(v);
    // Same total from the strain of the tape: thermal strain plus stress over modulus, times the length.
    const strain = v.alpha * (v.T - v.Ts) + (v.P / v.A - v.Ps / v.A) / v.E;
    if (!near(r.total, strain * v.D * 1000)) fail('corrections disagree with the total strain', v);
    if (!near(tapeCorrections({ ...v, T: v.Ts, P: v.Ps }).total, 0)) fail('no correction is due at standard conditions', v);
  }
  // Hand-solved: Ct = 41.76 mm; Cp = 15 mm; total 56.76 mm.
  refCheck(tapeCorrections({ D: 300, T: 32, Ts: 20, P: 100, Ps: 50, A: 5, E: 200000, alpha: 0.0000116 }), { ct: 41.76, cp: 15, total: 56.76 }, failures);
  rejects(tapeCorrections, [{ D: 0, T: 32, Ts: 20, P: 100, Ps: 50, A: 5, E: 200000, alpha: 1.16e-5 }, { D: 300, T: NaN, Ts: 20, P: 100, Ps: 50, A: 5, E: 200000, alpha: 1.16e-5 }], failures);
  return failures;
}
