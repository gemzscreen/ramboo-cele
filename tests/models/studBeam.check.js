// Stage 3 checks for js/models/studBeam.js.
import { studBeam } from '../../js/models/studBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8000 of 345, d 400, slab 120 x 2000 of 28, 80 studs: T 2760, a = 57.98319, M = 2.484(291.0084) = 722.8649, Q = 69
  const h = studBeam({ As: 8000, Fy: 345, d: 400, t: 120, b: 2000, fc: 28, n: 80 });
  near(h.a, 57.983193277310924, 'a', 1e-05); near(h.M, 722.8648739495799, 'M', 1e-05); near(h.Q, 69, 'Q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { As: u(4000, 14000), Fy: u(248, 345), d: u(300, 600), t: u(90, 150), b: u(1500, 3000), fc: u(21, 35), n: u(30, 120) }; let r; try { r = studBeam(v); } catch { continue; }
    near((0.85 * v.fc * v.b * r.a) / 1000, r.T, 'slab force'); near(r.Q * (v.n / 2), r.T, 'studs of one half');
  }
  for (const bad of [{ As: 80000, Fy: 345, d: 400, t: 120, b: 2000, fc: 28, n: 80 }]) { let threw = false; try { studBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
