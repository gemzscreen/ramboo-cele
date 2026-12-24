// Stage 3 checks for js/models/criticalRate.js.
import { criticalRate } from '../../js/models/criticalRate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 120; 10 000 x 5 km x 1460 days = 0.73; 1.645 sqrt(164.3836) = 21.0909; 0.684932: 141.776
  const h = criticalRate({ A: 120, Q: 10000, L: 5, y: 4 });
  near(h.M, 0.73, 'M', 1e-05); near(h.R, 141.7758306673228, 'R', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(50, 300), Q: u(2000, 40000), L: u(1, 12), y: u(1, 5) }; let r; try { r = criticalRate(v); } catch { continue; }
    near(((r.R - v.A - 1 / (2 * r.M)) / 1.645) ** 2 * r.M, v.A, 'spread of a count');
  }
  for (const bad of [{ A: 120, Q: 0, L: 5, y: 4 }]) { let threw = false; try { criticalRate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
