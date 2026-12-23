// Stage 3 checks for js/models/paintCans.js.
import { paintCans } from '../../js/models/paintCans.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5 by 4 by 3 m, 6 m2 of openings, 2 coats, 9 m2/L, 4 L: 48; 10.6666667; 3
  const h = paintCans({ a: 5, b: 4, h: 3, o: 6, n: 2, c: 9, k: 4 });
  near(h.A, 48, 'A', 1e-05); near(h.V, 10.6666667, 'V', 1e-05); near(h.N, 3, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(3, 12), b: u(3, 12), h: u(2.5, 4), o: u(2, 12), n: 2, c: u(7, 12), k: 4 }; let r; try { r = paintCans(v); } catch { continue; }
    if (r.N * v.k < r.V - 1e-6 || (r.N - 1) * v.k >= r.V) failures.push('cans'); near(r.V * v.c / v.n + v.o, 2 * v.h * (v.a + v.b), 'gross wall');
  }
  for (const bad of [{ a: 5, b: 4, h: 3, o: 60, n: 2, c: 9, k: 4 }]) { let threw = false; try { paintCans(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
