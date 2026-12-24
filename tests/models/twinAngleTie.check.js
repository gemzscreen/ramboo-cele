// Stage 3 checks for js/models/twinAngleTie.js.
import { twinAngleTie } from '../../js/models/twinAngleTie.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3000 mm2, 10, 22, 25, 4 bolts at 75: An = 2560; U = 1 - 25/225 = 0.888889; Ae = 2275.556; 669.6 and 682.667
  const h = twinAngleTie({ A: 3000, t: 10, e: 22, x: 25, s: 75, n: 4, Fy: 248, Fu: 400 });
  near(h.U, 0.8888888888888888, 'U', 1e-05); near(h.Ae, 2275.5555555555557, 'Ae', 1e-05); near(h.Py, 669.6, 'Py', 1e-05); near(h.Pr, 682.6666666666666, 'Pr', 1e-05); near(h.P, 669.6, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(1500, 6000), t: u(6, 14), e: u(18, 26), x: u(15, 40), s: u(60, 90), n: 2 + Math.floor(u(0, 5)), Fy: u(240, 350), Fu: u(400, 500) }; let r; try { r = twinAngleTie(v); } catch { continue; }
    near((r.An - r.Ae) * v.s * (v.n - 1), r.An * v.x, 'loss by shear lag'); if (r.P > r.Py + 1e-9 || r.P > r.Pr + 1e-9) failures.push('not the smaller strength');
  }
  for (const bad of [{ A: 3000, t: 10, e: 22, x: 25, s: 75, n: 1, Fy: 248, Fu: 400 }]) { let threw = false; try { twinAngleTie(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
