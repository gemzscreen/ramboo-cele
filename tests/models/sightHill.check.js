// Stage 3 checks for js/models/sightHill.js.
import { sightHill } from '../../js/models/sightHill.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 320 and 410 m, 6 and 9 km: 356; 3.645; over 340: 12.355
  const h = sightHill({ a: 320, b: 410, h: 340, d1: 6, d2: 9 });
  near(h.z, 356, 'z', 1e-05); near(h.u, 3.645, 'u', 1e-05); near(h.c, 12.355, 'c', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(100, 900), b: u(100, 900), h: u(50, 300), d1: u(3, 20), d2: u(3, 20) }; let r; try { r = sightHill(v); } catch { continue; }
    near(0.0675 * ((v.d1 + v.d2) ** 2 - v.d1 ** 2 - v.d2 ** 2) / 2, r.u, 'drop between two points'); near((r.z - v.a) / v.d1, (v.b - r.z) / v.d2, 'one slope');
  }
  for (const bad of [{ a: 320, b: 410, h: 340, d1: 0, d2: 9 }]) { let threw = false; try { sightHill(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
