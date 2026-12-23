// Stage 3 checks for js/models/notchedJoist.js.
import { notchedJoist } from '../../js/models/notchedJoist.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 by 300, notch 60, 1.2 MPa, 4 m, 10 kN/m: 240; 15.36; 7.68; sqrt(75000) = 273.861279; 26.138721
  const h = notchedJoist({ b: 100, d: 300, n: 60, Fv: 1.2, L: 4, w: 10 });
  near(h.R, 15.36, 'R', 1e-05); near(h.wn, 7.68, 'wn', 1e-05); near(h.deep, 26.138721, 'deep', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(50, 150), d: u(200, 400), n: u(10, 80), Fv: u(0.8, 1.6), L: u(3, 6), w: u(1, 6) }; let r; try { r = notchedJoist(v); } catch { continue; }
    near(notchedJoist({ ...v, n: r.deep }).wn, v.w, 'deepest notch'); near(notchedJoist({ ...v, w: r.wn }).deep, v.n, 'way back');
  }
  for (const bad of [{ b: 100, d: 300, n: 300, Fv: 1.2, L: 4, w: 10 }]) { let threw = false; try { notchedJoist(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
