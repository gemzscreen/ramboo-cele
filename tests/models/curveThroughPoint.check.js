// Stage 3 checks for js/models/curveThroughPoint.js.
import { curveThroughPoint } from '../../js/models/curveThroughPoint.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 degrees, the middle of a curve of 100 m: d = 100(1/cos 30 - 1) = 15.4700538 at 60 degrees
  const h = curveThroughPoint({ I: 60, d: 15.4700538379, q: 60 });
  near(h.R, 100, 'R', 1e-6); near(h.T, 57.7350269, 'T', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { I: u(20, 80), d: u(5, 60), q: u(40, 80) }; let r; try { r = curveThroughPoint(v); } catch { continue; }
    near(Math.hypot(r.X - r.R * r.t, r.Y - r.R), r.R, 'point on the circle'); if (!(r.X <= r.T + 1e-9)) failures.push('point beyond the start');
  }
  for (const bad of [{ I: 60, d: 15, q: 125 }]) { let threw = false; try { curveThroughPoint(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
