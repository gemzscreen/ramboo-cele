// Stage 3 checks for js/models/stoneBlanket.js.
import { stoneBlanket } from '../../js/models/stoneBlanket.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 m, 3 m high, 0.5 m, 4 to 3 (z = 4/3): 5 m; 250 m3; 40% voids and 2.6: 390 t
  const h = stoneBlanket({ L: 100, H: 3, t: 0.5, z: 4 / 3, n: 40, G: 2.6 });
  near(h.l, 5, 'l', 1e-05); near(h.V, 250, 'V', 1e-05); near(h.W, 390, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(20, 300), H: u(2, 6), t: u(0.3, 1), z: u(1.5, 3), n: u(30, 45), G: u(2.5, 2.8) }; let r; try { r = stoneBlanket(v); } catch { continue; }
    near(r.V / (v.L * v.t * Math.sin(Math.atan(1 / v.z))) , v.H / Math.sin(Math.atan(1 / v.z)) ** 2, 'height from the slope');
  }
  for (const bad of [{ L: 100, H: 3, t: 0.5, z: 2, n: 100, G: 2.6 }]) { let threw = false; try { stoneBlanket(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
