// Stage 3 checks for js/models/weightedProgress.js.
import { weightedProgress } from '../../js/models/weightedProgress.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10, 25, 15 at 100, 40, 0 percent: 20 of 50 = 40
  const h = weightedProgress({ A: 10, B: 25, C: 15, a: 100, b: 40, c: 0 });
  near(h.E, 20, 'E', 1e-05); near(h.P, 40, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(2, 50), B: u(2, 50), C: u(2, 50), a: u(60, 100), b: u(20, 60), c: u(0, 20) }; let r; try { r = weightedProgress(v); } catch { continue; }
    if (r.P > v.a || r.P < v.c) failures.push('progress outside its limits'); near((r.P * r.T) / 100, r.E, 'value');
  }
  for (const bad of [{ A: 10, B: 25, C: 15, a: 120, b: 40, c: 0 }]) { let threw = false; try { weightedProgress(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
