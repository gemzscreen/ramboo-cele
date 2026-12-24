// Stage 3 checks for js/models/coreShaft.js.
import { coreShaft } from '../../js/models/coreShaft.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 80 and 40 mm, 80 and 26 GPa: core share 26/(80 x 15 + 26) = 26/1226; 4 kN m, 2 m
  const h = coreShaft({ D: 80, d: 40, G: 80, Gc: 26, T: 4, L: 2 });
  near(h.s, 0.021207177814029365, 's', 1e-05); near(h.Tc, 84.82871125611746, 'Tc', 1e-05); near(h.q, 41.541257577003684, 'q', 1e-05); near(h.a, 1.4875867092676018, 'a', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(60, 120), d: u(35, 55), G: 80, Gc: u(26, 45), T: u(1, 10), L: u(1, 4) }; let r; try { r = coreShaft(v); } catch { continue; }
    near((r.Tt * 1000 * v.D) / 2 / r.Jt, r.q, 'tube alone with its part'); near((r.Tc * 1000 * v.L * 1000) / (v.Gc * 1000 * r.Jc) * 180 / Math.PI, r.a, 'core turns by the same angle');
  }
  for (const bad of [{ D: 40, d: 40, G: 80, Gc: 26, T: 4, L: 2 }]) { let threw = false; try { coreShaft(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
