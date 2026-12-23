// Stage 3 checks for js/models/gravityDam.js.
import { gravityDam } from '../../js/models/gravityDam.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { H: 6 + rng() * 10, a: 1 + rng() * 2, B: 5 + rng() * 6, d: 3 + rng() * 3, gc: 22 + rng() * 3, mu: 0.5 + rng() * 0.3 };
    const r = gravityDam(v);
    // Add up horizontal slices of the dam and of the water, moments about the toe.
    const n = 2000; const dz = v.H / n; const dw = v.d / n; let W = 0; let RM = 0; let P = 0; let OM = 0;
    for (let j = 0; j < n; j++) {
      const z = (j + 0.5) * dz; const width = v.a + ((v.B - v.a) * (v.H - z)) / v.H; const w = v.gc * width * dz;
      W += w; RM += w * (v.B - width / 2);
      const zw = (j + 0.5) * dw; const p = 9.81 * (v.d - zw) * dw; P += p; OM += p * zw;
    }
    if (!near(W, r.W, 1e-6) || !near(P, r.P, 1e-6)) fail('weight or thrust disagrees with the slices', v);
    if (!near(RM / OM, r.FSo, 1e-5) || !near((v.mu * W) / P, r.FSs, 1e-6)) fail('safety factors disagree with the slices', v);
    // Linear base pressure must carry the weight at the right place.
    if (!near(((r.toe + r.heel) / 2) * v.B, r.W)) fail('base pressure does not carry the weight', v);
    if (!near((v.B * v.B * (r.toe + 2 * r.heel)) / 6, (RM - OM), 1e-5)) fail('base pressure does not balance the moments', v);
  }
  // Hand-solved: W1 = 480 at 5 m, W2 = 480 at 2.6667 m, P = 397.305; 1.6914; 3.0875; toe 225.32.
  refCheck(gravityDam({ H: 10, a: 2, B: 6, d: 9, gc: 24, mu: 0.7 }), { W: 960, P: 397.305, FSs: 1.6914, FSo: 3.0875, e: 0.40824, toe: 225.32 }, failures);
  rejects(gravityDam, [{ H: 10, a: 6, B: 6, d: 9, gc: 24, mu: 0.7 }, { H: 10, a: 2, B: 6, d: 11, gc: 24, mu: 0.7 }], failures);
  return failures;
}
