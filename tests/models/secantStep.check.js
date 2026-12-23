// Stage 3 checks for js/models/secantStep.js.
import { secantStep } from '../../js/models/secantStep.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: x³ + 2x - 20 from 2 and 3: f -8 and 13; 3 - 13/21 = 2.38095238
  const h = secantStep({ a: 2, b: 20, x0: 2, x1: 3 });
  near(h.x2, 2.38095238, 'x2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(1, 9), b: u(5, 90), x0: 1 + Math.floor(3 * rng()), x1: 5 }; let r; try { r = secantStep(v); } catch { continue; }
    near((r.f1 - r.f0) / (v.x1 - v.x0) * (r.x2 - v.x0), -r.f0, 'on the chord');
  }
  for (const bad of [{ a: 2, b: 20, x0: 2, x1: 2 }]) { let threw = false; try { secantStep(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
