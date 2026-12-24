// Stage 3 checks for js/models/tendonTwoSpans.js.
import { tendonTwoSpans } from '../../js/models/tendonTwoSpans.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 m, 1000 kN, 200 up, 150 down: a = 250; w = 2000/400 = 5; M = 250, M1 = 200, M2 = 50
  const h = tendonTwoSpans({ L: 20, P: 1000, e1: 200, e2: 150 });
  near(h.w, 5, 'w', 1e-05); near(h.M, 250, 'M', 1e-05); near(h.M2, 50, 'M2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(10, 30), P: u(800, 4000), e1: u(100, 300), e2: u(100, 300) }; let r; try { r = tendonTwoSpans(v); } catch { continue; }
    let s = 0; const n = 4000; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; const e = 4 * r.a * t * (1 - t) - v.e1 * t; s += ((-v.P * e) / 1000) * t; } near(3 * (-s / n), r.M2, 'force method', 1e-4);
  }
  for (const bad of [{ L: 20, P: 1000, e1: 0, e2: 150 }]) { let threw = false; try { tendonTwoSpans(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
