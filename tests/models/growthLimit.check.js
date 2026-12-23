// Stage 3 checks for js/models/growthLimit.js.
import { growthLimit } from '../../js/models/growthLimit.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.08, 10: e^0.8 = 2.2255409; 1.08^10 = 2.158925
  const h = growthLimit({ a: 0.08, b: 10 });
  near(h.F, 2.2255409, 'F', 1e-6); near(h.y, 2.158925, 'y', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(0.03, 0.2), b: u(3, 25) }; let r; try { r = growthLimit(v); } catch { continue; }
    near((1 + v.a / 1e7) ** (v.b * 1e7), r.F, 'many steps', 1e-5);
  }
  for (const bad of [{ a: 0.08, b: 0 }]) { let threw = false; try { growthLimit(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
