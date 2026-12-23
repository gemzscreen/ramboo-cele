// Stage 3 checks for js/models/yellowAllRed.js.
import { yellowAllRed } from '../../js/models/yellowAllRed.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 km/h, 1 s, 3 m/s², 12 and 6 m: 1 + 2.77777778 + 1.08 = 4.85777778
  const h = yellowAllRed({ V: 60, t: 1, a: 3, W: 12, C: 6 });
  near(h.yellow, 3.77777778, 'yellow', 1e-05); near(h.total, 4.85777778, 'total', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(30, 80), t: u(0.8, 2.5), a: u(2.5, 4), W: u(8, 30), C: u(5, 9) }; let r; try { r = yellowAllRed(v); } catch { continue; }
    // A car just too close to stop covers the stopping distance, the crossing and its own length.
    near((r.v * v.t + r.v ** 2 / (2 * v.a) + v.W + v.C) / r.v, r.total, 'distance over speed');
  }
  for (const bad of [{ V: 0, t: 1, a: 3, W: 12, C: 6 }]) { let threw = false; try { yellowAllRed(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
