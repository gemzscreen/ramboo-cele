// Stage 3 checks for js/models/stepWeir.js.
import { stepWeir } from '../../js/models/stepWeir.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1 and 4 m, 0.5 m; heads 0.25 and 1.5 m: 0.23; 3.380307 + 5.52 = 8.900307; (8.900307/7.36)^(2/3) = 1.135070
  const h = stepWeir({ b1: 1, b2: 4, p: 0.5, h: 0.25, H: 1.5 });
  near(h.Q1, 0.23, 'Q1', 1e-05); near(h.Q2, 8.900295845040787, 'Q2', 1e-05); near(h.He, 1.1350572115410664, 'He', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b1: u(0.3, 1.5), b2: u(2, 6), p: u(0.3, 0.8), h: u(0.05, 0.3), H: u(0.9, 2) }; let r; try { r = stepWeir(v); } catch { continue; }
    let q = 0; const m = 20000; for (let i = 0; i < m; i++) { const y = ((i + 0.5) * v.H) / m; q += (1.5 * 1.84 * (v.H - y < v.p ? v.b1 : v.b2) * Math.sqrt(y) * v.H) / m; } near(q, r.Q2, 'strip by strip', 1e-3); if (r.He >= v.H) failures.push('a plain weir needs less head');
  }
  for (const bad of [{ b1: 1, b2: 4, p: 0.5, h: 0.6, H: 1.5 }]) { let threw = false; try { stepWeir(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
