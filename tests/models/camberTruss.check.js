// Stage 3 checks for js/models/camberTruss.js.
import { camberTruss } from '../../js/models/camberTruss.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 and 3 m: 5 m; 90(5/6) = 75; 2(5/6)6 = 10; 5(0.25 + 0.266667 + 0.225) = 3.70833
  const h = camberTruss({ a: 4, h: 3, e: 6, P: 90, At: 2500, Ab: 1200 });
  near(h.N, 75, 'N', 1e-05); near(h.u, 10, 'u', 1e-05); near(h.y, 3.708333333333333, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(3, 7), h: u(1.5, 4), e: u(2, 12), P: u(30, 200), At: u(1500, 6000), Ab: u(800, 3000) }; let r; try { r = camberTruss(v); } catch { continue; }
    const U = (2 * r.N ** 2 * r.c) / v.At + (2 * r.H ** 2 * v.a) / v.Ab + (v.P ** 2 * v.h) / v.Ab; near((v.P * r.y) / 5, U, 'work of the load'); near(2 * r.N * (v.h / r.c), v.P, 'top joint');
  }
  for (const bad of [{ a: 4, h: 0, e: 6, P: 90, At: 2500, Ab: 1200 }]) { let threw = false; try { camberTruss(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
