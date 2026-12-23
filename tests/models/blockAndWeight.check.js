// Stage 3 checks for js/models/blockAndWeight.js.
import { blockAndWeight } from '../../js/models/blockAndWeight.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 15 and 10 kg, 0.2: (98.1 - 29.43)/25 = 2.7468; T = 10(7.0632) = 70.632.
  const h = blockAndWeight({ m1: 15, m2: 10, mu: 0.2 }); near(h.a, 2.7468, 'a'); near(h.T, 70.632, 'T');
  for (let i = 0; i < runs; i++) { const v = { m1: u(5, 40), mu: u(0.05, 0.4) }; v.m2 = v.m1 * v.mu + u(2, 30); const r = blockAndWeight(v); near(r.T - r.friction, v.m1 * r.a, 'block'); const s = 3; near(v.m2 * 9.81 * s - r.friction * s, 0.5 * (v.m1 + v.m2) * 2 * r.a * s, 'work and energy'); }
  for (const bad of [{ m1: 50, m2: 5, mu: 0.4 }]) { let threw = false; try { blockAndWeight(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
