// Stage 3 checks for js/models/cantileverFrame.js.
import { cantileverFrame } from '../../js/models/cantileverFrame.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 kN, 4 m, bays 6 and 3.5: x = 15.5/3; d 5.166667, 0.833333, 4.333333, squares 46.166667; k = 120/46.166667; N1 = 13.42960; V1 = N1(6)/4
  const h = cantileverFrame({ H: 60, h: 4, a: 6, b: 3.5 });
  near(h.x, 5.166666666666667, 'x', 1e-05); near(h.N1, 13.429602888086643, 'N1', 1e-05); near(h.V1, 20.144404332129966, 'V1', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(20, 150), h: u(3, 5), a: u(4, 8), b: u(4, 8) }; let r; try { r = cantileverFrame(v); } catch { continue; }
    near(r.N1, r.N2 + r.N3, 'columns balance'); near(r.N1 * r.x + r.N2 * (v.a - r.x) + r.N3 * (v.a + v.b - r.x), (v.H * v.h) / 2, 'moment at midheight'); near((r.V2 * v.h) / 2, (r.N1 * v.a) / 2 + (r.N3 * v.b) / 2, 'middle joint');
  }
  for (const bad of [{ H: 0, h: 4, a: 6, b: 3.5 }]) { let threw = false; try { cantileverFrame(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
