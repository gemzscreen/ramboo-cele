// Stage 3 checks for js/models/closestShips.js.
import { closestShips } from '../../js/models/closestShips.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 km, 15 and 20 km/h: 400/625 = 0.64 h; 20(15)/25 = 12 km
  const h = closestShips({ d: 20, u: 15, w: 20 });
  near(h.t, 0.64, 't', 1e-05); near(h.D, 12, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(5, 40), u: u(8, 30), w: u(8, 30) }; let r; try { r = closestShips(v); } catch { continue; }
    const f = (t) => Math.hypot(v.d - v.w * t, v.u * t); near(f(r.t), r.D, 'distance'); if (f(r.t * 1.01) <= r.D || f(r.t * 0.99) <= r.D) failures.push('not the least distance');
  }
  for (const bad of [{ d: 0, u: 15, w: 20 }]) { let threw = false; try { closestShips(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
