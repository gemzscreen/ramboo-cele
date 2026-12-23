// Stage 3 checks for js/models/storeyForces.js.
import { storeyForces } from '../../js/models/storeyForces.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600 kN; 1000, 1000, 500 kN; 4 and 3 m: 4000 + 7000 + 5000 = 16000; 150, 262.5, 187.5; 450; 600 + 1837.5 + 1875 = 4312.5
  const h = storeyForces({ V: 600, w: 1000, wr: 500, h1: 4, h: 3 });
  near(h.F3, 187.5, 'F3', 1e-05); near(h.V2, 450, 'V2', 1e-05); near(h.M, 4312.5, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(200, 1500), w: u(800, 3000), wr: u(400, 2000), h1: u(3.5, 5), h: u(3, 4) }; let r; try { r = storeyForces(v); } catch { continue; }
    near(r.F1 + r.F2 + r.F3, v.V, 'sum'); near(r.F1 / (v.w * v.h1), r.F3 / (v.wr * r.H[2]), 'share by weight and height'); near(v.V * v.h1 + r.V2 * v.h + r.F3 * v.h, r.M, 'area of the shears');
  }
  for (const bad of [{ V: 600, w: 1000, wr: 0, h1: 4, h: 3 }]) { let threw = false; try { storeyForces(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
