// Stage 3 checks for js/models/raisedBed.js.
import { raisedBed } from '../../js/models/raisedBed.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 m3/s, 4 m, 2 m: v 1.5; E 2.114679; yc = cbrt(9/9.81) = 0.971679; z = 0.657160
  const h = raisedBed({ Q: 12, b: 4, y: 2 });
  near(h.E, 2.114678899082569, 'E', 1e-05); near(h.yc, 0.9716827674320039, 'yc', 1e-05); near(h.z, 0.657154747934563, 'z', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(5, 40), b: u(3, 8), y: u(1.2, 3) }; let r; try { r = raisedBed(v); } catch { continue; }
    const vc = r.q / r.yc; near(vc * vc, 9.81 * r.yc, 'Froude number of 1 on the rise'); near(r.z + r.yc + (vc * vc) / 19.62, r.E, 'energy');
  }
  for (const bad of [{ Q: 40, b: 4, y: 1 }]) { let threw = false; try { raisedBed(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
