// Stage 3 checks for js/models/taperedRod.js.
import { taperedRod } from '../../js/models/taperedRod.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 and 45 mm, 2 m, 100 kN, 200 GPa: 1000/pi = 318.3099 MPa; 800 000/(180 000 pi) = 1.414711 mm; sqrt 900 = 30
  const h = taperedRod({ d1: 20, d2: 45, L: 2, P: 100, E: 200 });
  near(h.s, 318.3098861837907, 's', 1e-05); near(h.d, 1.4147106052612919, 'd', 1e-05); near(h.du, 30, 'du', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d1: u(15, 30), d2: u(30, 60), L: u(1, 4), P: u(20, 100), E: 200 }; let r; try { r = taperedRod(v); } catch { continue; }
    let q = 0; const k = 2000; for (let i = 0; i < k; i++) { const D = v.d1 + ((v.d2 - v.d1) * (i + 0.5)) / k; q += (4000 * v.P * v.L) / k / (Math.PI * v.E * D * D); } near(q, r.d, 'sum over slices', 1e-5);
  }
  for (const bad of [{ d1: 0, d2: 45, L: 2, P: 100, E: 200 }]) { let threw = false; try { taperedRod(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
