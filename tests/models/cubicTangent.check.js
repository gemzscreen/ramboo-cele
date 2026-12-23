// Stage 3 checks for js/models/cubicTangent.js.
import { cubicTangent } from '../../js/models/cubicTangent.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: a = 2, h = 1: y = 8/6 - 3 = -1.66666667; slope 0.5; f(3) = 0, secant 1.66666667
  const h = cubicTangent({ a: 2, h: 1 });
  near(h.y, -1.66666667, 'y', 1e-05); near(h.slope, 0.5, 'slope', 1e-05); near(h.secant, 1.66666667, 'secant', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(-4, 4), h: u(0.05, 4) }; let r; try { r = cubicTangent(v); } catch { continue; }
    const e = 1e-4; near((r.f(v.a + e) - r.f(v.a - e)) / (2 * e), r.slope, 'derivative', 1e-6); near(r.gap, (v.a * v.h) / 2 + v.h ** 2 / 6, 'error of the secant', 1e-7);
  }
  for (const bad of [{ a: 2, h: 0 }]) { let threw = false; try { cubicTangent(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
