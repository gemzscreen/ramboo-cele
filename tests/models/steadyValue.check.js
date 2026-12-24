// Stage 3 checks for js/models/steadyValue.js.
import { steadyValue } from '../../js/models/steadyValue.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: K = 3, A = 24, a = 2, b = 4: 24/8 = 3; starts at 0
  const h = steadyValue({ K: 3, A: 24, a: 2, b: 4 });
  near(h.y, 3, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { K: u(1, 9), A: u(10, 90), a: u(1, 4), b: u(5, 9) }; let r; try { r = steadyValue(v); } catch { continue; }
    if (Math.abs(r.y0) > 1e-9) failures.push('starts at zero');
  }
  for (const bad of [{ K: 3, A: 24, a: 0, b: 4 }]) { let threw = false; try { steadyValue(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
