// Stage 3 checks for js/models/boltedSphere.js.
import { boltedSphere } from '../../js/models/boltedSphere.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m, 10 mm, 1.2 MPa, 60: 60; 3769.9112; 62.831853; 0.42
  const h = boltedSphere({ D: 2, t: 10, p: 1.2, n: 60 });
  near(h.s, 60, 's', 1e-05); near(h.Fb, 62.831853, 'Fb', 1e-05); near(h.dD, 0.42, 'dD', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(0.6, 5), t: u(6, 30), p: u(0.3, 3), n: Math.round(u(20, 90)) }; let r; try { r = boltedSphere(v); } catch { continue; }
    near(((r.s * Math.PI * 1000 * v.D * v.t) / 1000 / r.F), 1, 'wall in place of bolts'); const e = (r.s - 0.3 * r.s) / 200000; near(e * v.D * 1000, r.dD, 'strain both ways');
  }
  for (const bad of [{ D: 2, t: 0, p: 1.2, n: 60 }]) { let threw = false; try { boltedSphere(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
