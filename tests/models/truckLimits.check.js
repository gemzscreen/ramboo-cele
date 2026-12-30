// Stage 3 checks for js/models/truckLimits.js.
import { truckLimits } from '../../js/models/truckLimits.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6000 m3, 1.8, 25%, 10 m3, 12 t: 750 and 900
  const h = truckLimits({ V: 6000, d: 1.8, s: 25, B: 10, P: 12 });
  near(h.v, 750, 'v', 1e-05); near(h.w, 900, 'w', 1e-05); near(h.N, 900, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(1000, 9000), d: u(1.4, 2.4), s: u(10, 50), B: u(6, 16), P: u(8, 24) }; let r; try { r = truckLimits(v); } catch { continue; }
    const load = Math.min(v.B * r.loose, v.P); near(r.N * load, v.V * v.d, 'all the soil is moved');
  }
  for (const bad of [{ V: 6000, d: 1.8, s: 25, B: 0, P: 12 }]) { let threw = false; try { truckLimits(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
