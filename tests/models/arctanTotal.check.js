// Stage 3 checks for js/models/arctanTotal.js.
import { arctanTotal } from '../../js/models/arctanTotal.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 L/h, half at 4 h, 4 h: 400(pi/4) = 314.1593
  const h = arctanTotal({ q0: 100, c: 4, T: 4 });
  near(h.V, 314.1592653589793, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { q0: u(20, 300), c: u(1, 8), T: u(1, 24) }; let r; try { r = arctanTotal(v); } catch { continue; }
    let s = 0; const m = 4000; for (let i = 0; i < m; i++) s += ((v.q0 / (1 + (((i + 0.5) * v.T) / m / v.c) ** 2)) * v.T) / m; near(s, r.V, 'strip by strip', 1e-4);
  }
  for (const bad of [{ q0: 100, c: 0, T: 4 }]) { let threw = false; try { arctanTotal(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
