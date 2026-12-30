// Stage 3 checks for js/models/bestTime.js.
import { bestTime } from '../../js/models/bestTime.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 150 days, 1.5 and 60: 20 days, 130, 600
  const h = bestTime({ T: 150, k: 1.5, c: 60 });
  near(h.x, 20, 'x', 1e-05); near(h.B, 130, 'B', 1e-05); near(h.S, 600, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { T: u(80, 300), k: u(0.5, 5), c: u(20, 120) }; let r; try { r = bestTime(v); } catch { continue; }
    const f = (x) => v.k * x * x - v.c * x; near(-f(r.x), r.S, 'saving'); if (f(r.x * 1.02) <= f(r.x) || f(r.x * 0.98) <= f(r.x)) failures.push('not the least cost');
  }
  for (const bad of [{ T: 150, k: 0, c: 60 }]) { let threw = false; try { bestTime(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
