// Stage 3 checks for js/models/unequalCurve.js.
import { unequalCurve } from '../../js/models/unequalCurve.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: +3 and -2 percent, 60 and 90 m, 100: 5400(5)/(200)(150) = 0.9; 99.1
  const h = unequalCurve({ g1: 3, g2: -2, L1: 60, L2: 90, E: 100 });
  near(h.h, 0.9, 'h', 1e-05); near(h.y, 99.1, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { g1: u(1, 5), g2: u(-5, -1), L1: u(40, 200), L2: u(40, 200), E: u(10, 200) }; let r; try { r = unequalCurve(v); } catch { continue; }
    near(200 * r.h / v.L1 + 200 * r.h / v.L2, v.g1 - v.g2, 'one common tangent');
  }
  for (const bad of [{ g1: 3, g2: -2, L1: 0, L2: 90, E: 100 }]) { let threw = false; try { unequalCurve(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
