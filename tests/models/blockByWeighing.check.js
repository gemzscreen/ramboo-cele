// Stage 3 checks for js/models/blockByWeighing.js.
import { blockByWeighing } from '../../js/models/blockByWeighing.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12, 12.9, 7.2 kg, 150 kN: 5.7 L; 157.89474 kg/m3; 30; 5 MPa; 54.945055 percent
  const h = blockByWeighing({ Wd: 12, Ws: 12.9, Wi: 7.2, P: 150 });
  near(h.ab, 157.894737, 'ab', 1e-05); near(h.An, 30, 'An', 1e-05); near(h.sn, 5, 'sn', 1e-05); near(h.part, 54.945055, 'part', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Wd: u(10, 13), Ws: u(13.1, 14), Wi: u(5, 8), P: u(60, 250) }; let r; try { r = blockByWeighing(v); } catch { continue; }
    near(r.An * 190e-3 * 1.0, r.Vn, 'area times height'); near(r.rho * (1 + r.abp / 100), (1000 * v.Ws) / r.Vn, 'soaked density'); near(r.sg / r.sn, r.part / 100, 'two stresses');
  }
  for (const bad of [{ Wd: 12, Ws: 11, Wi: 7.2, P: 150 }]) { let threw = false; try { blockByWeighing(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
