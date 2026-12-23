// Stage 3 checks for js/models/stationRun.js.
import { stationRun } from '../../js/models/stationRun.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 72 km/h, 0.8 and 1.0 m/s², 1500 m: v 20; s1 250, s3 200, s2 1050; t 25 + 52.5 + 20 = 97.5; avg 5400/97.5 = 55.3846154
  const h = stationRun({ V: 72, a: 0.8, b: 1, D: 1500 });
  near(h.s1, 250, 's1', 1e-05); near(h.t2, 52.5, 't2', 1e-05); near(h.avg, 55.3846154, 'avg', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(40, 100), a: u(0.5, 1.3), b: u(0.6, 1.4), D: u(800, 3000) }; let r; try { r = stationRun(v); } catch { continue; }
    near(r.v * (r.time + r.t2) / 2, v.D, 'area of the speed diagram'); near(r.v / r.t1, v.a, 'pickup');
  }
  for (const bad of [{ V: 100, a: 0.5, b: 0.5, D: 800 }]) { let threw = false; try { stationRun(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
