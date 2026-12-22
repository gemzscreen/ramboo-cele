// Stage 3 checks for js/models/couponModulus.js.
import { couponModulus } from '../../js/models/couponModulus.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { d: 5 + rng() * 30, P: 1 + rng() * 100, G: 25 + rng() * 200, u: 5 + rng() * 300 };
    const r = couponModulus(v);
    // Put E back into the extension formula PL/(AE).
    const ext = (v.P * 1000 * v.G) / (Math.PI * (v.d / 2) ** 2 * r.E * 1000);
    if (!near(ext * 1000, v.u)) fail('extension is not recovered', v);
  }
  // Hand-solved: area 113.097; stress 176.84; strain 0.00088; E = 200.95 GPa.
  refCheck(couponModulus({ d: 12, P: 20, G: 50, u: 44 }), { stress: 176.839, strain: 0.00088, E: 200.953 }, failures);
  rejects(couponModulus, [{ d: 0, P: 20, G: 50, u: 44 }, { d: 12, P: 20, G: 50, u: NaN }], failures);
  return failures;
}
