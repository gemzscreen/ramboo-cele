// Stage 3 checks for js/models/cauchyEuler.js.
import { cauchyEuler } from '../../js/models/cauchyEuler.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: a 0, b -2, y 5, slope 1: powers 2 and -1; c1 = 2, c2 = 3; at 2: 8 + 1.5 = 9.5
  const h = cauchyEuler({ a: 0, b: -2, y0: 5, s: 1, x: 2 });
  near(h.m1, 2, 'm1', 1e-05); near(h.m2, -1, 'm2', 1e-05); near(h.c1, 2, 'c1', 1e-05); near(h.c2, 3, 'c2', 1e-05); near(h.y, 9.5, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(-3, 3), b: u(-6, -1), y0: u(1, 6), s: u(-2, 4), x: u(1.2, 3) }; let r; try { r = cauchyEuler(v); } catch { continue; }
    const f = (x) => cauchyEuler({ ...v, x }).y; const h = 1e-3 * v.x; const d1 = (f(v.x + h) - f(v.x - h)) / (2 * h); const d2 = (f(v.x + h) - 2 * r.y + f(v.x - h)) / (h * h); near((v.x * v.x * d2 + v.a * v.x * d1 + v.b * r.y) / (Math.abs(v.b * r.y) + Math.abs(v.x * v.x * d2)), 0, 'equation', 1e-3);
  }
  for (const bad of [{ a: 1, b: 2, y0: 5, s: 1, x: 2 }]) { let threw = false; try { cauchyEuler(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
