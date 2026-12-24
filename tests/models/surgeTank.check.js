// Stage 3 checks for js/models/surgeTank.js.
import { surgeTank } from '../../js/models/surgeTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 981 m: s = 10; 2 m/s, 3 on 12 m: 5 m; 80 pi s; 4 m: 15 m
  const h = surgeTank({ L: 981, Dt: 3, Ds: 12, V: 2, Z: 4 });
  near(h.z, 5, 'z', 1e-05); near(h.T, 251.32741228718345, 'T', 1e-05); near(h.Dn, 15, 'Dn', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(300, 2500), Dt: u(1.5, 4), Ds: u(5, 16), V: u(1, 3), Z: u(2, 8) }; let r; try { r = surgeTank(v); } catch { continue; }
    const [At, As] = [v.Dt ** 2, v.Ds ** 2]; near((At * v.L * v.V ** 2) / 2, (9.81 * As * r.z ** 2) / 2, 'energy'); near((r.z * 2 * Math.PI) / r.T, (v.V * At) / As, 'speed in the tank at the start');
  }
  for (const bad of [{ L: 981, Dt: 3, Ds: 12, V: 2, Z: 0 }]) { let threw = false; try { surgeTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
