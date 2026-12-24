// Stage 3 checks for js/models/lakeClay.js.
import { lakeClay } from '../../js/models/lakeClay.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m, 17.8, 5 m, 2 m: 118.43; 118.43 - 78.48 = 39.95; 89 - 29.43 = 59.57
  const h = lakeClay({ d: 3, G: 17.8, z: 5, a: 2 });
  near(h.s, 118.43, 's', 1e-05); near(h.e, 39.95, 'e', 1e-05); near(h.e2, 59.57, 'e2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(1, 10), G: u(15, 21), z: u(3, 12), a: u(0.5, 2.5) }; let r; try { r = lakeClay(v); } catch { continue; }
    near(r.e, (v.G - 9.81) * v.z, 'buoyant weight'); near(r.e2 - r.e, 9.81 * v.a, 'rise by the lowering');
  }
  for (const bad of [{ d: 3, G: 17.8, z: 5, a: 6 }]) { let threw = false; try { lakeClay(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
