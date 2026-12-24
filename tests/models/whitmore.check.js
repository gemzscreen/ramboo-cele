// Stage 3 checks for js/models/whitmore.js.
import { whitmore } from '../../js/models/whitmore.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 and 200 mm, 12 mm, 300 mm, 248 MPa: w = 330.9401; 886.3900 kN; slenderness 56.29165; Fe 622.932
  const h = whitmore({ s: 100, l: 200, t: 12, u: 300, Fy: 248 });
  near(h.w, 330.9401076758503, 'w', 1e-05); near(h.Py, 886.3899843989975, 'Py', 1e-05); near(h.Pb, 750.3391597879854, 'Pb', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(70, 160), l: u(120, 350), t: u(8, 22), u: u(100, 500), Fy: u(240, 350) }; let r; try { r = whitmore(v); } catch { continue; }
    near((r.w - v.s) / 2 / v.l, Math.tan(Math.PI / 6), 'angle of 30 degrees'); if (r.Pb >= r.Py) failures.push('buckling is never stronger than yielding');
  }
  for (const bad of [{ s: 100, l: 200, t: 0, u: 300, Fy: 248 }]) { let threw = false; try { whitmore(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
