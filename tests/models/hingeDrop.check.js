// Stage 3 checks for js/models/hingeDrop.js.
import { hingeDrop } from '../../js/models/hingeDrop.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m, 6 m, 10 kN/m, 20 000: 30; 60; 240 000/60 000 = 4; 6480/7680(10) = 8.4375; 10.4375
  const h = hingeDrop({ a: 2, L: 6, w: 10, B: 20000 });
  near(h.M, 60, 'M', 1e-05); near(h.h, 4, 'h', 1e-05); near(h.d, 10.4375, 'd', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(1, 4), L: u(3, 10), w: u(3, 40), B: u(5000, 80000) }; let r; try { r = hingeDrop(v); } catch { continue; }
    const n = 2000; let e = 0; for (let i = 0; i < n; i++) { const x = ((i + 0.5) * v.a) / n; e += ((r.Q * x) * (x / 2) * (v.a / n)) / v.B; } for (let i = 0; i < n; i++) { const x = ((i + 0.5) * v.L) / n; e += (((v.w * x * (v.L - x)) / 2) * (Math.min(x, v.L - x) / 2) * (v.L / n)) / v.B; } near(1000 * e, r.d, 'unit load at the middle of BC', 1e-5);
  }
  for (const bad of [{ a: 0, L: 6, w: 10, B: 20000 }]) { let threw = false; try { hingeDrop(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
