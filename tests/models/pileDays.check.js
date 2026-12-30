// Stage 3 checks for js/models/pileDays.js.
import { pileDays } from '../../js/models/pileDays.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 120 piles, 24 m at 0.8 m/min, 1 joint of 30, 20 to move, 50 min, 8 h: 80 min; 9600/400 = 24
  const h = pileDays({ N: 120, L: 24, v: 0.8, j: 1, c: 30, k: 20, E: 50, h: 8 });
  near(h.m, 80, 'm', 1e-05); near(h.D, 24, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { N: u(40, 300), L: u(10, 40), v: u(0.3, 2), j: u(0, 3), c: u(10, 50), k: u(10, 40), E: u(40, 60), h: u(7, 12) }; let r; try { r = pileDays(v); } catch { continue; }
    near((r.D * v.h * v.E) / r.m, v.N, 'piles in the time');
  }
  for (const bad of [{ N: 120, L: 24, v: 0.8, j: 1, c: 30, k: 20, E: 70, h: 8 }]) { let threw = false; try { pileDays(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
