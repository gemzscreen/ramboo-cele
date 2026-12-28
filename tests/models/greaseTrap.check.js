// Stage 3 checks for js/models/greaseTrap.js.
import { greaseTrap } from '../../js/models/greaseTrap.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand at 30 °C: viscosity 2.414e-5 x 10^(247.8/163.15 = 1.518848) = 7.97231e-4; 981(2.25e-8)/(18 x 7.97231e-4) = 1.538138 mm/s; 1 L/s over 0.72 m²: 1.388889 mm/s; dmin 150 sqrt(1.388889/1.538138) = 142.538
  const h = greaseTrap({ Q: 1, L: 1.2, d: 150, T: 30 }); near(h.vs, 1.538138, 'vs', 1e-4); near(h.dmin, 142.538, 'dmin', 1e-4); near(h.stay, 7.2, 'stay'); near(h.part, 1, 'part');
  for (let i = 0; i < runs; i++) { const v = { Q: u(0.2, 3), L: u(0.6, 2.5), d: u(30, 200), T: u(20, 50) }; const r = greaseTrap(v); near(greaseTrap({ ...v, d: r.dmin }).vs * v.L, 0.6 * r.u, 'smallest drop just reaches the top'); near(r.u * r.stay * 60, 1000 * v.L, 'stay'); }
  for (const bad of [{ Q: 0, L: 1.2, d: 150, T: 30 }]) { let threw = false; try { greaseTrap(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
