// Stage 3 checks for js/models/bowlRoof.js.
import { bowlRoof } from '../../js/models/bowlRoof.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m and 4 m: root of 36 + 64 is 10: 6 pi/96 (1000 - 216) = 49 pi
  const h = bowlRoof({ a: 6, h: 4 });
  near(h.S, 153.93804002589985, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(3, 15), h: u(1, 8) }; let r; try { r = bowlRoof(v); } catch { continue; }
    let s = 0; const n = 4000; for (let i = 0; i < n; i++) { const x = ((i + 0.5) * v.a) / n; s += 2 * Math.PI * x * Math.hypot(1, (2 * v.h * x) / v.a ** 2) * (v.a / n); } near(s, r.S, 'rings', 1e-4);
  }
  for (const bad of [{ a: 0, h: 4 }]) { let threw = false; try { bowlRoof(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
