// Stage 3 checks for js/models/crestBoards.js.
import { crestBoards } from '../../js/models/crestBoards.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.2 m, 1.5 m, 6 kN m: 10.5948; 4.23792; (6 - 4.23792)/10.5948 = 0.166316
  const h = crestBoards({ y: 1.2, s: 1.5, M: 6 });
  near(h.F, 10.5948, 'F', 1e-05); near(h.m, 4.23792, 'm', 1e-05); near(h.x, 0.16631555102503118, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { y: u(0.5, 1.5), s: u(0.5, 2.5), M: u(1, 20) }; let r; try { r = crestBoards(v); } catch { continue; }
    let q = 0; const n = 1000; for (let i = 0; i < n; i++) { const z = ((i + 0.5) * v.y) / n; q += 9.81 * v.s * (v.y - z + r.x) * z * (v.y / n); } near(q, v.M, 'moment with the higher water', 1e-5);
  }
  for (const bad of [{ y: 1.2, s: 1.5, M: 3 }]) { let threw = false; try { crestBoards(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
