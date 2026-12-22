// Stage 3 checks for js/models/cylinderTests.js.
import { cylinderTests } from '../../js/models/cylinderTests.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { d: 75 + rng() * 150, Pc: 100 + rng() * 1000, Ps: 30 + rng() * 300 };
    const r = cylinderTests(v);
    if (!near((r.fc * Math.PI * v.d ** 2) / 4000, v.Pc)) fail('stress times area should return the load', v);
    // fct x (pi/2) is the load over the diametral plane L x d.
    if (!near((r.fct * Math.PI) / 2, (v.Ps * 1000) / (2 * v.d * v.d))) fail('splitting strength', v);
    if (!near((r.Ec / 4700) ** 2, r.fc)) fail('modulus does not return the strength', v);
  }
  // Hand-solved: 28.2942 MPa; 2.54648 MPa; 25000.3 MPa.
  refCheck(cylinderTests({ d: 150, Pc: 500, Ps: 180 }), { fc: 28.2942, fct: 2.54648, Ec: 25000.3 }, failures);
  rejects(cylinderTests, [{ d: 0, Pc: 500, Ps: 180 }, { d: 150, Pc: NaN, Ps: 180 }], failures);
  return failures;
}
