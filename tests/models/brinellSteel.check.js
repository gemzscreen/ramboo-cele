// Stage 3 checks for js/models/brinellSteel.js.
import { brinellSteel } from '../../js/models/brinellSteel.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { P: 1500 + rng() * 1500, d: 3 + rng() * 3 };
    const r = brinellSteel(v);
    // Integrate the area of the cap in rings.
    const n = 4000; const top = Math.asin(v.d / 10); let A = 0; for (let j = 0; j < n; j++) A += 2 * Math.PI * 25 * Math.sin(((j + 0.5) * top) / n) * (top / n);
    if (!near(A, r.area, 1e-6) || !near((3.45 * v.P) / A, r.Fu, 1e-6)) fail('rings disagree', v);
  }
  // Hand-solved: h = 0.66987, area 21.045, HB 142.55, 491.8 MPa.
  refCheck(brinellSteel({ P: 3000, d: 5 }), { h: 0.66987, area: 21.045, HB: 142.55, Fu: 491.8 }, failures);
  rejects(brinellSteel, [{ P: 3000, d: 10 }, { P: 0, d: 5 }], failures);
  return failures;
}
