// Stage 3 checks for js/models/fireReserve.js.
import { fireReserve } from '../../js/models/fireReserve.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 25 thousand, 4 h, 200 L: Q = 3.86(5)(0.95) = 18.335; V = 4400.4; 5000 m3; 104.16667 + 305.58333
  const h = fireReserve({ P: 25, h: 4, u: 200 });
  near(h.Q, 18.335, 'Q', 1e-05); near(h.V, 4400.4, 'V', 1e-05); near(h.main, 409.75, 'main', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(5, 150), h: u(2, 10), u: u(100, 300) }; let r; try { r = fireReserve(v); } catch { continue; }
    near((r.V / v.h) * (1000 / 3600) + (v.P * 1000 * v.u * 1.8) / 86400, r.main, 'flows'); near(3.86 * Math.sqrt(v.P) - 0.0386 * v.P, r.Q, 'formula');
  }
  for (const bad of [{ P: 0, h: 4, u: 200 }]) { let threw = false; try { fireReserve(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
