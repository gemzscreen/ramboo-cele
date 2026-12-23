// Stage 3 checks for js/models/coulombWall.js.
import { coulombWall } from '../../js/models/coulombWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 17, 30° and 20°: root = sqrt(0.76604444(0.5)/0.93969262) = 0.63844177; Ka = 0.75/(0.93969262 × 2.68449143) = 0.29731407; P = 90.97811; PH = 85.49146
  const h = coulombWall({ H: 6, g: 17, phi: 30, delta: 20 });
  near(h.Ka, 0.297314, 'Ka', 1e-05); near(h.P, 90.9781, 'P', 1e-05); near(h.PH, 85.4915, 'PH', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(3, 9), g: u(15, 20), phi: u(24, 42), delta: u(1, 22) }; let r; try { r = coulombWall(v); } catch { continue; }
    // Largest thrust among trial wedges, from the triangle of forces.
    const c = Math.PI / 180; let best = 0; for (let a = v.phi + 1; a < 89; a += 0.05) { const W = (0.5 * v.g * v.H ** 2) / Math.tan(a * c); const P = (W * Math.sin((a - v.phi) * c)) / Math.sin((90 - a + v.phi + v.delta) * c); if (P > best) best = P; } near(best, r.P, 'wedges', 1e-4);
  }
  for (const bad of [{ H: 6, g: 17, phi: 30, delta: 35 }]) { let threw = false; try { coulombWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
