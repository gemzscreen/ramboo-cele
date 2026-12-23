// Stage 3 checks for js/models/feederDrop.js.
import { feederDrop } from '../../js/models/feederDrop.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 230, 20 A, 60 m, 8 mm2, 1.72: 0.258; 5.16; 224.84; 103.2
  const h = feederDrop({ V: 230, I: 20, L: 60, A: 8, rho: 1.72 });
  near(h.R, 0.258, 'R', 1e-05); near(h.dV, 5.16, 'dV', 1e-05); near(h.Vl, 224.84, 'Vl', 1e-05); near(h.P, 103.2, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: 230, I: u(5, 50), L: u(20, 120), A: u(3, 30), rho: 1.72 }; let r; try { r = feederDrop(v); } catch { continue; }
    near(v.V * v.I - r.Vl * v.I, r.P, 'power lost');
  }
  for (const bad of [{ V: 230, I: 20, L: 60, A: 0, rho: 1.72 }]) { let threw = false; try { feederDrop(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
