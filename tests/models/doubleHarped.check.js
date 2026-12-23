// Stage 3 checks for js/models/doubleHarped.js.
import { doubleHarped } from '../../js/models/doubleHarped.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 m, bends at 4 m, 800 kN, 300 mm, 20 kN/m, 300 by 600: 60; 60; 360 - 240 = 120; 4.44444 + 6.66667
  const h = doubleHarped({ L: 12, a: 4, P: 800, e: 300, w: 20, b: 300, h: 600 });
  near(h.U, 60, 'U', 1e-05); near(h.V, 60, 'V', 1e-05); near(h.M, 120, 'M', 1e-05); near(h.top, 11.1111111, 'top', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(10, 20), a: u(3, 4.9), P: u(500, 1500), e: u(150, 350), w: u(12, 40), b: u(300, 450), h: u(600, 900) }; let r; try { r = doubleHarped(v); } catch { continue; }
    near((r.V * v.L) / 2 + r.U * (v.L / 2 - v.a) - (v.w * v.L ** 2) / 8, r.M, 'moment from the shear'); near((r.fa - r.fb + r.top) / 2, r.fa, 'mean stress');
  }
  for (const bad of [{ L: 12, a: 6, P: 800, e: 300, w: 20, b: 300, h: 600 }]) { let threw = false; try { doubleHarped(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
