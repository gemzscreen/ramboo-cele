// Stage 3 checks for js/models/roofTankPressure.js.
import { roofTankPressure } from '../../js/models/roofTankPressure.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 4 m, 5 floors: 39.24 kPa at the top, 9.81(16) = 156.96 at the bottom; 0.5 L/s in 32 mm: V 0.621699
  const h = roofTankPressure({ h: 4, n: 5, Q: 0.5, D: 32 }); near(h.top0, 39.24, 'top'); near(h.low0, 156.96, 'low'); near(h.V, 0.621699, 'V', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(1, 10), n: u(2, 20), Q: u(0.2, 2), D: u(25, 65) }; const r = roofTankPressure(v); const d = v.D / 1000;
    // Hazen-Williams the other way: V = 0.849 C R^0.63 S^0.54.
    near(0.849 * 130 * (d / 4) ** 0.63 * (r.hf / (v.h + 10)) ** 0.54, r.V, 'speed from the loss', 2e-3); if (r.top > 0) near(r.top0 - r.top, 9.81 * r.hf, 'loss');
  }
  for (const bad of [{ h: 0, n: 5, Q: 0.5, D: 32 }]) { let threw = false; try { roofTankPressure(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
