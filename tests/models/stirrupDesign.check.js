// Stage 3 checks for js/models/stirrupDesign.js.
import { stirrupDesign } from '../../js/models/stirrupDesign.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { b: 200 + rng() * 300, d: 300 + rng() * 500, fc: 20 + rng() * 20, fyt: 230 + rng() * 190, ds: 10 + rng() * 3, Vu: 600 + rng() * 400 };
    const r = stirrupDesign(v);
    // Truss model: stirrups crossed by a 45-degree crack, plus the concrete, must carry Vu / phi.
    const crossed = v.d / r.s; const legs = 2 * Math.PI * (v.ds / 2) ** 2;
    const Vn = crossed * legs * v.fyt + 0.17 * Math.sqrt(v.fc) * v.b * v.d;
    if (!near(0.75 * Vn, v.Vu * 1000)) fail('design strength at this spacing is not Vu', v);
    if (!near(r.phiVc / 0.75 + r.Vs, v.Vu / 0.75)) fail('concrete and stirrups do not share the shear', v);
  }
  // Hand-solved: phi Vc 91.08 kN; Vs 118.56 kN; s 163.95 mm.
  refCheck(stirrupDesign({ b: 300, d: 450, fc: 28, fyt: 275, ds: 10, Vu: 180 }), { phiVc: 91.0798, Vs: 118.560, s: 163.96, smax: 225 }, failures);
  rejects(stirrupDesign, [{ b: 0, d: 450, fc: 28, fyt: 275, ds: 10, Vu: 180 }, { b: 300, d: 450, fc: 28, fyt: 275, ds: 10, Vu: 50 }], failures);
  return failures;
}
