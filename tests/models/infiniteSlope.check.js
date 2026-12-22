// Stage 3 checks for js/models/infiniteSlope.js.
import { infiniteSlope } from '../../js/models/infiniteSlope.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { H: 1 + rng() * 6, beta: 22 + rng() * 25, c: 3 + rng() * 25, phi: 8 + rng() * 13, gamma: 15 + rng() * 4, gsat: 19 + rng() * 3 };
    const r = infiniteSlope(v);
    // Statics of a one-metre-wide vertical slice; the pore pressure pushes up on its sloping base.
    const b = (v.beta * Math.PI) / 180; const tp = Math.tan((v.phi * Math.PI) / 180); const base = 1 / Math.cos(b);
    const fs = (gam, u) => { const W = gam * v.H; const N = W * Math.cos(b) - u * base; return (v.c * base + N * tp) / (W * Math.sin(b)); };
    if (!near(fs(v.gamma, 0), r.FS)) fail('dry slope: slice statics disagree', v);
    if (!near(fs(v.gsat, 9.81 * v.H * Math.cos(b) ** 2), r.FSw)) fail('seepage: slice statics disagree', v);
    if (!near(infiniteSlope({ ...v, H: r.Hcr }).FS, 1)) fail('factor of safety at the critical thickness is not 1', v);
  }
  // Hand-solved: FS 1.3607; Hcr 7.931 m; FS with seepage 0.9198.
  refCheck(infiniteSlope({ H: 3, beta: 25, c: 12, phi: 20, gamma: 18, gsat: 20 }), { FS: 1.36072, Hcr: 7.93085, FSw: 0.919846 }, failures);
  rejects(infiniteSlope, [{ H: 0, beta: 25, c: 12, phi: 20, gamma: 18, gsat: 20 }, { H: 3, beta: 15, c: 12, phi: 20, gamma: 18, gsat: 20 }], failures);
  return failures;
}
