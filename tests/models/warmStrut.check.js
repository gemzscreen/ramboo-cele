// Stage 3 checks for js/models/warmStrut.js.
import { warmStrut } from '../../js/models/warmStrut.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 mm, 5 mm, 5 m: r = sqrt(100^2 + 90^2)/4 = 33.634060; L/r 148.65883; scr 89.320614; A 1492.2565; P 133.28925; dT 37.216923
  const h = warmStrut({ D: 100, t: 5, L: 5 });
  near(h.sl, 148.65883, 'sl', 2e-5); near(h.Pcr, 133.28925, 'Pcr', 2e-5); near(h.dT, 37.216923, 'dT', 2e-5);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(60, 160), t: u(3, 8), L: u(3, 8) }; let r; try { r = warmStrut(v); } catch { continue; }
    near((Math.PI ** 2 * 200 * r.I) / (1e6 * v.L ** 2), r.Pcr, 'Euler load'); near(12e-6 * r.dT * 200 * r.A, r.Pcr, 'force from the warming'); near(Math.hypot(v.D, r.d) / 4, r.rad, 'radius of gyration');
  }
  for (const bad of [{ D: 100, t: 50, L: 5 }]) { let threw = false; try { warmStrut(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
