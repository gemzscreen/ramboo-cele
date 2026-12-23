// Stage 3 checks for js/models/towerWind.js.
import { towerWind } from '../../js/models/towerWind.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.9, 60 m/s: 1.886814 kPa; times 11.9: 22.4531 kN; at 14 m 314.343; 4 m: 39.293; W 100: 14.293 and 64.293
  const h = towerWind({ K: 0.9, V: 60, G: 0.85, C: 0.7, D: 5, h: 4, H: 14, b: 4, W: 100 });
  near(h.q, 1.886814, 'q', 1e-05); near(h.F, 22.4530866, 'F', 1e-05); near(h.up, 14.292901549999996, 'up', 1e-05); near(h.down, 64.29290155, 'down', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { K: u(0.8, 1.2), V: u(45, 75), G: 0.85, C: u(0.6, 0.9), D: u(3, 6), h: u(2, 5), H: u(8, 20), b: u(3, 6), W: u(50, 600) }; let r; try { r = towerWind(v); } catch { continue; }
    near(2 * r.down - 2 * r.up, v.W, 'vertical balance'); near((r.up + r.down) * v.b, r.M, 'moment balance');
  }
  for (const bad of [{ K: 0.9, V: 0, G: 0.85, C: 0.7, D: 5, h: 4, H: 14, b: 4, W: 100 }]) { let threw = false; try { towerWind(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
