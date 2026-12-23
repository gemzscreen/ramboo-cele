// Stage 3 checks for js/models/hillSlope.js.
import { hillSlope } from '../../js/models/hillSlope.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 800, 500, 60, 50: -0.15, -0.2; 25
  const h = hillSlope({ a: 800, b: 500, x: 60, y: 50 });
  near(h.zx, -0.15, 'zx', 1e-05); near(h.zy, -0.2, 'zy', 1e-05); near(h.G, 25, 'G', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(400, 1500), b: u(400, 1500), x: u(20, 120), y: u(20, 120) }; let r; try { r = hillSlope(v); } catch { continue; }
    const z = (x, y) => -(x * x) / v.a - (y * y) / v.b; let m = 0; for (let q = 0; q < 360; q += 0.1) { const c = Math.cos((q * Math.PI) / 180); const s = Math.sin((q * Math.PI) / 180); m = Math.max(m, (z(v.x + 1e-3 * c, v.y + 1e-3 * s) - z(v.x - 1e-3 * c, v.y - 1e-3 * s)) / 2e-3); } near(100 * m, r.G, 'all directions', 1e-5);
  }
  for (const bad of [{ a: 0, b: 500, x: 60, y: 50 }]) { let threw = false; try { hillSlope(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
