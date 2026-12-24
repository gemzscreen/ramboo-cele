// Stage 3 checks for js/models/forkliftAt.js.
import { forkliftAt } from '../../js/models/forkliftAt.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 kN, 20 kN, 1.6 m, 0.8 m, 0.8 m, 0.7 and 1.1 m: 16/1.6 = 10 kN; 50 kN; 40 kN; 9.81(16)/50 = 3.1392
  const h = forkliftAt({ W: 40, P: 20, L: 1.6, b: 0.8, a: 0.8, ht: 0.7, hp: 1.1 });
  near(h.Rr, 10, 'Rr', 1e-05); near(h.Rf, 50, 'Rf', 1e-05); near(h.Pm, 40, 'Pm', 1e-05); near(h.d, 3.1392, 'd', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: 40, P: u(5, 60), L: 1.6, b: u(0.5, 1.2), a: u(0.5, 1.3), ht: u(0.5, 1), hp: u(0.3, 4) }; let r; try { r = forkliftAt(v); } catch { continue; }
    near(r.Rr + r.Rf, v.W + v.P, 'weights'); if (v.P < r.Pm) near(v.W * v.b - v.P * v.a - (r.d / 9.81) * (v.W * v.ht + v.P * v.hp), 0, 'rear wheels lift at this braking'); else if (r.Rr !== 0 || r.d !== 0) failures.push('tipping');
  }
  for (const bad of [{ W: 40, P: 20, L: 0.6, b: 0.8, a: 0.8, ht: 0.7, hp: 1.1 }]) { let threw = false; try { forkliftAt(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
