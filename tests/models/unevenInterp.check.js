// Stage 3 checks for js/models/unevenInterp.js.
import { unevenInterp } from '../../js/models/unevenInterp.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40, 36, 22: -13.3333 + 36 + 7.3333 = 30
  const h = unevenInterp({ y1: 40, y2: 36, y3: 22 });
  near(h.y, 30, 'y', 1e-05); near(h.linear, 29, 'linear', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { y1: u(35, 50), y2: u(30, 45), y3: u(10, 30) }; let r; try { r = unevenInterp(v); } catch { continue; }
    // Newton's divided differences give the same polynomial.
    const d1 = (v.y2 - v.y1) / 10; const d2 = (v.y3 - v.y2) / 20; near(v.y1 + 20 * d1 + 200 * ((d2 - d1) / 30), r.y, 'divided differences');
  }
  for (const bad of [{ y1: 40, y2: 0, y3: 22 }]) { let threw = false; try { unevenInterp(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
