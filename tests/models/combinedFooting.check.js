// Stage 3 checks for js/models/combinedFooting.js.
import { combinedFooting } from '../../js/models/combinedFooting.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 800 and 1200 kN, 5 m apart, 0.3 m from the edge, 150 kPa: resultant 3.3 m, L = 6.6, B = 2000/990 = 2.02020202; w = 303.030303, zero shear at 2.64 m, M = 1872 - 1056 = 816.
  const h = combinedFooting({ P1: 800, P2: 1200, s: 5, x0: 0.3, q: 150 });
  near(h.L, 6.6, 'L'); near(h.B, 2.02020202, 'B'); near(h.M, 816, 'M');
  for (let i = 0; i < runs; i++) {
    const v = { P1: u(500, 1000), P2: u(1000, 1800), s: u(3, 7), x0: u(0.15, 0.4), q: u(100, 250) }; let r; try { r = combinedFooting(v); } catch { continue; }
    near(r.w * r.L, v.P1 + v.P2, 'vertical'); near((r.w * r.L * r.L) / 2, v.P1 * v.x0 + v.P2 * (v.x0 + v.s), 'moments about the edge');
    // From the other end, at the same section.
    const y = r.L - r.x; near(v.P2 * (y - (r.L - v.x0 - v.s)) - (r.w * y * y) / 2, r.M, 'moment from the right');
  }
  for (const bad of [{ P1: 800, P2: 0, s: 5, x0: 0.3, q: 150 }]) { let threw = false; try { combinedFooting(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
