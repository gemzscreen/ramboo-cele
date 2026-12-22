// Stage 3 checks for js/models/filletLap.js.
import { filletLap } from '../../js/models/filletLap.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { b: 50 + rng() * 150, t: 8 + rng() * 20, w: 4 + rng() * 10, Pu: 100 + rng() * 600, Fexx: 400 + rng() * 200, Fy: 230 + rng() * 120 };
    const r = filletLap(v);
    // Average stress on both throats at this length must equal the design stress.
    const stress = (v.Pu * 1000) / (2 * r.each * 0.707 * v.w);
    if (!near(stress, 0.45 * v.Fexx)) fail('throat stress is not the design stress', v);
    if (!near((r.bar * 1000) / (v.b * v.t), 0.9 * v.Fy)) fail('bar yielding', v);
  }
  // Hand-solved: 1.22679 kN/mm; 122.27 mm; 321.41 kN.
  refCheck(filletLap({ b: 120, t: 12, w: 8, Pu: 300, Fexx: 482, Fy: 248 }), { perMm: 1.22679, each: 122.27, bar: 321.408 }, failures);
  rejects(filletLap, [{ b: 0, t: 12, w: 8, Pu: 300, Fexx: 482, Fy: 248 }, { b: 120, t: 12, w: NaN, Pu: 300, Fexx: 482, Fy: 248 }], failures);
  return failures;
}
