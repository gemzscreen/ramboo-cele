// Stage 3 checks for js/models/trainHop.js.
import { stationHop } from '../../js/models/stationHop.js';
import { trainHop } from '../../js/models/trainHop.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 km, 72 km/h, 1 m/s2 both ways, wait 30: 120 s, 48 km/h; 0.4 km at 1 and 1 with 90 km/h: only 20 m/s
  const h = trainHop({ d: 2, V: 72, a: 1, b: 1, w: 30 });
  near(h.run, 120, 'run', 1e-05); near(h.Vm, 48, 'Vm', 1e-05); near(h.lost, 50, 'lost', 1e-05); near(h.t2, 100, 't2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(0.4, 3), V: u(40, 100), a: u(0.6, 1.3), b: 1, w: 30 }; let r; try { r = trainHop(v); } catch { continue; }
    near((r.u * (r.t1 + r.run - r.t2)) / 2 + r.u * (r.t2 - r.t1), 1000 * v.d, 'area below the speed'); if (r.full) near(stationHop(v).T, r.T, 'other solver'); else if (Math.abs(r.t2 - r.t1) > 1e-9) failures.push('no steady part');
  }
  for (const bad of [{ d: 0, V: 72, a: 1, b: 1, w: 30 }]) { let threw = false; try { trainHop(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
