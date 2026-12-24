// Stage 3 checks for js/models/columnShear.js.
import { columnShear } from '../../js/models/columnShear.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 x 500, d 440, 25 MPa: 0.17(5)(176) = 149.6; 0.75: 112.2; 1400 kN: 1.5: 168.3; 200 kN: 0.71: 79.662; V 169.662: Vs = 226.216 - 106.216 = 120; 300(400)(440)/120 000 = 440
  const h = columnShear({ b: 400, h: 500, d: 440, fc: 25, fyt: 400, N: 1400, T: 200, V: 169.662, Av: 300 });
  near(h.F0, 112.2, 'F0', 1e-05); near(h.Fc, 168.3, 'Fc', 1e-05); near(h.Ft, 79.662, 'Ft', 1e-05); near(h.s, 440, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(300, 500), h: u(400, 600), d: 340, fc: u(21, 35), fyt: 275, N: u(500, 2000), T: u(50, 250), V: u(200, 400), Av: u(200, 500) }; let r; try { r = columnShear(v); } catch { continue; }
    near(0.75 * (r.Vt + (v.Av * v.fyt * v.d) / (1000 * r.s)), v.V, 'both parts'); near(0.17 * (1 + (0.29 * -1000 * v.T) / r.A) * Math.sqrt(v.fc) * v.b * v.d * 0.75e-3, r.Ft, 'code form');
  }
  for (const bad of [{ b: 400, h: 500, d: 440, fc: 25, fyt: 400, N: 1400, T: 800, V: 170, Av: 300 }]) { let threw = false; try { columnShear(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
