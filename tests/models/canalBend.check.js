// Stage 3 checks for js/models/canalBend.js.
import { canalBend } from '../../js/models/canalBend.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 24 m^3/s in 4 by 2 m: 3 m/s; 36/(9.81 x 10); 36/(9.81 x 0.36)
  const h = canalBend({ Q: 24, b: 4, y: 2, R: 10, F: 0.3, D: 360 });
  near(h.V, 3, 'V', 1e-05); near(h.d, 0.3669724770642202, 'd', 1e-05); near(h.h, 2.4834862385321097, 'h', 1e-05); near(h.Rm, 10.19367991845056, 'Rm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(4, 30), b: u(2, 5), y: u(1, 2.5), R: u(8, 30), F: u(0.2, 0.5), D: u(2, 10) }; let r; try { r = canalBend(v); } catch { continue; }
    near(canalBend({ ...v, R: r.Rm }).d, v.D / 1000, 'least radius'); near(Math.atan(r.d / v.b), Math.atan((r.V ** 2 / v.R) / 9.81), 'surface at right angles to gravity and the side push');
  }
  for (const bad of [{ Q: 24, b: 4, y: 2, R: 1, F: 0.3, D: 360 }]) { let threw = false; try { canalBend(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
