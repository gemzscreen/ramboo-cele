// Stage 3 checks for js/models/keyedShaft.js.
import { keyedShaft } from '../../js/models/keyedShaft.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 pi kW at 300 rpm: 1000 N m; 50 mm: 40 kN; 16 x 10 x 80 mm: 31.25 and 100 MPa
  const h = keyedShaft({ N: 31.41592653589793, s: 300, d: 50, b: 16, t: 10, L: 80 });
  near(h.T, 1000, 'T', 1e-05); near(h.F, 40, 'F', 1e-05); near(h.q, 31.25, 'q', 1e-05); near(h.f, 100, 'f', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { N: u(5, 80), s: u(100, 900), d: u(30, 90), b: u(8, 25), t: u(6, 16), L: u(40, 140) }; let r; try { r = keyedShaft(v); } catch { continue; }
    near((((r.q * v.b * v.L * v.d) / 2) * v.s * 2 * Math.PI) / 60 / 1e6, v.N, 'power carried by the shear area');
  }
  for (const bad of [{ N: 10, s: 0, d: 50, b: 16, t: 10, L: 80 }]) { let threw = false; try { keyedShaft(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
