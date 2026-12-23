// Stage 3 checks for js/models/liftedTank.js.
import { liftedTank } from '../../js/models/liftedTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m, 2 m/s2, 10 degrees: 23.62; 15.62; 1.96961551/10.1572964 = 0.19391140
  const h = liftedTank({ h: 2, a: 2, th: 10 });
  near(h.up, 23.62, 'up', 1e-05); near(h.down, 15.62, 'down', 1e-05); near(h.tilt, 10.974109, 'tilt', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(1, 3), a: u(0.5, 5), th: u(3, 20) }; let r; try { r = liftedTank(v); } catch { continue; }
    near(r.up + r.down, 2 * 9.81 * v.h, 'the two add to twice the pressure at rest'); const s = (r.tilt * Math.PI) / 180; near(-Math.sin(s) * (9.81 + r.ay) + Math.cos(s) * r.ax, 0, 'no force along the surface', 1e-9);
  }
  for (const bad of [{ h: 2, a: 12, th: 10 }]) { let threw = false; try { liftedTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
