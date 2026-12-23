// Stage 3 checks for js/models/billboardWind.js.
import { billboardWind } from '../../js/models/billboardWind.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 by 4 m, 5 m up, 2 kPa, 1.5, 250 MPa: 81.6; 40.8(7) = 285.6; 285600/225 = 1269.33333
  const h = billboardWind({ b: 8, h: 4, c: 5, q: 2, Cf: 1.5, Fy: 250 });
  near(h.F, 81.6, 'F', 1e-05); near(h.M, 285.6, 'M', 1e-05); near(h.Z, 1269.33333, 'Z', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(4, 14), h: u(2, 6), c: u(2, 8), q: u(1, 3), Cf: u(1.2, 1.9), Fy: 248 }; let r; try { r = billboardWind(v); } catch { continue; }
    let M = 0; let F = 0; const N = 400; for (let j = 0; j < N; j++) { const z = v.c + ((j + 0.5) * v.h) / N; const f = (0.85 * v.q * v.Cf * v.b * v.h) / N; F += f; M += f * z; } near(F, r.F, 'strips'); near(M / 2, r.M, 'moment of the strips'); near((0.9 * v.Fy * r.Z) / 1000, r.M, 'post');
  }
  for (const bad of [{ b: 8, h: 4, c: 5, q: 0, Cf: 1.5, Fy: 250 }]) { let threw = false; try { billboardWind(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
