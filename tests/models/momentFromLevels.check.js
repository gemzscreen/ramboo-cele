// Stage 3 checks for js/models/momentFromLevels.js.
import { momentFromLevels } from '../../js/models/momentFromLevels.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 MN m^2, 1.5 m, 6, 8.5 and 10.4 mm: 0.6 mm: 40 000 x 0.0006/2.25 = 10.6667
  const h = momentFromLevels({ K: 40, h: 1.5, y1: 6, y2: 8.5, y3: 10.4 });
  near(h.d, 0.6, 'd', 1e-05); near(h.M, 10.666666666666666, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { K: u(10, 100), h: u(0.5, 3), y1: u(4, 6), y2: u(9, 12), y3: u(6, 9) }; let r; try { r = momentFromLevels(v); } catch { continue; }
    const q = (r.M * v.h ** 2) / (2 * v.K); near(v.y2 - (v.y1 + v.y3) / 2, q, 'parabola through the three points');
  }
  for (const bad of [{ K: 40, h: 1.5, y1: 6, y2: 8, y3: 10.4 }]) { let threw = false; try { momentFromLevels(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
