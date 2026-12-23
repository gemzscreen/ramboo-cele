// Stage 3 checks for js/models/areaError.js.
import { areaError } from '../../js/models/areaError.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 and 30 m, 0.02 and 0.04: sqrt(1.6^2 + 0.6^2) = 1.70880075
  const h = areaError({ a: 40, b: 30, ea: 0.02, eb: 0.04 });
  near(h.A, 1200, 'A', 1e-05); near(h.E, 1.70880075, 'E', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(20, 200), b: u(20, 200), ea: u(0.01, 0.06), eb: u(0.01, 0.06) }; let r; try { r = areaError(v); } catch { continue; }
    near((r.E / r.A) ** 2, (v.ea / v.a) ** 2 + (v.eb / v.b) ** 2, 'relative errors');
  }
  for (const bad of [{ a: 40, b: 30, ea: 0, eb: 0.04 }]) { let threw = false; try { areaError(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
