// Stage 3 checks for js/models/bargeSpeed.js.
import { bargeSpeed } from '../../js/models/bargeSpeed.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2000 and 1: cube root of 1000 = 10; 200 + 100
  const h = bargeSpeed({ a: 2000, b: 1 });
  near(h.v, 10, 'v', 1e-05); near(h.C, 300, 'C', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(1000, 9000), b: u(0.5, 5) }; let r; try { r = bargeSpeed(v); } catch { continue; }
    const c = (x) => v.a / x + v.b * x * x; if (c(r.v * 1.01) <= r.C || c(r.v * 0.99) <= r.C) failures.push('not the cheapest speed');
  }
  for (const bad of [{ a: 2000, b: 0 }]) { let threw = false; try { bargeSpeed(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
