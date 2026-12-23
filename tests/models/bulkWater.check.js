// Stage 3 checks for js/models/bulkWater.js.
import { bulkWater } from '../../js/models/bulkWater.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1025 kg/m³, 2.2 GPa, 55 MPa: strain 0.025, 25 L; 1025/0.975 = 1051.28205; sqrt(2.2e9/1025) = 1465.03
  const h = bulkWater({ rho: 1025, E: 2.2, p: 55 });
  near(h.lost, 25, 'lost', 1e-05); near(h.dense, 1051.28205, 'dense', 1e-05); near(h.speed, 1465.034, 'speed', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { rho: u(990, 1035), E: u(1.9, 2.5), p: u(10, 110) }; let r; try { r = bulkWater(v); } catch { continue; }
    near(r.dense * (1 - r.lost / 1000), v.rho, 'mass is kept'); near((r.speed ** 2 * v.rho) / 1e9, v.E, 'speed of sound');
  }
  for (const bad of [{ rho: 1025, E: 0, p: 55 }]) { let threw = false; try { bulkWater(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
