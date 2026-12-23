// Stage 3 checks for js/models/settledTwoSpan.js.
import { settledTwoSpan } from '../../js/models/settledTwoSpan.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 20 kN/m, I 200e6, 10 mm: EI = 40000; lost 2400/216 = 11.1111111; RB = 138.888889; RA = 50.5555556; MB = 360 - 303.333333 = 56.6666667.
  const h = settledTwoSpan({ L: 6, w: 20, I: 200, drop: 10 });
  near(h.RB, 138.888889, 'RB'); near(h.RA, 50.5555556, 'RA'); near(h.MB, 56.6666667, 'MB');
  for (let i = 0; i < runs; i++) {
    const v = { L: u(4, 10), w: u(10, 40), I: u(80, 400), drop: u(0, 15) }; const r = settledTwoSpan(v);
    // Half the beam as a cantilever from B (level there by symmetry): the tip A must rise by the settlement.
    near(1000 * ((r.RA * v.L ** 3) / 3 - (v.w * v.L ** 4) / 8) / r.EI, v.drop, 'tip deflection', 1e-6); near(r.M0 - r.dM, r.MB, 'MB from its change');
  }
  for (const bad of [{ L: 6, w: 20, I: 0, drop: 10 }]) { let threw = false; try { settledTwoSpan(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
