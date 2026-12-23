// Stage 3 checks for js/models/truckFleet.js.
import { truckFleet } from '../../js/models/truckFleet.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 buckets of 25 s: 2.5 min; (2.5 + 16)/2.5 = 7.4, 8 trucks
  const h = truckFleet({ k: 6, c: 25, T: 16 });
  near(h.exact, 7.4, 'exact', 1e-05); near(h.count, 8, 'count', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { k: 3 + Math.floor(6 * rng()), c: u(18, 45), T: u(8, 60) }; let r; try { r = truckFleet(v); } catch { continue; }
    if (r.count * r.load < r.cycle - 1e-6) failures.push('the excavator waits'); if ((r.count - 1) * r.load >= r.cycle) failures.push('one truck too many');
  }
  for (const bad of [{ k: 6, c: 0, T: 16 }]) { let threw = false; try { truckFleet(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
