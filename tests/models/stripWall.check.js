// Stage 3 checks for js/models/stripWall.js.
import { stripWall } from '../../js/models/stripWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m wall, strip at 4 m, 0.5 x 1 m, 5 m long, 18 kN/m3, 30 and 20 degrees, 75 x 5 mm, 240 MPa: 12 kN; 90/12 = 7.5; 5 - 2 tan 30 = 3.845299; 2(0.075)(3.845299)(72)tan 20 = 15.11520; 1.259600
  const h = stripWall({ H: 6, z: 4, sv: 0.5, sh: 1, L: 5, g: 18, q: 30, a: 20, w: 75, t: 5, fy: 240 });
  near(h.T, 12, 'T', 1e-05); near(h.Fb, 7.5, 'Fb', 1e-05); near(h.le, 3.8452994616207485, 'le', 1e-05); near(h.Fp, 1.2596170912828248, 'Fp', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(4, 9), z: u(2, 4), sv: u(0.3, 1), sh: u(0.5, 1.2), L: u(5, 9), g: u(16, 20), q: u(28, 38), a: u(18, 26), w: u(50, 120), t: u(3, 8), fy: u(240, 280) }; let r; try { r = stripWall(v); } catch { continue; }
    const d = stripWall({ ...v, z: v.H }); near(d.le, v.L, 'at the foot the whole strip holds');
  }
  for (const bad of [{ H: 6, z: 7, sv: 0.5, sh: 1, L: 5, g: 18, q: 30, a: 20, w: 75, t: 5, fy: 240 }]) { let threw = false; try { stripWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
