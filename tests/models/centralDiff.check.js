// Stage 3 checks for js/models/centralDiff.js.
import { centralDiff } from '../../js/models/centralDiff.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10, 24, 44 m, 2 s: 6/4 = 1.5; 34/4 = 8.5
  const h = centralDiff({ s1: 10, s2: 24, s3: 44, h: 2 });
  near(h.v, 8.5, 'v', 1e-05); near(h.a, 1.5, 'a', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s1: u(0, 20), s2: u(20, 40), s3: u(50, 90), h: u(1, 3) }; let r; try { r = centralDiff(v); } catch { continue; }
    const p = (t) => v.s2 + r.v * t + (r.a * t * t) / 2; near(p(-v.h), v.s1, 'parabola before'); near(p(v.h), v.s3, 'parabola after');
  }
  for (const bad of [{ s1: 10, s2: 24, s3: 44, h: 0 }]) { let threw = false; try { centralDiff(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
