// Stage 3 checks for js/models/cylinderLoading.js.
import { cylinderLoading } from '../../js/models/cylinderLoading.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 7853.98 mm2: 2356.19 N/s; 140; 1 200 000/7853.98
  const h = cylinderLoading({ D: 100, s: 0.3, f: 42, C: 1500 });
  near(h.r, 2.356194490192345, 'r', 1e-05); near(h.t, 140, 't', 1e-05); near(h.F, 152.78874536821954, 'F', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { D: u(50, 300), s: u(0.1, 1), f: u(10, 100), C: u(500, 5000) }; let r; try { r = cylinderLoading(v); } catch { continue; }
    used++;
    near(r.r * r.t, (v.f * r.A) / 1000, 'load at the break');
    near((r.F * r.A) / 1000, 0.8 * v.C, 'capacity');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ D: 0, s: 0.25, f: 28, C: 1000 }]) { let threw = false; try { cylinderLoading(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
