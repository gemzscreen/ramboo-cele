// Stage 3 checks for js/models/swingFall.js.
import { swingFall } from '../../js/models/swingFall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 up and 3 aside: 5 m; 1 m; sqrt 19.62
  const h = swingFall({ h: 4, x: 3 });
  near(h.y, 1, 'y', 1e-05); near(h.v, 4.4294469180700204, 'v', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(1.5, 8), x: u(1, 6) }; let r; try { r = swingFall(v); } catch { continue; }
    near((r.v * r.v) / 2, 9.81 * r.y, 'energy'); near((r.L - r.y) ** 2 + v.x ** 2, r.L ** 2, 'right triangle');
  }
  for (const bad of [{ h: 0, x: 3 }]) { let threw = false; try { swingFall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
