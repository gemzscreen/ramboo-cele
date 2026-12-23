// Stage 3 checks for js/models/claySettlement.js.
import { claySettlement } from '../../js/models/claySettlement.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 120 kPa, 2 m, 10 MPa, 5 m, 0.8, 0.018, 2 to 20 years, 60: Si = 240(0.615)/10 = 14.76; Ss = 90/1.8 = 50; total 124.76
  const h = claySettlement({ q: 120, B: 2, E: 10, H: 5, ep: 0.8, Ca: 0.018, t1: 2, t2: 20, Sp: 60 });
  near(h.Si, 14.76, 'Si', 1e-05); near(h.Ss, 50, 'Ss', 1e-05); near(h.total, 124.76, 'total', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { q: u(50, 250), B: u(1, 4), E: u(3, 30), H: u(2, 10), ep: u(0.5, 1.2), Ca: u(0.005, 0.04), t1: u(0.5, 3), t2: u(5, 50), Sp: u(20, 150) }; let r; try { r = claySettlement(v); } catch { continue; }
    near(10 ** ((r.Ss * (1 + v.ep)) / (1000 * v.Ca * v.H)) * v.t1, v.t2, 'time'); near((r.Si * v.E) / (v.q * v.B), 0.615, 'elastic'); near(r.total - r.Si - r.Ss, v.Sp, 'sum', 1e-6);
  }
  for (const bad of [{ q: 120, B: 2, E: 10, H: 5, ep: 0.8, Ca: 0.018, t1: 20, t2: 2, Sp: 60 }]) { let threw = false; try { claySettlement(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
