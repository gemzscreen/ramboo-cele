// Stage 3 checks for js/models/capillaryZone.js.
import { capillaryZone } from '../../js/models/capillaryZone.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 16 and 19.5, 3 m, 1 m, 4 m: 32 + 9.81 = 41.81; 32 + 19.5 = 51.5; 51.5 + 9.69(4) = 90.26
  const h = capillaryZone({ gd: 16, gs: 19.5, d: 3, hc: 1, z: 4 });
  near(h.top, 41.81, 'top', 1e-05); near(h.wt, 51.5, 'wt', 1e-05); near(h.pt, 90.26, 'pt', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { gd: u(14, 18), gs: u(18.5, 22), d: u(2, 5), hc: u(0.3, 1.8), z: u(1, 8) }; let r; try { r = capillaryZone(v); } catch { continue; }
    const total = v.gd * (v.d - v.hc) + v.gs * (v.hc + v.z); near(total - 9.81 * v.z, r.pt, 'total less pore pressure'); near(r.top + (v.gs - 9.81) * v.hc, r.wt, 'growth inside the zone');
  }
  for (const bad of [{ gd: 16, gs: 19.5, d: 3, hc: 4, z: 4 }]) { let threw = false; try { capillaryZone(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
