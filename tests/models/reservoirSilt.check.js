// Stage 3 checks for js/models/reservoirSilt.js.
import { reservoirSilt } from '../../js/models/reservoirSilt.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 km^2 of 1000 t: 100 000 t; 90 percent: 90 000 t at 1.2: 75 000 m^3; 3 million: 40 years; 20 years: 1.5 of 30: 5 percent
  const h = reservoirSilt({ A: 100, s: 1000, e: 90, d: 1200, Vd: 3, Vt: 30, n: 20 });
  near(h.V, 75, 'V', 1e-05); near(h.Y, 40, 'Y', 1e-05); near(h.p, 5, 'p', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(50, 400), s: u(300, 2000), e: u(70, 95), d: u(900, 1300), Vd: u(2, 10), Vt: u(20, 80), n: u(10, 50) }; let r; try { r = reservoirSilt(v); } catch { continue; }
    near(r.V * v.d, (v.A * v.s * v.e) / 100, 'mass'); near(reservoirSilt({ ...v, n: r.Y }).p, (100 * v.Vd) / v.Vt, 'share of the dead storage');
  }
  for (const bad of [{ A: 100, s: 1000, e: 120, d: 1200, Vd: 3, Vt: 30, n: 20 }]) { let threw = false; try { reservoirSilt(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
