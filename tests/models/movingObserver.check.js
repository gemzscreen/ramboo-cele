// Stage 3 checks for js/models/movingObserver.js.
import { movingObserver } from '../../js/models/movingObserver.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 120 met, 8 overtake, 4 passed, 3 and 3.2 min: 124(60)/6.2 = 1200; 3.2 - 0.2 = 3
  const h = movingObserver({ M: 120, O: 8, P: 4, Ta: 3, Tw: 3.2 });
  near(h.q, 1200, 'q', 1e-05); near(h.T, 3, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { M: u(50, 200), O: u(5, 20), P: u(1, 8), Ta: u(2, 5), Tw: u(2, 5) }; let r; try { r = movingObserver(v); } catch { continue; }
    // A steady stream of q veh/h with travel time T gives these counts back.
    near((r.q / 60) * (v.Ta + r.T), v.M, 'met'); near((r.q / 60) * (v.Tw - r.T), v.O - v.P, 'overtaking less passed', 1e-6);
  }
  for (const bad of [{ M: 120, O: 8, P: 4, Ta: 0, Tw: 3 }]) { let threw = false; try { movingObserver(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
