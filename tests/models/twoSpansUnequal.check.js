// Stage 3 checks for js/models/twoSpansUnequal.js.
import { twoSpansUnequal } from '../../js/models/twoSpansUnequal.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 m, 6 m, 20 kN/m: 20(512 + 216)/112 = 130; RA = 80 - 16.25 = 63.75; RC = 38.3333333; RB = 177.916667; 63.75²/40 = 101.601563
  const h = twoSpansUnequal({ L1: 8, L2: 6, w: 20 });
  near(h.MB, 130, 'MB', 1e-05); near(h.RB, 177.916667, 'RB', 1e-05); near(h.M, 101.601563, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L1: u(5, 10), L2: u(4, 9), w: u(10, 40) }; let r; try { r = twoSpansUnequal(v); } catch { continue; }
    // The beam turns by the same angle on both sides of B.
    near(v.w * v.L1 ** 3 / 24 - (r.MB * v.L1) / 3, -(v.w * v.L2 ** 3 / 24 - (r.MB * v.L2) / 3), 'slope at B'); near(r.RA * v.L1 - (v.w * v.L1 ** 2) / 2, -r.MB, 'moment at B'); const e = twoSpansUnequal({ L1: v.L1, L2: v.L1, w: v.w }); near(e.MB, (v.w * v.L1 ** 2) / 8, 'equal spans');
  }
  for (const bad of [{ L1: 3, L2: 9, w: 20 }]) { let threw = false; try { twoSpansUnequal(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
