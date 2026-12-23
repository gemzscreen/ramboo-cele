// Stage 3 checks for js/models/chlorineTown.js.
import { chlorineTown } from '../../js/models/chlorineTown.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12000, 15000, 10 and 15 years, 150 L, 1.5, 2 mg/L, 65%: 19500; 4387.5; 8.775/0.65 = 13.5
  const h = chlorineTown({ P1: 12000, P2: 15000, n: 10, m: 15, q: 150, k: 1.5, c: 2, s: 65 });
  near(h.P, 19500, 'P', 1e-05); near(h.Q, 4387.5, 'Q', 1e-05); near(h.W, 13.5, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P1: u(5000, 20000), P2: u(21000, 30000), n: u(5, 15), m: u(5, 25), q: u(100, 250), k: u(1.2, 1.8), c: u(0.5, 4), s: u(30, 70) }; let r; try { r = chlorineTown(v); } catch { continue; }
    near((r.P - v.P1) / (v.n + v.m), (v.P2 - v.P1) / v.n, 'straight line'); near((r.W * 1e6 * v.s) / 100 / (r.P * v.q * v.k), v.c, 'dose');
  }
  for (const bad of [{ P1: 12000, P2: 11000, n: 10, m: 15, q: 150, k: 1.5, c: 2, s: 65 }]) { let threw = false; try { chlorineTown(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
