// Stage 3 checks for js/models/tippingGate.js.
import { tippingGate } from '../../js/models/tippingGate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.8 x 1.5 m, shaft at 0.8 m: mean depth 3.24/(12(0.1)) = 2.7, y = 1.8, F = 9.81(2.7)(2.7) = 71.5149; at 1 m: 0.9 - 3.24/22.8 = 0.757895
  const h = tippingGate({ h: 1.8, b: 1.5, a: 0.8, d: 1 });
  near(h.c, 0.7578947368421053, 'c', 1e-05); near(h.y, 1.8, 'y', 1e-05); near(h.F, 71.5149, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(1, 3), b: u(1, 3), a: u(0.4, 1.4), d: u(0.2, 3) }; let r; try { r = tippingGate(v); } catch { continue; }
    const N = 2000; let F = 0; let M = 0; for (let k = 0; k < N; k++) { const z = ((k + 0.5) * v.h) / N; const f = (9.81 * (r.y + v.h - z) * v.b * v.h) / N; F += f; M += f * (z - v.a); } near(F, r.F, 'force by strips'); near(M / F, 0, 'no moment about the shaft', 1e-5);
  }
  for (const bad of [{ h: 1.8, b: 1.5, a: 0.5, d: 1 }]) { let threw = false; try { tippingGate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
