// Stage 3 checks for js/models/endForce.js.
import { endForce } from '../../js/models/endForce.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 by 600, e 150, 25 MPa, 80%: 2.5(180)/0.5 = 900; 17.5(180)/2.5 = 1260; 720(0.25) = 180
  const h = endForce({ b: 300, h: 600, e: 150, fci: 25, R: 80 });
  near(h.Pt, 900, 'Pt', 1e-05); near(h.Pb, 1260, 'Pb', 1e-05); near(h.M0, 180, 'M0', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(200, 500), h: u(400, 900), e: u(151, 350), fci: u(24, 40), R: u(75, 90) }; let r; try { r = endForce(v); } catch { continue; }
    const I = (v.b * v.h ** 3) / 12; const s = (P, y, M) => (1000 * P) / r.A + ((1000 * P * v.e - 1e6 * M) * y) / I; near(s(r.Pt, -v.h / 2, 0), -r.ft, 'top'); near(s(r.Pb, v.h / 2, 0), r.fb, 'bottom'); near(s((v.R / 100) * r.P, v.h / 2, r.M0), 0, 'zero at the bottom', 1e-6);
  }
  for (const bad of [{ b: 300, h: 600, e: 50, fci: 25, R: 80 }]) { let threw = false; try { endForce(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
