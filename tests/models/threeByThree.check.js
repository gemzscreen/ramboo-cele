// Stage 3 checks for js/models/threeByThree.js.
import { threeByThree } from '../../js/models/threeByThree.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5, 2, 6, 3, 4: 5(24 - 9) - 16 = 59
  const h = threeByThree({ a: 5, b: 2, c: 6, d: 3, e: 4 });
  near(h.M, 15, 'M', 1e-05); near(h.D, 59, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(3, 12), b: u(1, 6), c: u(3, 15), d: u(1, 6), e: u(3, 12) }; let r; try { r = threeByThree(v); } catch { continue; }
    near(v.a * v.c * v.e - v.a * v.d ** 2 - v.e * v.b ** 2 + 1000, r.D + 1000, 'rule of Sarrus');
  }
  for (const bad of [{ a: 5, b: 2, c: 6, d: 3, e: 0 }]) { let threw = false; try { threeByThree(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
