// Stage 3 checks for js/models/oneWaySlab.js.
import { oneWaySlab } from '../../js/models/oneWaySlab.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m, 150 mm, 1.5 and 4.8 kPa, 12 mm, 21 MPa: 1.2(5.1) + 7.68 = 13.8; 15.525; d 124, Rn 1.121878; 0.0425(1 - 0.9350395)(124 000) = 342.342; 113.0973/0.342342 = 330.364
  const h = oneWaySlab({ L: 3, h: 150, s: 1.5, q: 4.8, db: 12, fc: 21 });
  near(h.Mu, 15.525, 'Mu', 3e-5); near(h.As, 342.342, 'As', 3e-5); near(h.gap, 330.364, 'gap', 3e-5);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(2, 5), h: u(120, 220), s: u(1, 4), q: u(2, 8), db: u(10, 16), fc: u(20, 35) }; let r; try { r = oneWaySlab(v); } catch { continue; }
    near((0.9 * r.As * 420 * (r.d - r.a / 2)) / 1e6, r.Mu, 'strength equals the factored moment');
  }
  for (const bad of [{ L: 3, h: 25, s: 1.5, q: 4.8, db: 12, fc: 21 }]) { let threw = false; try { oneWaySlab(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
