// Stage 3 checks for js/models/threeHingedArch.js.
import { threeHingedArch } from '../../js/models/threeHingedArch.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { L: 24 + rng() * 36, h: 4 + rng() * 8, a: 4 + rng() * 7, w: 4 + rng() * 16, P: 40 + rng() * 150 };
    const r = threeHingedArch(v);
    // Work from the right half, which carries no point load.
    const half = v.L / 2; const RB = (v.w * v.L * half + v.P * v.a) / v.L;
    if (!near(RB, r.RB) || !near((RB * half - (v.w * half * half) / 2) / v.h, r.H, 1e-8)) fail('thrust disagrees with the right half', v);
    // Moment under the load by superposition: the uniform load alone gives none, so only the point load counts.
    const HP = (v.P * v.a) / (2 * v.h); const M = ((v.P * (v.L - v.a)) / v.L) * v.a - HP * r.y;
    if (!near(M, r.M, 1e-7)) fail('moment disagrees with superposition', v);
  }
  // Hand-solved: RA = 290; H = 325; y = 6; M = 2900 - 500 - 1950 = 450.
  refCheck(threeHingedArch({ L: 40, h: 8, a: 10, w: 10, P: 120 }), { RA: 290, RB: 230, H: 325, y: 6, M: 450 }, failures);
  rejects(threeHingedArch, [{ L: 40, h: 0, a: 10, w: 10, P: 120 }, { L: 40, h: 8, a: 25, w: 10, P: 120 }], failures);
  return failures;
}
