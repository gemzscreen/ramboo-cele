// Stage 3 checks for js/models/orderSize.js.
import { orderSize } from '../../js/models/orderSize.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20000 bags, 900 and 10 pesos: Q = sqrt(3 600 000) = 1897.367; C = 18973.67
  const h = orderSize({ D: 20000, A: 900, H: 10 });
  near(h.Q, 1897.3665961010277, 'Q', 1e-05); near(h.C, 18973.665961010276, 'C', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(5000, 60000), A: u(300, 3000), H: u(5, 40) }; let r; try { r = orderSize(v); } catch { continue; }
    const c = (q) => (v.D * v.A) / q + (q * v.H) / 2; if (c(r.Q * 1.05) <= r.C || c(r.Q * 0.95) <= r.C) failures.push('not the least cost');
  }
  for (const bad of [{ D: 0, A: 900, H: 10 }]) { let threw = false; try { orderSize(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
