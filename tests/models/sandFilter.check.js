// Stage 3 checks for js/models/sandFilter.js.
import { sandFilter } from '../../js/models/sandFilter.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 ML/day = 500 m3/h, 5 m/h, 5 filters: 100/4 = 25 m2; 36 m/h for 10 min: 150 m3; 750/12 000 = 6.25%
  const h = sandFilter({ Q: 12, n: 5, v: 5, w: 36, t: 10 });
  near(h.A, 25, 'A', 1e-05); near(h.Vw, 150, 'Vw', 1e-05); near(h.p, 6.25, 'p', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(5, 40), n: 3 + Math.floor(u(0, 6)), v: u(5, 8), w: u(30, 45), t: u(6, 12) }; let r; try { r = sandFilter(v); } catch { continue; }
    near(r.A * (v.n - 1) * v.v * 24, 1000 * v.Q, 'flow of a day');
  }
  for (const bad of [{ Q: 12, n: 1, v: 5, w: 36, t: 10 }]) { let threw = false; try { sandFilter(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
