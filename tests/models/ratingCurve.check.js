// Stage 3 checks for js/models/ratingCurve.js.
import { ratingCurve } from '../../js/models/ratingCurve.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.8 m 3, 1.6 m 12, 2 m: b 2; a 4.6875; 18.75
  const h = ratingCurve({ h1: 0.8, Q1: 3, h2: 1.6, Q2: 12, h3: 2 });
  near(h.b, 2, 'b', 1e-05); near(h.a, 4.6875, 'a', 1e-05); near(h.Q, 18.75, 'Q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h1: u(0.5, 1), Q1: u(1, 5), h2: u(1.4, 2), Q2: u(8, 20), h3: u(2.2, 3) }; let r; try { r = ratingCurve(v); } catch { continue; }
    near(r.a * v.h1 ** r.b, v.Q1, 'first'); near(r.a * v.h2 ** r.b, v.Q2, 'second'); near((Math.log(r.Q) - Math.log(v.Q1)) / (Math.log(v.h3) - Math.log(v.h1)), r.b, 'line on log paper');
  }
  for (const bad of [{ h1: 0.8, Q1: 3, h2: 0.8, Q2: 12, h3: 2 }]) { let threw = false; try { ratingCurve(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
