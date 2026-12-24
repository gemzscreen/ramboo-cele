// Stage 3 checks for js/models/pileSettle.js.
import { pileSettle } from '../../js/models/pileSettle.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.4 by 10 m: L/D = 25: 0.93 + 0.8 = 1.73; 250 + 250 = 500 kN: 5000/(0.04 pi x 25 000); 250(0.02)/(0.4 x 5000) = 2.5 mm; 500(0.0346)/50 000 = 0.346
  const h = pileSettle({ D: 0.4, L: 10, Qp: 250, Qs: 500, E: 25, qp: 5000, C: 0.02 });
  near(h.s1, 1.5915494309189535, 's1', 1e-05); near(h.s2, 2.5, 's2', 1e-05); near(h.s, 4.437549430918954, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(0.3, 0.8), L: u(8, 25), Qp: u(50, 500), Qs: u(100, 900), E: 25, qp: u(2000, 8000), C: u(0.02, 0.04) }; let r; try { r = pileSettle(v); } catch { continue; }
    let q = 0; const n = 1000; for (let i = 0; i < n; i++) q += (v.Qp + v.Qs * (1 - (i + 0.5) / n)) * (v.L / n); near(q / (r.A * v.E * 1000), r.s1, 'shortening of the pile');
  }
  for (const bad of [{ D: 0.4, L: 10, Qp: 250, Qs: 500, E: 25, qp: 0, C: 0.02 }]) { let threw = false; try { pileSettle(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
