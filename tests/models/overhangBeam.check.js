// Stage 3 checks for js/models/overhangBeam.js.
import { overhangBeam } from '../../js/models/overhangBeam.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { L: 5 + rng() * 4, c: 1 + rng() * 1.2, w: 8 + rng() * 16, P: 5 + rng() * 10 };
    const r = overhangBeam(v);
    // Sum thin slices of the load to the left of each section and scan the span for the largest moment.
    const n = 4000; const T = v.L + v.c; const dx = T / n; let mA = v.P * T; for (let j = 0; j < n; j++) mA += v.w * dx * (j + 0.5) * dx;
    if (!near(mA / v.L, r.RB, 1e-6) || !near(r.RA + r.RB, v.w * T + v.P)) fail('reactions disagree with the slices', v);
    let best = 0; for (let j = 0; j <= n; j++) { const x = (v.L * j) / n; best = Math.max(best, r.RA * x - (v.w * x * x) / 2); }
    if (!near(best, r.Mpos, 1e-5)) fail('sagging moment is not the largest in the span', v);
    if (!near(-(r.RA * v.L - (v.w * v.L * v.L) / 2), r.MB, 1e-8)) fail('moment at B from the left side', v);
  }
  // Hand-solved: W = 80 at 4 m; RB = 66.667; RA = 23.333; Mpos = 27.222; MB = 40.
  refCheck(overhangBeam({ L: 6, c: 2, w: 10, P: 10 }), { RB: 66.667, RA: 23.333, Mpos: 27.222, MB: 40 }, failures);
  rejects(overhangBeam, [{ L: 0, c: 2, w: 10, P: 10 }, { L: 4, c: 6, w: 10, P: 10 }], failures);
  return failures;
}
