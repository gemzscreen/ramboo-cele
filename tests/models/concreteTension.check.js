// Stage 3 checks for js/models/concreteTension.js.
import { concreteTension } from '../../js/models/concreteTension.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 150 x 150, L = 450, P = 30: fr = 30000(450)/3375000 = 4.0; Pc = 20 kN; cylinder 150 x 300, 200 kN: 400000/141371.67 = 2.829421 MPa.
  const h = concreteTension({ b: 150, d: 150, L: 450, P: 30, D: 150, H: 300, Ps: 200 });
  near(h.fr, 4, 'fr'); near(h.Pc, 20, 'Pc'); near(h.fct, 2.829421, 'fct');
  for (let i = 0; i < runs; i++) {
    const v = { b: u(90, 160), d: u(90, 160), L: u(290, 500), P: u(8, 45), D: u(95, 155), H: u(190, 310), Ps: u(60, 300) }; const r = concreteTension(v);
    const S = (v.b * v.d ** 2) / 6; near((r.fr * S) / 1e6, (v.P / 2) * (v.L / 3) / 1000, 'moment, third points'); near((r.fr * S) / 1e6, (r.Pc * v.L) / 4 / 1000, 'moment, midspan');
    near((r.fct * Math.PI * v.D * v.H) / 2000, v.Ps, 'splitting load');
  }
  for (const bad of [{ b: 150, d: 0, L: 450, P: 30, D: 150, H: 300, Ps: 200 }]) { let threw = false; try { concreteTension(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
