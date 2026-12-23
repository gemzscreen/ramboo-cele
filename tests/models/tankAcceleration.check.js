// Stage 3 checks for js/models/tankAcceleration.js.
import { tankAcceleration } from '../../js/models/tankAcceleration.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: L = 4, H = 2, d = 1.4, a = 2: angle = atan(0.2038736) = 11.523177°; rise 0.4077472, rear 1.8077472 m; amax = 2(9.81)(0.6)/4 = 2.943.
  const h = tankAcceleration({ L: 4, H: 2, d: 1.4, a: 2 });
  near(h.angle, 11.523177, 'angle'); near(h.rear, 1.8077472, 'rear'); near(h.amax, 2.943, 'amax');
  for (let i = 0; i < runs; i++) {
    const v = { L: u(2, 8), H: u(1, 3) }; v.d = v.H * u(0.5, 0.95); const top = tankAcceleration({ ...v, a: 1e-6 }).amax; v.a = top * u(0.05, 0.99); const r = tankAcceleration(v);
    near((r.rear + r.front) / 2, v.d, 'volume'); near(tankAcceleration({ ...v, a: top }).rear, v.H, 'rear depth at amax');
    // The end forces must move the liquid: γ/2 (rear² - front²) = ρ L d a, per metre of width.
    near((9.81 / 2) * (r.rear ** 2 - r.front ** 2), v.L * v.d * v.a, 'force = mass × acceleration');
  }
  for (const bad of [{ L: 4, H: 2, d: 2, a: 1 }, { L: 4, H: 2, d: 1.4, a: 6 }, { L: 4, H: 2, d: 0.5, a: 1 }]) { let threw = false; try { tankAcceleration(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
