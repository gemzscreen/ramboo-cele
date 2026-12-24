// Stage 3 checks for js/models/newtonPair.js.
import { newtonPair } from '../../js/models/newtonPair.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5, 12 from (5, 3): e = -9, -3, det 32: x = 5 + (-45 + 18)/32, y = 3 + (-30 + 27)/32
  const h = newtonPair({ c: 5, S: 12, x0: 5, y0: 3 });
  near(h.x, 4.15625, 'x', 1e-05); near(h.y, 2.90625, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { c: u(35, 50), S: u(300, 500), x0: u(30, 45), y0: u(8, 25) }; let r; try { r = newtonPair(v); } catch { continue; }
    const [p, q] = [r.x - v.x0, r.y - v.y0]; near(2 * v.x0 * p + 2 * v.y0 * q, r.e1, 'first line', 1e-6, 1); near(v.y0 * p + v.x0 * q, r.e2, 'second line', 1e-6, 1);
  }
  for (const bad of [{ c: 5, S: 12, x0: 4, y0: 4 }]) { let threw = false; try { newtonPair(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
