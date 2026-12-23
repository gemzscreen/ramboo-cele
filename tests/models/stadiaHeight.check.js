// Stage 3 checks for js/models/stadiaHeight.js.
import { stadiaHeight } from '../../js/models/stadiaHeight.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.5 m, 1.2 m, 8 degrees, 1.8 m: 60(0.275637356) = 16.5382413; less 0.3
  const h = stadiaHeight({ i: 1.5, s: 1.2, a: 8, R: 1.8 });
  near(h.V, 16.5382413, 'V', 1e-05); near(h.d, 16.2382413, 'd', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { i: u(1.3, 1.7), s: u(0.5, 2), a: u(3, 15), R: u(1, 3) }; let r; try { r = stadiaHeight(v); } catch { continue; }
    near(r.H * Math.tan((v.a * Math.PI) / 180), r.V, 'vertical leg from the horizontal distance');
  }
  for (const bad of [{ i: 1.5, s: 1.2, a: 60, R: 1.8 }]) { let threw = false; try { stadiaHeight(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
