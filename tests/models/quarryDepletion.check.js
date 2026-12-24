// Stage 3 checks for js/models/quarryDepletion.js.
import { quarryDepletion } from '../../js/models/quarryDepletion.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 million; 1000, 100; 450, 90: 5; 45; 9
  const h = quarryDepletion({ C: 50, R1: 1000, q1: 100, R2: 450, q2: 90 });
  near(h.d1, 5, 'd1', 1e-05); near(h.B, 45, 'B', 1e-05); near(h.d2, 9, 'd2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(10, 90), R1: u(500, 2000), q1: u(40, 200), R2: u(300, 1500), q2: u(40, 250) }; let r; try { r = quarryDepletion(v); } catch { continue; }
    near(r.d1 + (r.d2 * v.R2) / v.q2, v.C, 'the whole cost is used up with the last tonne');
  }
  for (const bad of [{ C: 50, R1: 100, q1: 100, R2: 450, q2: 90 }]) { let threw = false; try { quarryDepletion(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
