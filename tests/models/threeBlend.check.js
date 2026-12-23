// Stage 3 checks for js/models/threeBlend.js.
import { threeBlend } from '../../js/models/threeBlend.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50, 40, 50, 14: D = 1800 - 475 = 1325; B = 100(1800 - 1330)/1325; C = 100(630 - 225)/1325
  const h = threeBlend({ p: 50, q: 40, P1: 50, P2: 14 });
  near(h.A, 33.9622642, 'A', 1e-05); near(h.B, 35.4716981, 'B', 1e-05); near(h.C, 30.5660377, 'C', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p: u(35, 65), q: u(25, 60), P1: u(40, 65), P2: u(8, 20) }; let r; try { r = threeBlend(v); } catch { continue; }
    near(0.05 * r.A + (v.p * r.B) / 100 + r.C, v.P1, '4.75 mm sieve'); near(0.05 * r.B + (v.q * r.C) / 100, v.P2, '0.30 mm sieve');
  }
  for (const bad of [{ p: 50, q: 40, P1: 50, P2: 60 }]) { let threw = false; try { threeBlend(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
