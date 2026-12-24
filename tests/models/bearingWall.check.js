// Stage 3 checks for js/models/bearingWall.js.
import { bearingWall } from '../../js/models/bearingWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 mm, 20 MPa: 1430 kN; 4 m: (3.2/6.4)^2 = 0.25: 1072.5; k = 1: 0.390625: 871.40625; Pu 1072.5: 4 m
  const h = bearingWall({ h: 200, H: 4, fc: 20, Pu: 1072.5 });
  near(h.P8, 1072.5, 'P8', 1e-05); near(h.P1, 871.40625, 'P1', 1e-05); near(h.Hm, 4, 'Hm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(150, 250), H: u(2.8, 4.5), fc: u(20, 30), Pu: u(200, 1000) }; let r; try { r = bearingWall(v); } catch { continue; }
    near(bearingWall({ ...v, H: Math.min(r.Hm, 0.031 * v.h) }).P8, r.Hm <= 0.031 * v.h ? v.Pu : bearingWall({ ...v, H: 0.031 * v.h }).P8, 'height for the load');
  }
  for (const bad of [{ h: 200, H: 7, fc: 20, Pu: 500 }]) { let threw = false; try { bearingWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
