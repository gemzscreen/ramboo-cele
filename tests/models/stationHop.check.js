// Stage 3 checks for js/models/stationHop.js.
import { stationHop } from '../../js/models/stationHop.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 km, 72 km/h, 1 m/s2 both ways: 100 + 10 + 10 = 120 s; wait 30: 48 km/h
  const h = stationHop({ d: 2, V: 72, a: 1, b: 1, w: 30 });
  near(h.T, 150, 'T', 1e-05); near(h.Vm, 48, 'Vm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(0.8, 4), V: u(50, 90), a: u(0.7, 1.3), b: u(0.8, 1.3), w: u(20, 45) }; let r; try { r = stationHop(v); } catch { continue; }
    const s1 = (r.u * r.u) / (2 * v.a); const s2 = (r.u * r.u) / (2 * v.b); near(r.u / v.a + r.u / v.b + (1000 * v.d - s1 - s2) / r.u, r.run, 'three parts');
  }
  for (const bad of [{ d: 0.1, V: 72, a: 1, b: 1, w: 30 }]) { let threw = false; try { stationHop(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
