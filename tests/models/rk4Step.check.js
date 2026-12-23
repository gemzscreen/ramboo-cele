// Stage 3 checks for js/models/rk4Step.js.
import { rk4Step } from '../../js/models/rk4Step.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: c 1, h 1: 9.81(1 - 1/2 + 1/6 - 1/24) = 9.81(0.625) = 6.13125; k2 4.905, k3 7.3575, k4 2.4525
  const h = rk4Step({ c: 1, h: 1 });
  near(h.k3, 7.3575, 'k3', 1e-05); near(h.k4, 2.4525, 'k4', 1e-05); near(h.v, 6.13125, 'v', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { c: u(0.2, 1.2), h: u(0.5, 1.5) }; let r; try { r = rk4Step(v); } catch { continue; }
    const z = v.c * v.h; near(r.v, 9.81 * v.h * (1 - z / 2 + z * z / 6 - z ** 3 / 24), 'series'); if (Math.abs(r.v / r.exact - 1) > 0.12 * z ** 4) failures.push('far from the exact speed');
  }
  for (const bad of [{ c: 0, h: 1 }]) { let threw = false; try { rk4Step(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
