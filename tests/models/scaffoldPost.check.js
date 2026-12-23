// Stage 3 checks for js/models/scaffoldPost.js.
import { scaffoldPost } from '../../js/models/scaffoldPost.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { b: 1.2 + rng(), l: 1.8 + rng(), q: 1 + rng() * 3, G: 1.5 + rng() * 3 };
    const r = scaffoldPost(v);
    // Add up the floor loads of small strips and take moments about one long side.
    const n = 200; let P = 0; let M = 0; for (let j = 0; j < n; j++) { const x = ((j + 0.5) * v.b) / n; const dP = (4 * v.q * v.l * v.b) / n; P += dP; M += dP * x; }
    const far = (M + (v.G * v.b) / 2) / v.b; if (!near(far / 2, r.N, 1e-8) || !near(P + v.G, 4 * r.N, 1e-8)) fail('statics of the bay', v);
  }
  // Hand-solved: (3 + 28.8)/4 = 7.95.
  refCheck(scaffoldPost({ b: 1.5, l: 2.4, q: 2, G: 3 }), { live: 7.2, N: 7.95 }, failures);
  rejects(scaffoldPost, [{ b: 1.5, l: 2.4, q: 0, G: 3 }, { b: -1.5, l: 2.4, q: 2, G: 3 }], failures);
  return failures;
}
