// Stage 3 checks for js/models/exactCurve.js.
import { exactCurve } from '../../js/models/exactCurve.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: a = 3, c = 2, through (0, 5), x = 2: 4y + 6 + y^2 = 25; y = -2 + sqrt 23 = 2.795832
  const h = exactCurve({ a: 3, c: 2, y0: 5, x1: 2 });
  near(h.C, 25, 'C', 1e-05); near(h.y, 2.795831523312719, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(1, 6), c: u(2, 8), y0: u(4, 9), x1: u(0.5, 2.5) }; let r; try { r = exactCurve(v); } catch { continue; }
    const f = (x, y) => -(2 * x * y + v.a) / (x * x + v.c * y); let y = v.y0; const n = 400; const h = v.x1 / n; for (let i = 0; i < n; i++) { const x = i * h; const k1 = f(x, y); const k2 = f(x + h / 2, y + (h * k1) / 2); const k3 = f(x + h / 2, y + (h * k2) / 2); const k4 = f(x + h, y + h * k3); y += (h * (k1 + 2 * k2 + 2 * k3 + k4)) / 6; } if (r.y > 0.5) near(y, r.y, 'step by step', 1e-4);
  }
  for (const bad of [{ a: 3, c: 2, y0: 1, x1: 2 }]) { let threw = false; try { exactCurve(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
