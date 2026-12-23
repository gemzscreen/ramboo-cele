// Stage 3 checks for js/models/gravelGravity.js.
import { gravelGravity } from '../../js/models/gravelGravity.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { A: 1950 + rng() * 100, B: 2060 + rng() * 40, C: 1200 + rng() * 100 };
    const r = gravelGravity(v);
    // Volumes in cm3: buoyancy gives the bulk volume, absorbed water the pores.
    const bulk = v.B - v.C; const pores = v.B - v.A;
    if (!near(r.Gd * bulk, v.A) || !near(r.Ga * (bulk - pores), v.A) || !near(r.Gs, r.Gd * (1 + pores / v.A))) fail('volumes disagree', v);
  }
  // Hand-solved: 2000/800 = 2.5; 2.575; 2000/740 = 2.7027.
  refCheck(gravelGravity({ A: 2000, B: 2060, C: 1260 }), { Gd: 2.5, Gs: 2.575, Ga: 2.7027 }, failures);
  rejects(gravelGravity, [{ A: 2000, B: 1900, C: 1260 }, { A: 2000, B: 2060, C: 2010 }], failures);
  return failures;
}
