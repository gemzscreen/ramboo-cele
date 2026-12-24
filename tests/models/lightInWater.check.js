// Stage 3 checks for js/models/lightInWater.js.
import { lightInWater } from '../../js/models/lightInWater.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10% left at 5 m: 1% at 10 m; k = ln 10/5 = 0.4605170
  const h = lightInWater({ x1: 5, p1: 10, p2: 1 });
  near(h.k, 0.46051701859880917, 'k', 1e-05); near(h.x, 10, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { x1: u(1, 6), p1: u(20, 80), p2: u(1, 15) }; let r; try { r = lightInWater(v); } catch { continue; }
    near(100 * Math.exp(-r.k * r.x), v.p2, 'light at that depth');
  }
  for (const bad of [{ x1: 5, p1: 100, p2: 1 }]) { let threw = false; try { lightInWater(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
