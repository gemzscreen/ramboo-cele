// Stage 3 checks for js/models/lanesNeeded.js.
import { lanesNeeded } from '../../js/models/lanesNeeded.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60000, 10 and 60 percent, 0.9, 10 percent, 1500: 3600; 4400; 2.9333333: 3
  const h = lanesNeeded({ Q: 60000, K: 10, D: 60, p: 0.9, h: 10, c: 1500 });
  near(h.V, 3600, 'V', 1e-05); near(h.v, 4400, 'v', 1e-05); near(h.N, 3, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(20000, 120000), K: u(7, 13), D: u(50, 65), p: u(0.85, 0.98), h: u(2, 20), c: u(1200, 1900) }; let r; try { r = lanesNeeded(v); } catch { continue; }
    near(r.v * v.p, r.V * (1 - v.h / 100) + r.V * (v.h / 100) * 2, 'cars and trucks'); if (r.N * v.c < r.v - 1e-6 || (r.N - 1) * v.c >= r.v) failures.push('lanes');
  }
  for (const bad of [{ Q: 0, K: 10, D: 60, p: 0.9, h: 10, c: 1500 }]) { let threw = false; try { lanesNeeded(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
