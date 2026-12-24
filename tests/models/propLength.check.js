// Stage 3 checks for js/models/propLength.js.
import { propLength } from '../../js/models/propLength.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 and 2 m, foot 4 m away: 5(6)/4 = 7.5 m, 4.5 m up; best at 18^(1/3) = 2.620741 m, 7.02348 m
  const h = propLength({ a: 3, b: 2, x: 4 });
  near(h.L, 7.5, 'L', 1e-05); near(h.H, 4.5, 'H', 1e-05); near(h.best, 2.6207413942088964, 'best', 1e-05); near(h.least, 7.023482379219965, 'least', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(1, 5), b: u(0.5, 4), x: u(0.5, 8) }; let r; try { r = propLength(v); } catch { continue; }
    if (r.L < r.least - 1e-9) failures.push('shorter than the shortest'); near(Math.hypot(v.x + v.b, r.H), r.L, 'triangle');
  }
  for (const bad of [{ a: 3, b: 2, x: 0 }]) { let threw = false; try { propLength(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
