// Stage 3 checks for js/models/hatchUnderAir.js.
import { hatchUnderAir } from '../../js/models/hatchUnderAir.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 kPa, 2 m, 1 x 1.2 m: q = 40 + 25.506 = 65.506; F = 78.6072; e = 1.1772/65.506 = 17.97087 mm; P = 78.6072(0.61797087)/1.2
  const h = hatchUnderAir({ p: 40, d: 2, b: 1, h: 1.2 });
  near(h.F, 78.6072, 'F', 1e-05); near(h.e, 17.970873, 'e', 1e-05); near(h.P, 40.4808, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p: u(5, 100), d: u(0.2, 5), b: u(0.5, 2), h: u(0.5, 2) }; let r; try { r = hatchUnderAir(v); } catch { continue; }
    const N = 2000; let F = 0; let M = 0; for (let k = 0; k < N; k++) { const y = ((k + 0.5) * v.h) / N; const f = ((v.p + 9.81 * (v.d + y)) * v.b * v.h) / N; F += f; M += f * y; } near(F, r.F, 'force by strips'); near(M / v.h, r.P, 'moment about the hinge', 1e-5); near(1000 * (M / F - v.h / 2), r.e, 'center of pressure', 1e-4);
  }
  for (const bad of [{ p: 40, d: 2, b: 0, h: 1.2 }]) { let threw = false; try { hatchUnderAir(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
