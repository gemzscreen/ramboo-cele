// Stage 3 checks for js/models/wettingFill.js.
import { wettingFill } from '../../js/models/wettingFill.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000 m3 at 1800, 8 to 13 percent, 10 percent lost, 8 m3: 1800; 90; 100; 12.5, 13 trips
  const h = wettingFill({ V: 1000, d: 1800, w1: 8, w2: 13, x: 10, T: 8 });
  near(h.dry, 1800, 'dry', 1e-05); near(h.add, 90, 'add', 1e-05); near(h.out, 100, 'out', 1e-05); near(h.trips, 13, 'trips', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(500, 5000), d: u(1600, 2000), w1: u(4, 9), w2: u(10, 16), x: u(0, 25), T: u(5, 16) }; let r; try { r = wettingFill(v); } catch { continue; }
    near(r.out * (1 - v.x / 100) + (r.dry * v.w1) / 100, (r.dry * v.w2) / 100, 'water balance'); if (r.trips * v.T < r.out - 1e-6 || (r.trips - 1) * v.T >= r.out) failures.push('trips');
  }
  for (const bad of [{ V: 1000, d: 1800, w1: 14, w2: 13, x: 10, T: 8 }]) { let threw = false; try { wettingFill(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
