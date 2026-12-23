// Stage 3 checks for js/models/airBell.js.
import { airBell } from '../../js/models/airBell.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 m, 1: 10.05x^2 - 231.95x + 301.5 = 0: x = (231.95 - 204.15803)/20.1 = 1.3826849; p = 101.3 + 10.05(8.6173151) = 187.90402
  const h = airBell({ d: 10, n: 1 });
  near(h.x, 1.3826849, 'x', 1e-5); near(h.p, 187.90402, 'p', 1e-5); near(h.clear, 1.9921027, 'clear', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(3, 40), n: u(0.9, 1.3) }; let r; try { r = airBell(v); } catch { continue; }
    near(r.p * (3 - r.x), 101.3 * 3 * (v.n - r.over), 'Boyle'); near(r.p, 101.3 + 10.05 * (v.d - r.x), 'depth');
  }
  for (const bad of [{ d: -1, n: 1 }]) { let threw = false; try { airBell(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
