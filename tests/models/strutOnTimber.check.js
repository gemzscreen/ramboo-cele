// Stage 3 checks for js/models/strutOnTimber.js.
import { strutOnTimber } from '../../js/models/strutOnTimber.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 and 3 MPa at 30 deg: 36/(3 + 2.25) = 6.857143; 100 x 150: 102.8571 kN; 120 kN: 175 mm
  const h = strutOnTimber({ Fc: 12, Fp: 3, q: 30, b: 100, d: 150, N: 120 });
  near(h.Fq, 6.857142857142857, 'Fq', 1e-05); near(h.Nm, 102.85714285714286, 'Nm', 1e-05); near(h.dm, 175, 'dm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Fc: u(8, 16), Fp: u(1.5, 4), q: u(15, 70), b: u(75, 200), d: u(100, 250), N: u(30, 200) }; let r; try { r = strutOnTimber(v); } catch { continue; }
    near(strutOnTimber({ ...v, d: r.dm }).Nm, v.N, 'depth for the push'); if (r.Fq <= v.Fp || r.Fq >= v.Fc) failures.push('between the two directions');
  }
  for (const bad of [{ Fc: 3, Fp: 3, q: 30, b: 100, d: 150, N: 120 }]) { let threw = false; try { strutOnTimber(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
