// Stage 3 checks for js/models/bernoulliCurve.js.
import { bernoulliCurve } from '../../js/models/bernoulliCurve.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: P = 1, Q = 0.5, y0 = 1, x = ln 3: u = 0.5 + 0.5(3) = 2; y = 0.5
  const h = bernoulliCurve({ P: 1, Q: 0.5, y0: 1, x: Math.log(3) });
  near(h.u, 2, 'u', 1e-05); near(h.y, 0.5, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(0.5, 1), Q: u(0.05, 0.2), y0: u(1, 2.4), x: u(0.5, 3) }; let r; try { r = bernoulliCurve(v); } catch { continue; }
    const f = (y) => v.Q * y * y - v.P * y; let y = v.y0; const n = 200; const h = v.x / n; for (let i = 0; i < n; i++) { const k1 = f(y); const k2 = f(y + (h * k1) / 2); const k3 = f(y + (h * k2) / 2); y += (h * (k1 + 2 * k2 + 2 * k3 + f(y + h * k3))) / 6; } near(y, r.y, 'step by step', 1e-5);
  }
  for (const bad of [{ P: 1, Q: 1, y0: 1, x: 1 }]) { let threw = false; try { bernoulliCurve(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
