// Stage 3 checks for js/models/tangentOffset.js.
import { tangentOffset } from '../../js/models/tangentOffset.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 250 and 70: 250 - 240 = 10; 9.8
  const h = tangentOffset({ R: 250, x: 70 });
  near(h.y, 10, 'y', 1e-6); near(h.half, 9.8, 'half', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { R: u(100, 600), x: u(10, 90) }; let r; try { r = tangentOffset(v); } catch { continue; }
    near(v.x ** 2 + (v.R - r.y) ** 2, v.R ** 2, 'on the circle'); near(v.R * (1 - Math.cos(r.arc / v.R)), r.y, 'from the arc');
  }
  for (const bad of [{ R: 50, x: 70 }]) { let threw = false; try { tangentOffset(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
