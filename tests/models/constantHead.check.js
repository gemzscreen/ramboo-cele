// Stage 3 checks for js/models/constantHead.js.
import { constantHead } from '../../js/models/constantHead.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 x 200 mm, 300 mm, 500 cm3 in 120 s, 40%: A 7853.98163; v 0.530516477; i 1.5; k 0.353677651; vs 1.32629119; 1.66(0.6)(200) = 199.2
  const h = constantHead({ d: 100, L: 200, h: 300, V: 500, t: 120, n: 40 });
  near(h.k, 0.353677651, 'k', 1e-05); near(h.vs, 1.32629119, 'vs', 1e-05); near(h.hc, 199.2, 'hc', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(60, 120), L: u(100, 300), h: u(100, 500), V: u(200, 900), t: u(60, 300), n: u(30, 48) }; let r; try { r = constantHead(v); } catch { continue; }
    near((r.k * r.i * r.A * v.t) / 1000, v.V, 'water collected'); const e = v.n / (100 - v.n); near(r.hc / v.L, 1.66 / (1 + e), 'critical gradient from the void ratio');
  }
  for (const bad of [{ d: 100, L: 200, h: 300, V: 500, t: 120, n: 70 }]) { let threw = false; try { constantHead(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
