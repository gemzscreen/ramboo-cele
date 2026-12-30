// Stage 3 checks for js/models/linkedWork.js.
import { linkedWork } from '../../js/models/linkedWork.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30, 20, 26 days, 5 and 4: second ends max(25, 34) = 34, starts 14; third max(45, 38) = 45
  const h = linkedWork({ a: 30, b: 20, c: 26, S: 5, F: 4 });
  near(h.e2, 34, 'e2', 1e-05); near(h.s2, 14, 's2', 1e-05); near(h.T, 45, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(10, 50), b: u(5, 40), c: u(5, 50), S: u(2, 8), F: u(2, 8) }; let r; try { r = linkedWork(v); } catch { continue; }
    if (r.s2 < v.S - 1e-9 || r.e2 - v.a < v.F - 1e-9 || r.s3 - r.s2 < v.S - 1e-9 || r.T - r.e2 < v.F - 1e-9) failures.push('a lag is broken'); near(Math.min(r.s3 - r.s2 - v.S, r.T - r.e2 - v.F) + 1, 1, 'no day is lost');
  }
  for (const bad of [{ a: 30, b: 20, c: 26, S: 0, F: 4 }]) { let threw = false; try { linkedWork(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
