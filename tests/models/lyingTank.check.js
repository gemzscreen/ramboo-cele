// Stage 3 checks for js/models/lyingTank.js.
import { lyingTank } from '../../js/models/lyingTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m, 1 m long, 0.5 m deep: pi/3 - 0.5 sqrt(0.75) = 0.6141848 m2; 614.1848 L
  const h = lyingTank({ D: 2, L: 1, h: 0.5 });
  near(h.A, 0.6141848493043783, 'A', 1e-05); near(h.V, 614.1848493043783, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(1, 3), L: u(2, 8), h: u(0.2, 0.9) }; let r; try { r = lyingTank(v); } catch { continue; }
    const m = 4000; let A = 0; for (let i = 0; i < m; i++) { const y = ((i + 0.5) * v.h) / m; A += (2 * Math.sqrt(y * (v.D - y)) * v.h) / m; } near(A, r.A, 'level strips', 1e-4);
  }
  for (const bad of [{ D: 2, L: 1, h: 2 }]) { let threw = false; try { lyingTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
