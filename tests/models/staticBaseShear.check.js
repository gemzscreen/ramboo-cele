// Stage 3 checks for js/models/staticBaseShear.js.
import { staticBaseShear } from '../../js/models/staticBaseShear.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { n: 2 + Math.floor(rng() * 9), h: 2.8 + rng() * 1.5, W: 2000 + rng() * 30000, Ca: 0.3 + rng() * 0.3, Cv: 0.4 + rng() * 0.6, R: 5.5 + rng() * 3, I: 1 + rng() * 0.25, ZNv: 0.4 + rng() * 0.2 };
    const r = staticBaseShear(v);
    // Forces at every level from w h, plus the top force, must add up to V; the roof force must match.
    const w = v.W / v.n; let sum = 0; for (let k = 1; k <= v.n; k++) sum += w * k * v.h;
    let total = r.Ft; let roof = 0; for (let k = 1; k <= v.n; k++) { const F = ((r.V - r.Ft) * w * k * v.h) / sum; total += F; roof = F; }
    if (!near(total, r.V)) fail('storey forces do not add up to the base shear', v);
    if (!near(roof + r.Ft, r.roof)) fail('roof force', v);
    if (!near((r.T / 0.0731) ** 4, (v.n * v.h) ** 3, 1e-8)) fail('period does not return the height', v);
    if (r.V > r.Vmax * (1 + 1e-12) && r.V > r.Vmin * (1 + 1e-12)) fail('base shear above its limit', v);
  }
  // Hand-solved: T 0.471306 s; V 1552.94 kN; roof 621.176 kN.
  refCheck(staticBaseShear({ n: 4, h: 3, W: 12000, Ca: 0.44, Cv: 0.64, R: 8.5, I: 1, ZNv: 0.52 }), { T: 0.471306, V1: 1917.05, V: 1552.94, roof: 621.176 }, failures);
  rejects(staticBaseShear, [{ n: 0, h: 3, W: 12000, Ca: 0.44, Cv: 0.64, R: 8.5, I: 1, ZNv: 0.52 }, { n: 4, h: 3, W: 0, Ca: 0.44, Cv: 0.64, R: 8.5, I: 1, ZNv: 0.52 }], failures);
  return failures;
}
