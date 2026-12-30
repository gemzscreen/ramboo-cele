// Stage 3 checks for js/models/pusherScrapers.js.
import { pusherScrapers } from '../../js/models/pusherScrapers.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000 m, 20 and 30 km/h, 2 min, 1.6 min: 3 + 2 + 2 = 7; 4.375: 4
  const h = pusherScrapers({ D: 1000, v: 20, w: 30, f: 2, p: 1.6 });
  near(h.T, 7, 'T', 1e-05); near(h.N, 4, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(300, 2500), v: u(15, 35), w: u(25, 50), f: u(1, 3), p: u(1, 2) }; let r; try { r = pusherScrapers(v); } catch { continue; }
    if (r.N * v.p > r.T * (1 + 1e-9) || (r.N + 1) * v.p <= r.T) failures.push('wrong number of scrapers');
  }
  for (const bad of [{ D: 1000, v: 0, w: 30, f: 2, p: 1.6 }]) { let threw = false; try { pusherScrapers(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
