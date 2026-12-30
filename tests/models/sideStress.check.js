// Stage 3 checks for js/models/sideStress.js.
import { sideStress } from '../../js/models/sideStress.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m, 8 m, 2 m, 18 and 20, 30 degrees: 104.95; 49.05; 52.475 + 49.05 = 101.525; 68.95; 1.52212; 0.5(1.23374)(68.95) = 42.5332
  const h = sideStress({ w: 3, z: 8, e: 2, g: 18, s: 20, f: 30 });
  near(h.h0, 101.525, 'h0', 1e-05); near(h.O, 1.5221174764321972, 'O', 1e-05); near(h.h1, 42.53322965635222, 'h1', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { w: u(2, 5), z: u(6, 12), e: u(1, 2), g: u(16, 19), s: u(19, 21), f: u(28, 40) }; let r; try { r = sideStress(v); } catch { continue; }
    near(r.h1, r.K * r.v0 ** r.k * r.v1 ** (1 - r.k), 'powers'); near(sideStress({ ...v, e: 1e-9 }).h1, r.h0 - r.u, 'nothing dug away', 1e-5);
  }
  for (const bad of [{ w: 3, z: 8, e: 4, g: 18, s: 20, f: 30 }]) { let threw = false; try { sideStress(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
