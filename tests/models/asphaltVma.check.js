// Stage 3 checks for js/models/asphaltVma.js.
import { asphaltVma } from '../../js/models/asphaltVma.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { Gmb: 2.2 + rng() * 0.2, Gsb: 2.6 + rng() * 0.2, Pb: 4 + rng() * 3 };
    const r = asphaltVma(v);
    // Mass balance on one cubic metre.
    const mix = 1000 * v.Gmb; const agg = mix - (mix * v.Pb) / 100;
    if (!near(1 - agg / (1000 * v.Gsb), r.vma / 100)) fail('volume balance on one cubic metre', v);
  }
  // Hand-solved: 95(2.35)/2.65 = 84.245; 100 - 84.245 = 15.755.
  refCheck(asphaltVma({ Gmb: 2.35, Gsb: 2.65, Pb: 5 }), { Ps: 95, solid: 84.2453, vma: 15.7547 }, failures);
  rejects(asphaltVma, [{ Gmb: 0, Gsb: 2.65, Pb: 5 }, { Gmb: 2.9, Gsb: 2.65, Pb: 5 }], failures);
  return failures;
}
