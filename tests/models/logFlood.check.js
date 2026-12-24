// Stage 3 checks for js/models/logFlood.js.
import { logFlood } from '../../js/models/logFlood.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: mean 2, sd 0.25, z = 2: 10^2.5 = 316.2278
  const h = logFlood({ a: 2, s: 0.25, z: 2 });
  near(h.Q, 316.22776601683796, 'Q', 1e-05); near(h.m, 100, 'm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(1.5, 3), s: u(0.1, 0.35), z: u(1, 2.5) }; let r; try { r = logFlood(v); } catch { continue; }
    near((Math.log10(r.Q) - v.a) / v.s, v.z, 'back to z'); near(r.Q / r.m, 10 ** (v.z * v.s), 'ratio');
  }
  for (const bad of [{ a: 2, s: 0, z: 2 }]) { let threw = false; try { logFlood(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
