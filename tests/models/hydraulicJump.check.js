// Stage 3 checks for js/models/hydraulicJump.js.
import { hydraulicJump } from '../../js/models/hydraulicJump.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.3 m at 6 m/s: F1 = 6/sqrt(2.943) = 3.49750242; y2 = 0.15(sqrt(98.8603466) - 1) = 1.34142793; loss = 1.04142793³/(1.2(1.34142793)) = 0.701679
  const h = hydraulicJump({ y1: 0.3, v1: 6 });
  near(h.F1, 3.49750242, 'F1', 1e-05); near(h.y2, 1.341428, 'y2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { y1: u(0.1, 0.6), v1: u(3, 12) }; let r; try { r = hydraulicJump(v); } catch { continue; }
    near((9.81 * v.y1 ** 2) / 2 + r.q * v.v1, (9.81 * r.y2 ** 2) / 2 + r.q * r.v2, 'momentum'); near(v.y1 + v.v1 ** 2 / 19.62 - r.y2 - r.v2 ** 2 / 19.62, r.loss, 'energy'); if (!(r.F2 <= 1 + 1e-9)) failures.push('still fast after the jump');
  }
  for (const bad of [{ y1: 0.3, v1: 1 }]) { let threw = false; try { hydraulicJump(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
