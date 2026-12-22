// Stage 3 checks for js/models/sampleStdev5.js.
import { sampleStdev5 } from '../../js/models/sampleStdev5.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { x1: rng() * 50, x2: rng() * 50, x3: rng() * 50, x4: rng() * 50, x5: rng() * 50 };
    const r = sampleStdev5(v);
    // Pairwise form: s^2 = sum over pairs of (xi - xj)^2 / [n(n - 1)].
    const x = Object.values(v); let pairs = 0; for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) pairs += (x[a] - x[b]) ** 2;
    if (!near(pairs / 20, r.s ** 2, 1e-8)) fail('disagrees with the pairwise form', v);
  }
  // Hand-solved: mean 29.6; squares 6.76 + 0.36 + 1.96 + 2.56 + 11.56 = 23.2; sqrt(5.8) = 2.408.
  refCheck(sampleStdev5({ x1: 27, x2: 29, x3: 31, x4: 28, x5: 33 }), { mean: 29.6, ss: 23.2, s: 2.40832 }, failures);
  rejects(sampleStdev5, [{ x1: NaN, x2: 29, x3: 31, x4: 28, x5: 33 }], failures);
  return failures;
}
