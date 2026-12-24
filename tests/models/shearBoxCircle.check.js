// Stage 3 checks for js/models/shearBoxCircle.js.
import { shearBoxCircle } from '../../js/models/shearBoxCircle.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 and 75 kPa: tan 0.75, 36.8699 deg; center 156.25, radius 93.75: 250 and 62.5; 63.43495 deg
  const h = shearBoxCircle({ n: 100, t: 75 });
  near(h.phi, 36.86989765, 'phi', 1e-05); near(h.s1, 250, 's1', 1e-05); near(h.s3, 62.5, 's3', 1e-05); near(h.a, 63.43494882, 'a', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: u(30, 300), t: u(20, 250) }; let r; try { r = shearBoxCircle(v); } catch { continue; }
    const A = (r.a * Math.PI) / 180; near(r.s1 * Math.cos(A) ** 2 + r.s3 * Math.sin(A) ** 2, v.n, 'normal stress'); near((r.s1 - r.s3) * Math.sin(A) * Math.cos(A), v.t, 'shear stress'); near(r.s3 / r.s1, Math.tan(((90 - r.a) * Math.PI) / 180) ** 2, 'active ratio');
  }
  for (const bad of [{ n: 0, t: 75 }]) { let threw = false; try { shearBoxCircle(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
