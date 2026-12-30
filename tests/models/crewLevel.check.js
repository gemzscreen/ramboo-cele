// Stage 3 checks for js/models/crewLevel.js.
import { crewLevel } from '../../js/models/crewLevel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10, 30, 15 workers for 20, 30, 10 days: 1250/60 = 20.8333; 1.44
  const h = crewLevel({ a: 10, b: 30, c: 15, p: 20, q: 30, s: 10 });
  near(h.m, 20.833333333333332, 'm', 1e-05); near(h.R, 1.44, 'R', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(5, 40), b: u(5, 60), c: u(5, 40), p: u(5, 50), q: u(5, 50), s: u(5, 50) }; let r; try { r = crewLevel(v); } catch { continue; }
    if (r.R < 1 - 1e-9) failures.push('peak below the mean'); near((v.a - r.m) * v.p + (v.b - r.m) * v.q + (v.c - r.m) * v.s + 1, 1, 'the mean levels the job', 1e-6);
  }
  for (const bad of [{ a: 10, b: 30, c: 15, p: 0, q: 30, s: 10 }]) { let threw = false; try { crewLevel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
