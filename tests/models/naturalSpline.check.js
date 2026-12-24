// Stage 3 checks for js/models/naturalSpline.js.
import { naturalSpline } from '../../js/models/naturalSpline.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10, 14, 10 at 20 m: D = -8, M = -0.03; 12 + 0.75 = 12.75
  const h = naturalSpline({ y0: 10, y1: 14, y2: 10, h: 20 });
  near(h.D, -8, 'D', 1e-05); near(h.M, -0.03, 'M', 1e-05); near(h.y, 12.75, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { y0: u(5, 40), y1: u(5, 40), y2: u(5, 40), h: u(10, 60) }; let r; try { r = naturalSpline(v); } catch { continue; }
    const c = r.M / (6 * v.h); const b = (v.y1 - v.y0) / v.h - c * v.h * v.h; const e = (v.y2 - v.y1) / v.h - (r.M * v.h) / 3; near(b + 3 * c * v.h * v.h, e, 'same slope at the middle point'); near(v.y0 + (b * v.h) / 2 + (c * v.h ** 3) / 8, r.y, 'cubic of the first interval');
  }
  for (const bad of [{ y0: 10, y1: 14, y2: 10, h: 0 }]) { let threw = false; try { naturalSpline(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
