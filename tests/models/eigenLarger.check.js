// Stage 3 checks for js/models/eigenLarger.js.
import { eigenLarger } from '../../js/models/eigenLarger.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: [30 12; 8 20]: 50; 504; sqrt(2500 - 2016) = 22; 36 and 14
  const h = eigenLarger({ a: 30, b: 12, c: 8, d: 20 });
  near(h.big, 36, 'big', 1e-5); near(h.small, 14, 'small', 1e-5); near(h.det, 504, 'det', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(10, 50), b: u(2, 20), c: u(2, 20), d: u(10, 50) }; let r; try { r = eigenLarger(v); } catch { continue; }
    let x = 1; let y = 1; let k = 0; for (let j = 0; j < 4000; j++) { const p = v.a * x + v.b * y; const q = v.c * x + v.d * y; k = Math.hypot(p, q); x = p / k; y = q / k; } near(k, r.big, 'power method'); near(r.big * r.small, r.det, 'product');
  }
  for (const bad of [{ a: 30, b: -12, c: 80, d: 20 }]) { let threw = false; try { eigenLarger(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
