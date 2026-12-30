// Stage 3 checks for js/models/bagStack.js.
import { bagStack } from '../../js/models/bagStack.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 7.2 kPa, 1.2 by 1.2 m, 5 bags: 10.368 kN = 1056.88 kg; 1031.88/200 = 5.15940: 5
  const h = bagStack({ q: 7.2, a: 1.2, b: 1.2, m: 5 });
  near(h.L, 10.368, 'L', 1e-05); near(h.N, 5, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { q: u(4, 15), a: u(1, 1.6), b: u(1, 1.6), m: u(4, 8) }; let r; try { r = bagStack(v); } catch { continue; }
    if (0.00981 * (25 + 40 * v.m * r.N) > r.L * (1 + 1e-9) || 0.00981 * (25 + 40 * v.m * (r.N + 1)) <= r.L) failures.push('wrong number of layers');
  }
  for (const bad of [{ q: 0, a: 1.2, b: 1.2, m: 5 }]) { let threw = false; try { bagStack(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
