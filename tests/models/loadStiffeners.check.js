// Stage 3 checks for js/models/loadStiffeners.js.
import { loadStiffeners } from '../../js/models/loadStiffeners.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 150 x 12, web 10, 1000 mm: 334.8(3000)/1000 = 1004.4; 3600 + 2500 = 6100; sqrt(310^3/6100) = 69.8839; 223.2(6.1) = 1361.52
  const h = loadStiffeners({ b: 150, t: 12, w: 10, h: 1000 });
  near(h.B, 1004.4, 'B', 1e-05); near(h.r, 69.88397879201841, 'r', 1e-05); near(h.P, 1361.52, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(100, 200), t: u(10, 20), w: u(8, 14), h: u(500, 900) }; let r; try { r = loadStiffeners(v); } catch { continue; }
    near(r.A * r.r ** 2 * 12, v.t * (2 * v.b + v.w) ** 3, 'moment of inertia'); near(r.P / r.A, 0.2232, 'yield stress');
  }
  for (const bad of [{ b: 20, t: 12, w: 10, h: 1000 }]) { let threw = false; try { loadStiffeners(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
