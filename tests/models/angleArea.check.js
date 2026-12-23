// Stage 3 checks for js/models/angleArea.js.
import { angleArea } from '../../js/models/angleArea.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 150 x 100 x 20: 3000 and 1600; 126 000/4600 = 27.3913; 241 000/4600 = 52.3913; 5.625 + 1.533459 + 0.053333 + 2.875236
  const h = angleArea({ a: 150, b: 100, t: 20 });
  near(h.x, 27.3913043, 'x', 1e-05); near(h.y, 52.3913043, 'y', 1e-05); near(h.Ix, 10.087029, 'Ix', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(100, 300), b: u(80, 250), t: u(10, 40) }; let r; try { r = angleArea(v); } catch { continue; }
    // The box less the missing corner.
    const m = (v.a - v.t) * (v.b - v.t); const A = v.a * v.b - m; near(A, r.A, 'area'); near((v.a * v.b * v.b / 2 - m * (v.t + v.b) / 2) / A, r.x, 'x'); const y = (v.a * v.b * v.a / 2 - m * (v.t + v.a) / 2) / A; near(y, r.y, 'y'); near((v.b * v.a ** 3 / 3 - (v.b - v.t) * (v.a ** 3 - v.t ** 3) / 3 - A * y * y) / 1e6, r.Ix, 'inertia');
  }
  for (const bad of [{ a: 20, b: 100, t: 20 }]) { let threw = false; try { angleArea(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
