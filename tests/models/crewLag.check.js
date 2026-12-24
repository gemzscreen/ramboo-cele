// Stage 3 checks for js/models/crewLag.js.
import { crewLag } from '../../js/models/crewLag.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1800 m, 60 and 90 m/day, 2 days: 30 + 2 - 20 = 12; 32
  const h = crewLag({ L: 1800, a: 60, b: 90, B: 2 });
  near(h.D, 12, 'D', 1e-05); near(h.T, 32, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(500, 5000), a: u(20, 60), b: u(65, 200), B: u(1, 6) }; let r; try { r = crewLag(v); } catch { continue; }
    const gap = (x) => r.D + x / v.b - x / v.a; near(gap(v.L), v.B, 'time between the crews at the end'); if (gap(0) < v.B || gap(v.L / 2) < v.B) failures.push('too close');
  }
  for (const bad of [{ L: 1800, a: 90, b: 60, B: 2 }]) { let threw = false; try { crewLag(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
