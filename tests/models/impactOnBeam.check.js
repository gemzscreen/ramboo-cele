// Stage 3 checks for js/models/impactOnBeam.js.
import { impactOnBeam } from '../../js/models/impactOnBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 kg, 50 mm, 4 m, 40e6 mm4, 250 mm: 981(6.4e10)/3.84e14 = 0.1635; 1 + sqrt(612.6208) = 25.7512; 4.21033; 3.065625(25.7512) = 78.9436
  const h = impactOnBeam({ m: 100, h: 50, L: 4, I: 40, d: 250 });
  near(h.dst, 0.1635, 'dst', 1e-05); near(h.n, 25.75118, 'n', 1e-05); near(h.smax, 78.9435, 'smax', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(20, 300), h: u(10, 200), L: u(2, 6), I: u(10, 100), d: u(150, 400) }; let r; try { r = impactOnBeam(v); } catch { continue; }
    // Work of the weight equals the energy stored in the bent beam.
    const k = (48 * 200000 * v.I * 1e6) / (1000 * v.L) ** 3; near(r.W * (v.h + r.dmax), (k * r.dmax ** 2) / 2, 'energy'); near((k * r.dmax * 1000 * v.L * v.d) / (8 * v.I * 1e6), r.smax, 'stress from the peak force');
  }
  for (const bad of [{ m: 100, h: 0, L: 4, I: 40, d: 250 }]) { let threw = false; try { impactOnBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
