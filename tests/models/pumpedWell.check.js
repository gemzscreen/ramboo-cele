// Stage 3 checks for js/models/pumpedWell.js.
import { pumpedWell } from '../../js/models/pumpedWell.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 m, 10 m, 30 m/day, 300 m: pi(30)(300)/ln 2000 = 28274.334/7.6009025 = 3719.8653 m3/day = 43.053996 L/s; 75%
  const h = pumpedWell({ H: 20, hw: 10, K: 30, R: 300 });
  near(h.Q, 43.053996, 'Q', 1e-5); near(h.share, 75, 'share', 1e-5); near(h.s, 10, 's', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(10, 30), hw: u(1, 9), K: u(5, 80), R: u(100, 500) }; let r; try { r = pumpedWell(v); } catch { continue; }
    for (const x of [1, 20, 90]) { const d = 1e-4 * x; const i = (r.h(x + d) - r.h(x - d)) / (2 * d); near((2 * Math.PI * x * r.h(x) * v.K * i) / 86.4, r.Q, 'Darcy at a ring', 1e-4); }
  }
  for (const bad of [{ H: 20, hw: 21, K: 30, R: 300 }]) { let threw = false; try { pumpedWell(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
