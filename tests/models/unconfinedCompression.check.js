// Stage 3 checks for js/models/unconfinedCompression.js.
import { unconfinedCompression } from '../../js/models/unconfinedCompression.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { D: 30 + rng() * 60, H: 80 + rng() * 80, dH: 2 + rng() * 15, P: 50 + rng() * 900 };
    const r = unconfinedCompression(v);
    // Constant volume: corrected area times the shortened height equals the first volume.
    if (!near(r.A * (v.H - v.dH), ((Math.PI * v.D * v.D) / 4) * v.H)) fail('volume is not kept', v);
    if (!near((r.qu * r.A) / 1000, v.P) || !near(2 * r.cu, r.qu)) fail('strength', v);
  }
  // Hand-solved: A = 2181.7 mm2, qu = 110.01 kPa, cu = 55.00 kPa.
  refCheck(unconfinedCompression({ D: 50, H: 100, dH: 10, P: 240 }), { A: 2181.66, qu: 110.008, cu: 55.004 }, failures);
  rejects(unconfinedCompression, [{ D: 50, H: 100, dH: 100, P: 240 }, { D: 0, H: 100, dH: 10, P: 240 }], failures);
  return failures;
}
