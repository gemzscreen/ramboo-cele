// Stage 3 checks for js/models/beamsOnWall.js.
import { beamsOnWall } from '../../js/models/beamsOnWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 mm, seat 200, 2.5 m, 3.2 m, k = 1, 28 MPa: 1000 mm; 1 - 0.25 = 0.75; 0.3575(28)(200)(0.75) = 1501.5 kN; 113.0973/0.4 = 282.7433
  const h = beamsOnWall({ h: 200, B: 200, s: 2.5, H: 3.2, k: 1, fc: 28 });
  near(h.b, 1000, 'b', 1e-05); near(h.P, 1501.5, 'P', 1e-05); near(h.sb, 282.7433388230814, 'sb', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(130, 220), B: u(200, 400), s: u(0.8, 3), H: u(2.6, 4), k: 0.8, fc: u(21, 35) }; let r; try { r = beamsOnWall(v); } catch { continue; }
    near(((Math.PI * 144) / 4) * (1000 / r.sb), 2 * v.h, 'steel in one meter');
  }
  for (const bad of [{ h: 100, B: 200, s: 2.5, H: 3.2, k: 1, fc: 28 }]) { let threw = false; try { beamsOnWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
