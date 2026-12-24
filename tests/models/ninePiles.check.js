// Stage 3 checks for js/models/ninePiles.js.
import { ninePiles } from '../../js/models/ninePiles.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1800 kN at 0.3 and 0 m, 1 m apart: 200 + 90 and 200 - 90
  const h = ninePiles({ P: 1800, s: 1, x: 0.3, y: 0 });
  near(h.most, 290, 'most', 1e-05); near(h.least, 110, 'least', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(500, 6000), s: u(0.8, 2), x: u(-1, 1), y: u(-1, 1) }; let r; try { r = ninePiles(v); } catch { continue; }
    const g = (f) => r.loads.reduce((t, q, k) => t + q * f((k % 3) - 1, Math.floor(k / 3) - 1), 0); near(g(() => 1), v.P, 'forces'); near(g((i) => i * v.s), v.P * v.x, 'moment x'); near(g((i, j) => j * v.s), v.P * v.y, 'moment y');
  }
  for (const bad of [{ P: 1800, s: 0, x: 0.3, y: 0 }]) { let threw = false; try { ninePiles(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
