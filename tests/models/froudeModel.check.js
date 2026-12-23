// Stage 3 checks for js/models/froudeModel.js.
import { froudeModel } from '../../js/models/froudeModel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: n 25, 500 m³/s, 1.2 m/s, 20 N: 500000/3125 = 160; 1.2(5) = 6; 20(15625)/1000 = 312.5
  const h = froudeModel({ n: 25, Qp: 500, Vm: 1.2, Fm: 20 });
  near(h.Qm, 160, 'Qm', 1e-05); near(h.Vp, 6, 'Vp', 1e-05); near(h.Fp, 312.5, 'Fp', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: u(10, 60), Qp: u(50, 900), Vm: u(0.5, 2.5), Fm: u(5, 60) }; let r; try { r = froudeModel(v); } catch { continue; }
    near(r.Vp ** 2 / v.n, v.Vm ** 2, 'same Froude number'); near((v.Qp / r.Qm) * 1000, (r.Vp / v.Vm) * v.n ** 2, 'discharge is velocity times area'); near((r.Fp * 1000) / v.Fm, (r.Vp / v.Vm) ** 2 * v.n ** 2, 'force as rho V² L²');
  }
  for (const bad of [{ n: 0, Qp: 500, Vm: 1.2, Fm: 20 }]) { let threw = false; try { froudeModel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
