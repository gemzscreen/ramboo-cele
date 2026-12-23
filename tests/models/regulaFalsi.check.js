// Stage 3 checks for js/models/regulaFalsi.js.
import { regulaFalsi } from '../../js/models/regulaFalsi.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: x^3 + 2x = 20: f(2) = -8, f(3) = 13; 2 + 8/21 = 2.3809524
  const h = regulaFalsi({ p: 2, q: 20, n: 2 });
  near(h.lo, -8, 'lo', 1e-05); near(h.hi, 13, 'hi', 1e-05); near(h.x, 2.380952380952381, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p: u(0.5, 9), q: u(1, 90), n: Math.round(u(0, 3)) }; let r; try { r = regulaFalsi(v); } catch { continue; }
    near(r.lo + (r.hi - r.lo) * (r.x - v.n), 0, 'chord', 1e-9); if (r.fx > 1e-9) failures.push('the chord of this curve must cross before the root');
  }
  for (const bad of [{ p: 2, q: 200, n: 2 }]) { let threw = false; try { regulaFalsi(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
