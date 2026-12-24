// Stage 3 checks for js/models/rainTotal.js.
import { rainTotal } from '../../js/models/rainTotal.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 mm, 1 h, e - 1 hours: 30 ln e = 30
  const h = rainTotal({ a: 30, b: 1, T: 1.718281828459045 });
  near(h.P, 30, 'P', 1e-05); near(h.i0, 30, 'i0', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(20, 90), b: u(0.2, 2), T: u(0.5, 6) }; let r; try { r = rainTotal(v); } catch { continue; }
    let s = 0; const n = 4000; for (let i = 0; i < n; i++) s += ((v.a / (((i + 0.5) * v.T) / n + v.b)) * v.T) / n; near(s, r.P, 'sum of small steps', 1e-4);
  }
  for (const bad of [{ a: 30, b: 0, T: 1 }]) { let threw = false; try { rainTotal(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
