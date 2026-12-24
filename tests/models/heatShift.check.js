// Stage 3 checks for js/models/heatShift.js.
import { heatShift } from '../../js/models/heatShift.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 28, 40, 34: 19.6 + 8 + 3.4 = 31; rest 27, limit 29.5: 60(2.5)/4 = 37.5
  const h = heatShift({ w: 28, g: 40, a: 34, R: 27, L: 29.5 });
  near(h.B, 31, 'B', 1e-05); near(h.t, 37.5, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { w: u(27, 31), g: u(36, 48), a: u(31, 37), R: u(24, 28), L: u(28, 30) }; let r; try { r = heatShift(v); } catch { continue; }
    near((r.B * r.t + v.R * (60 - r.t)) / 60, v.L, 'mean of the hour');
  }
  for (const bad of [{ w: 28, g: 40, a: 34, R: 30, L: 29.5 }]) { let threw = false; try { heatShift(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
