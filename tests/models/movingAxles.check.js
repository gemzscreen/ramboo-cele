// Stage 3 checks for js/models/movingAxles.js.
import { movingAxles } from '../../js/models/movingAxles.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 60); i++) {
    const v = { L: 8 + rng() * 12, P1: 60 + rng() * 90, P2: 20 + rng() * 38, s: 2.5 + rng() * 0.7 };
    const r = movingAxles(v);
    // Drive the truck across in small steps, axles on or off the span, and record the envelopes.
    const n = 6000; let V = 0; let M = 0;
    for (let j = 0; j <= n; j++) {
      const x1 = -v.s + ((v.L + 2 * v.s) * j) / n; const on = [[x1, v.P1], [x1 + v.s, v.P2]].filter(([x]) => x >= 0 && x <= v.L);
      const RA = on.reduce((t, [x, p]) => t + (p * (v.L - x)) / v.L, 0); V = Math.max(V, RA);
      for (const [x] of on) M = Math.max(M, RA * x - on.reduce((t, [z, p]) => t + p * Math.max(0, x - z), 0));
    }
    if (V > r.Vmax * (1 + 1e-9) || !near(V, r.Vmax, 2e-3)) fail('largest reaction disagrees with the scan', v);
    const governs = Math.max(r.M, r.Msingle); if (M > governs * (1 + 1e-9) || !near(M, governs, 1e-4)) fail('largest moment disagrees with the scan', v);
  }
  // Hand-solved: R = 108; e = 1; x = 4.5; M = 243.
  refCheck(movingAxles({ L: 10, P1: 80, P2: 40, s: 3 }), { Vmax: 108, e: 1, x: 4.5, M: 243 }, failures);
  rejects(movingAxles, [{ L: 10, P1: 40, P2: 80, s: 3 }, { L: 10, P1: 80, P2: 40, s: 12 }], failures);
  return failures;
}
