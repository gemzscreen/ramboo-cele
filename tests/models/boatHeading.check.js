// Stage 3 checks for js/models/boatHeading.js.
import { boatHeading } from '../../js/models/boatHeading.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m/s, 1.5 m/s, 200 m, 30 deg: u 3.464102; t 57.73503; drift (1.5 - 2) t = -28.86751; asin 0.375 = 22.02431
  const h = boatHeading({ v: 4, c: 1.5, B: 200, q: 30 });
  near(h.t, 57.735026918962575, 't', 1e-05); near(h.d, -28.867513459481287, 'd', 1e-05); near(h.best, 22.024312837042164, 'best', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { v: u(2, 6), c: u(0.5, 4), B: u(100, 300), q: u(-30, 60) }; let r; try { r = boatHeading(v); } catch { continue; }
    near(Math.hypot(v.B, r.d), r.s * r.t, 'path'); if (r.best !== null) near(boatHeading({ ...v, q: r.best }).d, 0, 'straight across', 1e-6); if (boatHeading({ ...v, q: 0 }).t > r.t + 1e-9) failures.push('straight ahead is the fastest');
  }
  for (const bad of [{ v: 4, c: 1.5, B: 200, q: 90 }]) { let threw = false; try { boatHeading(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
