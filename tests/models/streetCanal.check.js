// Stage 3 checks for js/models/streetCanal.js.
import { streetCanal } from '../../js/models/streetCanal.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 1 m wide, 0.5 m deep to the brim, 2.25 per km: R = 0.25, R^(2/3) = 0.39685, √S = 0.0474342; v = 1.254946, Q = 0.627473; 90 mm/h on 3 ha: 0.6 m³/s
  const h = streetCanal({ i: 90, A: 3, b: 1, H: 0.5, S: 2.25 }); near(h.Q, 0.6, 'storm'); near(h.full, 0.627473, 'full', 1e-5);
  for (let k = 0; k < runs; k++) { const v = { i: u(20, 200), A: u(1, 20), b: u(0.5, 3), H: u(0.5, 2), S: u(0.5, 10) }; const r = streetCanal(v); near(v.b * r.y * r.v + r.over, r.Q, 'flow kept'); if (r.over === 0) near(((v.b * r.y) / (v.b + 2 * r.y)) ** (2 / 3) * Math.sqrt(v.S / 1000) / 0.015, r.v, 'Manning'); }
  let threw = false; try { streetCanal({ i: 0, A: 3, b: 1, H: 0.5, S: 2 }); } catch { threw = true; } if (!threw) failures.push('accepted bad input');
  return failures;
}
