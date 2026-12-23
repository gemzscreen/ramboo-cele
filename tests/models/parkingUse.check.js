// Stage 3 checks for js/models/parkingUse.js.
import { parkingUse } from '../../js/models/parkingUse.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 120 spaces, 450, 2 h, 10 h: 75; 3.75; 90
  const h = parkingUse({ N: 120, n: 450, t: 2, T: 10 });
  near(h.occ, 75, 'occ', 1e-05); near(h.turn, 3.75, 'turn', 1e-05); near(h.cars, 90, 'cars', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { N: u(40, 300), n: u(80, 900), t: u(0.5, 4), T: u(6, 14) }; let r; try { r = parkingUse(v); } catch { continue; }
    near((r.occ / 100) * v.N, r.cars, 'cars parked on average');
  }
  for (const bad of [{ N: 0, n: 450, t: 2, T: 10 }]) { let threw = false; try { parkingUse(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
