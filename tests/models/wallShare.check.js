// Stage 3 checks for js/models/wallShare.js.
import { wallShare } from '../../js/models/wallShare.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 by 12 m, 30, 10 and 20 kN/mm, 400 kN: xr 5; e 6; M 2400; J 750 + 2250 + 1440 = 4440; 100 + 2400(150)/4440 = 181.08108
  const h = wallShare({ L: 20, B: 12, k1: 30, k2: 10, kx: 20, V: 400 });
  near(h.xr, 5, 'xr', 1e-05); near(h.M, 2400, 'M', 1e-05); near(h.F2, 181.08108, 'F2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(12, 36), B: u(8, 20), k1: u(25, 60), k2: u(5, 24), kx: u(10, 50), V: u(200, 1500) }; let r; try { r = wallShare(v); } catch { continue; }
    // Move and turn the floor until its walls balance the load.
    const y = v.V / (v.k1 + v.k2); const q = r.M / r.J; const F1 = v.k1 * (y - q * r.xr); const F2 = v.k2 * (y + q * (v.L - r.xr)); const Fx = v.kx * q * (v.B / 2); near(F1 + F2, v.V, 'force'); near(F2, r.F2, 'wall 2'); near(F2 * v.L + Fx * v.B, v.V * (0.55 * v.L), 'moment about wall 1');
  }
  for (const bad of [{ L: 20, B: 12, k1: 30, k2: 0, kx: 20, V: 400 }]) { let threw = false; try { wallShare(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
