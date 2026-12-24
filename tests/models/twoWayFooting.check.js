// Stage 3 checks for js/models/twoWayFooting.js.
import { twoWayFooting } from '../../js/models/twoWayFooting.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 x 3 m, 600 kN, 60 and 120 kN m, 500 kPa: 0.1 and 0.2 m; 1.8 x 2.6 = 4.68 m2; 3.9
  const h = twoWayFooting({ B: 2, L: 3, Q: 600, Mb: 60, Ml: 120, qu: 500 });
  near(h.el, 0.2, 'el', 1e-05); near(h.A, 4.68, 'A', 1e-05); near(h.F, 3.9, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(1.6, 3), L: u(3, 5), Q: u(400, 1500), Mb: u(20, 150), Ml: u(30, 300), qu: u(300, 900) }; let r; try { r = twoWayFooting(v); } catch { continue; }
    near((v.B - r.B1) / 2, r.eb, 'the load stands at the middle of the effective area'); if (r.A >= v.B * v.L) failures.push('smaller than the footing');
  }
  for (const bad of [{ B: 2, L: 3, Q: 600, Mb: 700, Ml: 120, qu: 500 }]) { let threw = false; try { twoWayFooting(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
