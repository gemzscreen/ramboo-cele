// Stage 3 checks for js/models/linkTime.js.
import { linkTime } from '../../js/models/linkTime.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 km, 60 km/h, 3000 over 2500: 12 min; 1.2^4 2.0736; 12(1.31104) = 15.73248
  const h = linkTime({ L: 12, V: 60, v: 3000, c: 2500 });
  near(h.t0, 12, 't0', 1e-05); near(h.t, 15.73248, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(3, 30), V: u(40, 100), v: u(500, 4000), c: u(1500, 4000) }; let r; try { r = linkTime(v); } catch { continue; }
    near(r.t / r.t0 - 1, 0.15 * ((v.v * v.v) / (v.c * v.c)) ** 2, 'added share', 1e-9); near(r.S * (r.t / 60), v.L, 'speed and time');
  }
  for (const bad of [{ L: 12, V: 60, v: 3000, c: 0 }]) { let threw = false; try { linkTime(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
