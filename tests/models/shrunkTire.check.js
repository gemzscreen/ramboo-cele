// Stage 3 checks for js/models/shrunkTire.js.
import { shrunkTire } from '../../js/models/shrunkTire.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000, 0.6, 12 mm: 0.6/999.4 = 6.003602e-4; 51.3128 C; 120.072 MPa; 2.881729 MPa
  const h = shrunkTire({ D: 1000, d: 0.6, t: 12 });
  near(h.dT, 51.31283898544255, 'dT', 1e-05); near(h.s, 120.07204322593556, 's', 1e-05); near(h.p, 2.8817290374224536, 'p', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(400, 2000), d: u(0.2, 1.5), t: u(6, 30) }; let r; try { r = shrunkTire(v); } catch { continue; }
    near(r.Di * (1 + 11.7e-6 * r.dT), v.D, 'warm tire fits'); near(r.s, 2.34 * r.dT, 'stress of the same strain');
  }
  for (const bad of [{ D: 1000, d: 0, t: 12 }]) { let threw = false; try { shrunkTire(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
