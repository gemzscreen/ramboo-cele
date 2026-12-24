// Stage 3 checks for js/models/trapezoidCanal.js.
import { trapezoidCanal } from '../../js/models/trapezoidCanal.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m, 1.2 m, 1.5, 0.0009, 0.015: A 5.76, P 7.326661, R 0.786170; v = 2(0.786170^(2/3))
  const h = trapezoidCanal({ b: 3, y: 1.2, z: 1.5, S: 0.0009, n: 0.015 });
  near(h.R, 0.7861697958855035, 'R', 1e-05); near(h.v, 1.7036258922547411, 'v', 1e-05); near(h.Fr, 0.5822378765724251, 'Fr', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(1, 6), y: u(0.4, 3), z: u(0.5, 3), S: u(0.0002, 0.003), n: u(0.012, 0.035) }; let r; try { r = trapezoidCanal(v); } catch { continue; }
    near(((r.v * v.n) / Math.sqrt(v.S)) ** 1.5, r.R, 'Manning backwards'); const d = 1e-5; const A2 = (v.b + v.z * (v.y + d)) * (v.y + d); near((A2 - r.A) / d, r.T, 'width of the surface', 1e-4);
  }
  for (const bad of [{ b: 3, y: 0, z: 1.5, S: 0.0009, n: 0.015 }]) { let threw = false; try { trapezoidCanal(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
