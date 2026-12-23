// Stage 3 checks for js/models/cantileverPoint.js.
import { cantileverPoint } from '../../js/models/cantileverPoint.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m, 40 kN at 2 m, 80: EI 16 000; 320 000/48 000 = 6.6667; slope 0.005, 5 mm more; 48(11.6667)/27 = 20.7407
  const h = cantileverPoint({ L: 3, a: 2, P: 40, I: 80 });
  near(h.ya, 6.66666667, 'ya', 1e-05); near(h.yb, 11.6666667, 'yb', 1e-05); near(h.R, 20.7407407, 'R', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(2, 5), a: u(0.8, 1.9), P: u(10, 80), I: u(40, 300) }; let r; try { r = cantileverPoint(v); } catch { continue; }
    // Curvature integrated twice along the beam.
    const N = 4000; const dx = v.L / N; let t = 0; let y = 0; for (let i = 0; i < N; i++) { const x = (i + 0.5) * dx; const M = Math.max(0, v.P * (v.a - x)); y += t * dx + ((M / r.EI) * dx * dx) / 2; t += (M / r.EI) * dx; } near(1000 * y, r.yb, 'free end', 1e-4); near(r.R * v.L ** 3 * 2, v.P * v.a ** 2 * (3 * v.L - v.a), 'closed form');
  }
  for (const bad of [{ L: 2, a: 2, P: 10, I: 80 }]) { let threw = false; try { cantileverPoint(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
