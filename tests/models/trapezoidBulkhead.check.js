// Stage 3 checks for js/models/trapezoidBulkhead.js.
import { trapezoidBulkhead } from '../../js/models/trapezoidBulkhead.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5 m, 2 m, 1.5 m: 9.81(2.25)(9)/6 = 33.1088; 1.5(11)/18 = 0.916667; 20.2331
  const h = trapezoidBulkhead({ a: 5, b: 2, h: 1.5 });
  near(h.F, 33.10875, 'F', 1e-05); near(h.z, 0.9166666666666666, 'z', 1e-05); near(h.B, 20.233125, 'B', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(3, 8), b: u(1, 3), h: u(1, 4) }; let r; try { r = trapezoidBulkhead(v); } catch { continue; }
    let F = 0; let M = 0; for (let i = 0; i < 2000; i++) { const y = ((i + 0.5) * v.h) / 2000; const f = 9.81 * y * (v.a + ((v.b - v.a) * y) / v.h) * (v.h / 2000); F += f; M += f * y; } near(F, r.F, 'force by strips', 1e-5); near(M / F, r.z, 'depth by strips', 1e-5); near(9.81 * r.c * r.A, r.F, 'center of area');
  }
  for (const bad of [{ a: 2, b: 5, h: 1.5 }]) { let threw = false; try { trapezoidBulkhead(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
