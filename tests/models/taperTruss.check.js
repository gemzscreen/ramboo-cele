// Stage 3 checks for js/models/taperTruss.js.
import { taperTruss } from '../../js/models/taperTruss.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 kN, 4 m, 3 m and 4 m: 100; 120(sqrt 17/4) = 123.693; (120 - 100)(5/4) = 25
  const h = taperTruss({ P: 30, p: 4, h1: 3, h2: 4 });
  near(h.B, 100, 'B', 1e-05); near(h.T, 123.69316876852982, 'T', 1e-05); near(h.D, 25, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(10, 90), p: u(3, 7), h1: u(3, 6), h2: u(6, 8) }; let r; try { r = taperTruss(v); } catch { continue; }
    near((r.D * v.h1) / r.d + (r.T * (v.h2 - v.h1)) / r.c, 1.5 * v.P, 'panel shear');
  }
  for (const bad of [{ P: 30, p: 4, h1: 4, h2: 3 }]) { let threw = false; try { taperTruss(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
