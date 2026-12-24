// Stage 3 checks for js/models/floorForces.js.
import { floorForces } from '../../js/models/floorForces.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 floors of 3 m, 1000 kN, 20%: V 600, forces 100, 200, 300; M = 300 + 1200 + 2700 = 4200; B 14: 3(1000)(7)/4200 = 5
  const h = floorForces({ n: 3, h: 3, w: 1000, q: 20, B: 14 });
  near(h.V, 600, 'V', 1e-05); near(h.Ft, 0, 'Ft', 1e-05); near(h.M, 4200, 'M', 1e-05); near(h.safe, 5, 'safe', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: 2 + Math.floor(11 * rng()), h: u(3, 5), w: u(500, 5000), q: u(4, 30), B: u(6, 30) }; let r; try { r = floorForces(v); } catch { continue; }
    near(r.F.reduce((a, b) => a + b, 0), r.V, 'base shear'); if (r.T <= 0.7) near(r.M, (r.V * v.h * (2 * v.n + 1)) / 3, 'triangle');
  }
  for (const bad of [{ n: 2.5, h: 3, w: 1000, q: 20, B: 14 }]) { let threw = false; try { floorForces(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
