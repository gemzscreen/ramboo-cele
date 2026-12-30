// Stage 3 checks for js/models/ductileBeam.js.
import { ductileBeam } from '../../js/models/ductileBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 x 500, 4-20 mm, 28 and 415 MPa: a = 521 504/7140 = 73.040, c = 85.929; 34.913; n = 8.0418, kd = 152.916, 0.002075/347.084 = 5.9784; 5.8398
  const h = ductileBeam({ b: 300, d: 500, q: 4, z: 20, f: 28, y: 415 });
  near(h.c, 85.929, 'c', 1e-05); near(h.Y, 5.9784, 'Y', 1e-05); near(h.D, 5.8398, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(200, 500), d: u(300, 900), q: Math.round(u(2, 6)), z: u(16, 28), f: u(20, 28), y: u(275, 420) }; let r; try { r = ductileBeam(v); } catch { continue; }
    near((v.b * r.k ** 2) / 2, r.n * r.A * (v.d - r.k), 'first moments'); near(0.85 * v.f * v.b * 0.85 * r.c, r.A * v.y, 'push equals pull');
  }
  for (const bad of [{ b: 300, d: 500, q: 4, z: 20, f: 35, y: 415 }]) { let threw = false; try { ductileBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
