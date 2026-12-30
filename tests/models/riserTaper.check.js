// Stage 3 checks for js/models/riserTaper.js.
import { riserTaper } from '../../js/models/riserTaper.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 L/s, 200 and 150 mm, 3 m, 90 kPa, 0.1: 1.90986; 3.39531; 90 - 29.43 = 60.57; 0.587564 m less; 60.57 - 3.94027 - 0.576405 = 56.0533
  const h = riserTaper({ Q: 60, D: 200, d: 150, z: 3, p: 90, K: 0.1 });
  near(h.v, 3.3953054526271003, 'v', 1e-05); near(h.P, 56.053326791410456, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(10, 120), D: u(180, 400), d: u(100, 170), z: u(1, 8), p: u(100, 400), K: u(0.02, 0.3) }; let r; try { r = riserTaper(v); } catch { continue; }
    near(v.p / 9.81 + r.V ** 2 / 19.62, r.P / 9.81 + r.v ** 2 / 19.62 + v.z + r.l, 'energy'); near(r.v * v.d ** 2, r.V * v.D ** 2, 'continuity');
  }
  for (const bad of [{ Q: 60, D: 200, d: 250, z: 3, p: 90, K: 0.1 }]) { let threw = false; try { riserTaper(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
