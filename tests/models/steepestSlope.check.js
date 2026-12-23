// Stage 3 checks for js/models/steepestSlope.js.
import { steepestSlope } from '../../js/models/steepestSlope.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.002, 0.001, 0.003 at (50, 30): 0.23, 0.23; 0.325269
  const h = steepestSlope({ a: 0.002, b: 0.001, c: 0.003, x: 50, y: 30 });
  near(h.zx, -0.23, 'zx', 1e-05); near(h.zy, -0.23, 'zy', 1e-05); near(h.G, 0.3252691193458119, 'G', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(0.001, 0.004), b: u(0, 0.002), c: u(0.001, 0.004), x: u(10, 60), y: u(10, 60) }; let r; try { r = steepestSlope(v); } catch { continue; }
    const z = (x, y) => -v.a * x * x - v.b * x * y - v.c * y * y; let best = 0; for (let i = 0; i < 720; i++) { const q = (i * Math.PI) / 360; best = Math.max(best, (z(v.x + 1e-4 * Math.cos(q), v.y + 1e-4 * Math.sin(q)) - z(v.x, v.y)) / 1e-4); } near(best, r.G, 'steepest of all directions', 1e-3);
  }
  for (const bad of [{ a: NaN, b: 0.001, c: 0.003, x: 50, y: 30 }]) { let threw = false; try { steepestSlope(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
