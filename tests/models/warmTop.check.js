// Stage 3 checks for js/models/warmTop.js.
import { warmTop } from '../../js/models/warmTop.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 m, 1 m deep, 10 degrees: k = 0.0001; 20 mm; 25 GPa, 0.2 m4: EI = 5 000 000; M = 750; R = 75; 750(0.5)/0.2 = 1875 kPa
  const h = warmTop({ L: 20, h: 1, q: 10, E: 25, I: 200 });
  near(h.d, 20, 'd', 1e-05); near(h.R, 75, 'R', 1e-05); near(h.M, 750, 'M', 1e-05); near(h.f, 1.875, 'f', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(12, 35), h: u(0.8, 2), q: u(5, 20), E: u(24, 30), I: u(80, 500) }; let r; try { r = warmTop(v); } catch { continue; }
    near((1000 * r.R * (2 * v.L) ** 3) / (48 * r.EI), r.d, 'support pushes the rise back');
  }
  for (const bad of [{ L: 20, h: 0, q: 10, E: 25, I: 200 }]) { let threw = false; try { warmTop(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
