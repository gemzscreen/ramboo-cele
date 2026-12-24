// Stage 3 checks for js/models/spanPattern.js.
import { threeSpans } from '../../js/models/threeSpans.js';
import { spanPattern } from '../../js/models/spanPattern.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: three spans of 10 m, 10 kN/m: 100, 25, A = 40, B = 110, 80
  const h = spanPattern({ L1: 10, L2: 10, wo: 10, wc: 10 });
  near(h.M, 100, 'M', 1e-05); near(h.mid, 25, 'mid', 1e-05); near(h.A, 40, 'A', 1e-05); near(h.B, 110, 'B', 1e-05); near(h.out, 80, 'out', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L1: u(4, 9), L2: u(4, 12), wo: u(8, 50), wc: u(8, 50) }; let r; try { r = spanPattern(v); } catch { continue; }
    near(2 * (r.A + r.B), 2 * v.wo * v.L1 + v.wc * v.L2, 'all loads'); near(threeSpans({ L1: v.L1, L2: v.L2, D: v.wo, W: 1e-9 }).M, spanPattern({ ...v, wc: v.wo }).M, 'other solver');
  }
  for (const bad of [{ L1: 0, L2: 10, wo: 10, wc: 10 }]) { let threw = false; try { spanPattern(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
