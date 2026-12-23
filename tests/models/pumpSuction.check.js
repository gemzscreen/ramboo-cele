// Stage 3 checks for js/models/pumpSuction.js.
import { pumpSuction } from '../../js/models/pumpSuction.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m, 0.8 m, 2 m/s, 3.2 kPa, 3.5 m: hv 0.20387360; p = -9.81(4.0038736) = -39.278; 98.1/9.81 = 10; 6.2; 5.7
  const h = pumpSuction({ z: 3, hf: 0.8, V: 2, pv: 3.2, N: 3.5 });
  near(h.p, -39.278, 'p', 1e-05); near(h.Na, 6.2, 'Na', 1e-05); near(h.zmax, 5.7, 'zmax', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { z: u(1, 6), hf: u(0.3, 2), V: u(1, 3), pv: u(1.7, 7), N: u(2, 5) }; let r; try { r = pumpSuction(v); } catch { continue; }
    near((101.3 + r.p) / 9.81 + r.hv - v.pv / 9.81, r.Na, 'from the pressure at the inlet'); near(pumpSuction({ ...v, z: r.zmax > 0 ? r.zmax : v.z }).Na, r.zmax > 0 ? v.N : r.Na, 'at the greatest height');
  }
  for (const bad of [{ z: 3, hf: 0.8, V: 2, pv: 120, N: 3.5 }]) { let threw = false; try { pumpSuction(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
