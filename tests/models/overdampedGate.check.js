// Stage 3 checks for js/models/overdampedGate.js.
import { overdampedGate } from '../../js/models/overdampedGate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: b = 3, c = 2, 200 mm, 1 s: 200(2/e - 1/e^2) = 120.0847
  const h = overdampedGate({ b: 3, c: 2, x0: 200, t: 1 });
  near(h.p, 1, 'p', 1e-05); near(h.q, 2, 'q', 1e-05); near(h.x, 120.0847198212544, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(4, 9), c: u(1, 3.9), x0: u(50, 500), t: u(0.3, 3) }; let r; try { r = overdampedGate(v); } catch { continue; }
    let x = v.x0; let y = 0; const n = 400; const h = v.t / n; const f = (X, Z) => -v.b * Z - v.c * X; for (let i = 0; i < n; i++) { const a1 = y; const b1 = f(x, y); const a2 = y + (h * b1) / 2; const b2 = f(x + (h * a1) / 2, a2); const a3 = y + (h * b2) / 2; const b3 = f(x + (h * a2) / 2, a3); const a4 = y + h * b3; const b4 = f(x + h * a3, a4); x += (h * (a1 + 2 * a2 + 2 * a3 + a4)) / 6; y += (h * (b1 + 2 * b2 + 2 * b3 + b4)) / 6; } near(x, r.x, 'step by step', 1e-4);
  }
  for (const bad of [{ b: 2, c: 2, x0: 200, t: 1 }]) { let threw = false; try { overdampedGate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
