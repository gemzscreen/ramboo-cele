// Stage 3 checks for js/models/barometerClimb.js.
import { barometerClimb } from '../../js/models/barometerClimb.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 760 and 640 mm, 1.2, 50 kPa: 13.6(120)/1.2 = 1360 m; 0.133416(640) = 85.3862; 50 + 16.0099
  const h = barometerClimb({ h1: 760, h2: 640, d: 1.2, G: 50 });
  near(h.z, 1360, 'z', 1e-05); near(h.p2, 85.38624, 'p2', 1e-05); near(h.G2, 66.00992, 'G2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h1: u(740, 770), h2: u(560, 720), d: u(1, 1.25), G: u(10, 300) }; let r; try { r = barometerClimb(v); } catch { continue; }
    near((v.d * 9.81 * r.z) / 1000, r.p1 - r.p2, 'weight of the air'); near(r.G2 + r.p2, v.G + r.p1, 'the absolute pressure in the tank stays');
  }
  for (const bad of [{ h1: 640, h2: 760, d: 1.2, G: 50 }]) { let threw = false; try { barometerClimb(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
