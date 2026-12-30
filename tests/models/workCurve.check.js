// Stage 3 checks for js/models/workCurve.js.
import { workCurve } from '../../js/models/workCurve.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 days, 120 gone: 0.5% a day; 25 + 20(0.5) = 35
  const h = workCurve({ T: 300, t: 120 });
  near(h.m, 0.5, 'm', 1e-05); near(h.p, 35, 'p', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = (() => { const T = u(60, 600); return { T, t: T * u(0.05, 1) }; })(); let r; try { r = workCurve(v); } catch { continue; }
    let s = 0; const n = 3000; for (let i = 0; i < n; i++) { const x = ((i + 0.5) / n) * r.x; s += (r.m * Math.min(1, 3 * x, 3 * (1 - x)) * v.t) / n; } near(s, r.p, 'sum of the daily work', 1e-4);
  }
  for (const bad of [{ T: 300, t: 320 }]) { let threw = false; try { workCurve(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
