// Stage 3 checks for js/models/airDrills.js.
import { airDrills } from '../../js/models/airDrills.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 drills, 3 m3/min, 75%, 10%: 18; 20
  const h = airDrills({ n: 8, q: 3, s: 75, l: 10 });
  near(h.A, 18, 'A', 1e-05); near(h.C, 20, 'C', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: u(3, 20), q: u(1, 6), s: u(50, 95), l: u(5, 25) }; let r; try { r = airDrills(v); } catch { continue; }
    near(r.C * (1 - v.l / 100), r.A, 'air that arrives');
  }
  for (const bad of [{ n: 8, q: 3, s: 75, l: 100 }]) { let threw = false; try { airDrills(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
