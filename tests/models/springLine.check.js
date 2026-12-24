// Stage 3 checks for js/models/springLine.js.
import { springLine } from '../../js/models/springLine.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1, 2, 3 mm with 2, 5, 6 N: 30/14 = 2.142857; ordinary (90 - 78)/(42 - 36) = 2
  const h = springLine({ x1: 1, x2: 2, x3: 3, y1: 2, y2: 5, y3: 6 });
  near(h.k, 2.142857142857143, 'k', 1e-05); near(h.o, 2, 'o', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { x1: u(5, 15), x2: u(20, 30), x3: u(40, 60), y1: u(20, 40), y2: u(50, 90), y3: u(100, 180) }; let r; try { r = springLine(v); } catch { continue; }
    const e = (k) => (v.y1 - k * v.x1) ** 2 + (v.y2 - k * v.x2) ** 2 + (v.y3 - k * v.x3) ** 2; if (e(r.k) > e(1.01 * r.k) || e(r.k) > e(0.99 * r.k)) failures.push('least squares');
  }
  for (const bad of [{ x1: 3, x2: 2, x3: 3, y1: 2, y2: 5, y3: 6 }]) { let threw = false; try { springLine(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
