// Stage 3 checks for js/models/bookThree.js.
import { depreciationSyd } from '../../js/models/depreciationSyd.js';
import { bookThree } from '../../js/models/bookThree.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100, 10, 5 years, age 2: 64; 100 - 90(9/15) = 46; 100(0.36) = 36; 20% a year: 64
  const h = bookThree({ C: 100, S: 10, n: 5, t: 2, f: 20 });
  near(h.sl, 64, 'sl', 1e-05); near(h.sy, 46, 'sy', 1e-05); near(h.dd, 36, 'dd', 1e-05); near(h.mk, 64, 'mk', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(2, 5), S: u(0.1, 1.5), n: 3 + Math.floor(u(0, 10)), t: Math.floor(u(0, 13)), f: 20 }; let r; try { r = bookThree(v); } catch { continue; }
    const k = Math.min(v.t, v.n); near(depreciationSyd({ C: v.C, S: v.S, n: v.n, k }).bookValue, r.sy, 'sum of years'); let b = v.C; for (let j = 0; j < k; j++) b = Math.max(v.S, b - (2 * b) / v.n); if (v.t < v.n) near(b, r.dd, 'year by year');
  }
  for (const bad of [{ C: 100, S: 100, n: 5, t: 2, f: 20 }]) { let threw = false; try { bookThree(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
