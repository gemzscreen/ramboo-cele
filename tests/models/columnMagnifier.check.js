// Stage 3 checks for js/models/columnMagnifier.js.
import { columnMagnifier } from '../../js/models/columnMagnifier.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3000 kN, 60 and 100 kN.m, 100, 4 m: pi^2 (1250) = 12337.0055; 0.84; 0.84/0.75682916 = 1.1098938; 0.16 Pe = 1973.92088
  const h = columnMagnifier({ P: 3000, M1: 60, M2: 100, I: 100, L: 4 });
  near(h.Pe, 12337.0055, 'Pe', 1e-6); near(h.M, 110.98938, 'M', 1e-6); near(h.P0, 1973.92088, 'P0', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(500, 3000), M1: u(20, 100), M2: u(100, 200), I: u(80, 300), L: u(3, 6) }; let r; try { r = columnMagnifier(v); } catch { continue; }
    near(columnMagnifier({ ...v, P: r.P0 || 1e-9 }).raw, r.P0 ? 1 : r.Cm, 'where it starts'); if (r.M < v.M2) failures.push('smaller than the end moment');
  }
  for (const bad of [{ P: 13000, M1: 60, M2: 100, I: 100, L: 4 }]) { let threw = false; try { columnMagnifier(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
