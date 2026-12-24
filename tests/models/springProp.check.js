// Stage 3 checks for js/models/springProp.js.
import { springProp } from '../../js/models/springProp.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 m, 20 kN/m, EI = 40 000: 26.66667 mm; 0.2666667 mm/kN; k = 5: R = 26.66667/0.4666667 = 57.14286; M = 160 - 114.2857 = 45.71429
  const h = springProp({ L: 8, w: 20, I: 200, k: 5 });
  near(h.d0, 26.666666666666668, 'd0', 1e-05); near(h.R, 57.142857142857146, 'R', 1e-05); near(h.M, 45.714285714285715, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(5, 12), w: u(5, 40), I: u(80, 600), k: u(1, 30) }; let r; try { r = springProp(v); } catch { continue; }
    near(r.d0 - r.R * r.f, r.d, 'beam and prop move together'); near(springProp({ ...v, k: 1e9 }).R, 0.625 * v.w * v.L, 'stiff prop');
  }
  for (const bad of [{ L: 8, w: 20, I: 200, k: 0 }]) { let threw = false; try { springProp(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
