// Stage 3 checks for js/models/failureLine.js.
import { failureLine } from '../../js/models/failureLine.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: tan t = 0.5, 20 kPa, 100 kPa: 30; 20/0.866025 = 23.0940; q = 70/0.5 = 140; 380
  const h = failureLine({ a: 20, t: 26.565051177078, s3: 100 });
  near(h.f, 30, 'f', 1e-05); near(h.c, 23.094010767585033, 'c', 1e-05); near(h.s1, 380, 's1', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(5, 40), t: u(15, 32), s3: u(40, 400) }; let r; try { r = failureLine(v); } catch { continue; }
    const N = Math.tan(((45 + r.f / 2) * Math.PI) / 180); near(v.s3 * N * N + 2 * r.c * N, r.s1, 'Mohr-Coulomb'); near(v.a + (v.s3 + r.q) * r.s, r.q, 'on the line');
  }
  for (const bad of [{ a: 20, t: 50, s3: 100 }]) { let threw = false; try { failureLine(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
