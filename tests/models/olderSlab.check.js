// Stage 3 checks for js/models/olderSlab.js.
import { olderSlab } from '../../js/models/olderSlab.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { W: 10 + rng() * 80, f: 1 + rng() * 3 };
    const r = olderSlab(v);
    // Bending stress worked out on an arbitrary 45-degree section must equal the allowable stress.
    const x = 50 + rng() * 500;
    const stress = (6 * v.W * 1000 * x) / (2 * x * r.t ** 2);
    if (!near(stress, v.f)) fail('corner stress is not the allowable stress', v);
    if (!near(r.tDowel, r.t / Math.SQRT2) || !near(r.tInterior, r.t / 2)) fail('dowelled and interior thicknesses', v);
  }
  // Hand-solved: sqrt(3 x 40000 / 1.6) = sqrt(75000) = 273.86 mm.
  refCheck(olderSlab({ W: 40, f: 1.6 }), { t: 273.861, tDowel: 193.649 }, failures);
  rejects(olderSlab, [{ W: 0, f: 1.6 }, { W: 40, f: -1 }], failures);
  return failures;
}
