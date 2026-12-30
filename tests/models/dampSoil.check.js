// Stage 3 checks for js/models/dampSoil.js.
import { dampSoil } from '../../js/models/dampSoil.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m, 3 m, 18, 0.4, 30 degrees: 29.43; 36 + 11.772 = 47.772; 27.5812
  const h = dampSoil({ z: 2, y: 3, g: 18, x: 0.4, f: 30 });
  near(h.s, 29.43, 's', 1e-05); near(h.E, 47.772, 'E', 1e-05); near(h.T, 27.5811770597268, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { z: u(0.5, 4), y: u(0.5, 6), g: u(16, 20), x: u(0.1, 0.9), f: u(20, 38) }; let r; try { r = dampSoil(v); } catch { continue; }
    near(r.T - r.D, v.x * r.s * Math.tan((v.f * Math.PI) / 180), 'part of the suction'); near(r.t + v.x * 9.81 * v.y, r.E, 'effective stress');
  }
  for (const bad of [{ z: 2, y: 3, g: 18, x: 1.4, f: 30 }]) { let threw = false; try { dampSoil(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
