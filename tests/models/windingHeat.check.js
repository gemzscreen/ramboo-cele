// Stage 3 checks for js/models/windingHeat.js.
import { windingHeat } from '../../js/models/windingHeat.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.6 and 2 ohm, 30 degrees: 1.25(264.5) - 234.5 = 96.125
  const h = windingHeat({ A: 1.6, B: 2, T: 30 });
  near(h.H, 96.125, 'H', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(0.5, 4), B: u(0.6, 6), T: u(15, 40) }; let r; try { r = windingHeat(v); } catch { continue; }
    near(v.A * (1 + r.R / (234.5 + v.T)), v.B, 'resistance grows on a straight line');
  }
  for (const bad of [{ A: 0, B: 2, T: 30 }]) { let threw = false; try { windingHeat(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
