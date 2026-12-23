// Stage 3 checks for js/models/pipeGrade.js.
import { pipeGrade } from '../../js/models/pipeGrade.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 52.4 + 1.625 = 54.025; 49.85 - 0.2 = 49.65; 4.375
  const h = pipeGrade({ BM: 52.4, bs: 1.625, E: 49.85, s: 0.5, d: 40 });
  near(h.HI, 54.025, 'HI', 1e-05); near(h.inv, 49.65, 'inv', 1e-05); near(h.rod, 4.375, 'rod', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { BM: u(50, 55), bs: u(1, 2), E: u(45, 50), s: u(0.3, 2), d: u(10, 60) }; let r; try { r = pipeGrade(v); } catch { continue; }
    near(pipeGrade({ ...v, d: 2 * v.d }).rod - r.rod, (v.s * v.d) / 100, 'the reading grows with the fall');
  }
  for (const bad of [{ BM: 5, bs: 1, E: 49.85, s: 0.5, d: 40 }]) { let threw = false; try { pipeGrade(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
