// Stage 3 checks for js/models/brakedTruck.js.
import { brakedTruck } from '../../js/models/brakedTruck.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 t: 98.1; 2.4/4: 58.86; 2.32/4: 56.898; 9.81(0.6)(2.4)/4.72
  const h = brakedTruck({ m: 10, b: 4, c: 1.6, h: 1.2, u: 0.6 });
  near(h.Rr, 58.86, 'Rr', 1e-05); near(h.Nf, 56.898, 'Nf', 1e-05); near(h.a, 2.9928813559322034, 'a', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(5, 25), b: u(3, 6), c: u(1, 2.2), h: u(0.8, 1.8), u: u(0.3, 0.8) }; let r; try { r = brakedTruck(v); } catch { continue; }
    near(r.Rr + r.Rf, r.W, 'weight'); near(v.m * r.a, v.u * r.Nr, 'force on the rear wheels'); const F = v.m * r.a; near((r.W - r.Nr) * (v.b - v.c), r.Nr * v.c + F * v.h, 'moments about the center of gravity'); near(r.Nf * (v.b - v.c) - (r.W - r.Nf) * v.c, v.u * r.W * v.h, 'all wheels');
  }
  for (const bad of [{ m: 10, b: 4, c: 3.9, h: 1.2, u: 0.6 }]) { let threw = false; try { brakedTruck(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
