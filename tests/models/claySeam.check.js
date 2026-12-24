// Stage 3 checks for js/models/claySeam.js.
import { claySeam } from '../../js/models/claySeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 18 kN/m3, 30 degrees: 108 kN; 15 kPa on 12 m: 180, 1.666667; 2 x 108/90 = 2.4
  const h = claySeam({ H: 6, n: 2, g: 18, q: 30, c: 15, F: 2 });
  near(h.Pa, 108, 'Pa', 1e-05); near(h.FS, 1.6666666666666667, 'FS', 1e-05); near(h.nn, 2.4, 'nn', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(4, 10), n: u(1.5, 3), g: u(17, 20), q: u(28, 38), c: u(8, 30), F: 1.5 }; let r; try { r = claySeam(v); } catch { continue; }
    near(claySeam({ ...v, n: r.nn }).FS, v.F, 'wanted safety');
  }
  for (const bad of [{ H: 6, n: 2, g: 18, q: 30, c: 0, F: 2 }]) { let threw = false; try { claySeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
